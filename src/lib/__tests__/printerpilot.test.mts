// node --test src/lib/__tests__/printerpilot.test.mts
//
// The PrinterPilot pages link only to things that exist: a download needs a
// recorded https file with a SHA-256, the GitHub address is a link only once
// the repository is public, and the video shows only once it is hosted.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  PP_GITHUB_URL,
  PP_TESTER_MAILTO,
  githubLink,
  linkableFile,
  walkthroughVideo,
} from "../printerpilot.ts";

const SRC = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const availability = JSON.parse(readFileSync(join(SRC, "content/printerpilot/availability.json"), "utf8"));
const page = readFileSync(join(SRC, "app/printerpilot/page.tsx"), "utf8");

const FILE = { url: "https://example.com/a.dmg", version: "1.0", sha256: "a".repeat(64), sizeBytes: 1 };

test("a download is linked only for a complete file record", () => {
  assert.equal(linkableFile(null), null);
  assert.equal(linkableFile({ ...FILE, url: "http://example.com/a.dmg" }), null);
  assert.equal(linkableFile({ ...FILE, sha256: "" }), null);
  assert.deepEqual(linkableFile(FILE), FILE);
});

test("GitHub is a link only when githubPublic is true", () => {
  assert.equal(githubLink(false), null);
  assert.equal(githubLink(undefined), null);
  assert.equal(githubLink("false"), null);
  assert.equal(githubLink(true), PP_GITHUB_URL);
});

test("the video shows only when both addresses are https", () => {
  const v = { src: "https://example.com/v.mp4", poster: "https://example.com/v.jpg" };
  assert.equal(walkthroughVideo(null), null);
  assert.equal(walkthroughVideo({ src: v.src }), null);
  assert.equal(walkthroughVideo({ ...v, src: "/v.mp4" }), null);
  assert.deepEqual(walkthroughVideo(v), v);
});

test("availability.json holds well-formed entries", () => {
  for (const key of ["macHub", "windowsHub", "designToolsSource"]) {
    if (availability[key] !== null) assert.ok(linkableFile(availability[key]), `${key} is set but not linkable`);
  }
  assert.equal(typeof availability.githubPublic, "boolean");
  if (availability.walkthrough !== null) assert.ok(walkthroughVideo(availability.walkthrough));
});

test("the page takes every gated link from those functions", () => {
  assert.match(page, /const github = githubLink\(a\.githubPublic\);/);
  assert.match(page, /const video = walkthroughVideo\(a\.walkthrough\);/);
  assert.match(page, /file=\{linkableFile\(a\.macHub\)\}/);
  assert.match(page, /file=\{linkableFile\(a\.windowsHub\)\}/);
  // The raw address is only ever printed as text; a link must go through githubLink.
  assert.doesNotMatch(page, /href=\{?[^}>]*PP_GITHUB_URL/);
  assert.doesNotMatch(page, /github\.com/);
  assert.doesNotMatch(page, /href=\{a\./);
});

test("the tester email is prefilled and asks for the three details", () => {
  const url = new URL(PP_TESTER_MAILTO);
  assert.equal(url.pathname, "support@owlka.com");
  assert.equal(url.searchParams.get("subject"), "PrinterPilot tester link");
  const body = url.searchParams.get("body") ?? "";
  for (const want of ["printer model", "Mac or Windows", "email address I use with Apple"]) {
    assert.ok(body.includes(want), `body does not ask for: ${want}`);
  }
});

test("no em-dashes in the page copy", () => {
  assert.ok(!page.includes("\u2014") && !page.includes("&mdash;"));
});
