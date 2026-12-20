// node --test src/lib/__tests__/caseRedirect.test.mts
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { lowercaseRedirectPath, PAGE_SEGMENTS } from "../caseRedirect.ts";

const APP = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "app");

// A top-level segment counts if a page.tsx exists anywhere beneath it
// (/printerpilot has no page of its own, only /printerpilot/source).
function hasPage(dir: string): boolean {
  if (existsSync(join(dir, "page.tsx"))) return true;
  return readdirSync(dir, { withFileTypes: true }).some(
    (d) => d.isDirectory() && hasPage(join(dir, d.name)),
  );
}

test("PAGE_SEGMENTS lists exactly the top-level directories that hold pages", () => {
  const onDisk = readdirSync(APP, { withFileTypes: true })
    .filter((d) => d.isDirectory() && hasPage(join(APP, d.name)))
    .map((d) => d.name)
    .sort();
  assert.deepEqual([...PAGE_SEGMENTS].sort(), onDisk);
});

test("capitalised page URLs redirect to lowercase", () => {
  assert.equal(lowercaseRedirectPath("/Security"), "/security");
  assert.equal(lowercaseRedirectPath("/SECURITY"), "/security");
  assert.equal(lowercaseRedirectPath("/Privacy"), "/privacy");
  assert.equal(lowercaseRedirectPath("/How-It-Works"), "/how-it-works");
  assert.equal(lowercaseRedirectPath("/FAQ"), "/faq");
  assert.equal(lowercaseRedirectPath("/Security/"), "/security/");
  assert.equal(
    lowercaseRedirectPath("/Stories/The-Sold-Out-Pass"),
    "/stories/the-sold-out-pass",
  );
});

test("lowercase URLs, unknown paths and public files are left alone", () => {
  assert.equal(lowercaseRedirectPath("/security"), null);
  assert.equal(lowercaseRedirectPath("/"), null);
  assert.equal(lowercaseRedirectPath("/Nope"), null);
  assert.equal(lowercaseRedirectPath("/printerpilot/licences/OCCT"), null);
  assert.equal(
    lowercaseRedirectPath("/PrinterPilot/licences/OCCT"),
    "/printerpilot/licences/OCCT",
  );
});
