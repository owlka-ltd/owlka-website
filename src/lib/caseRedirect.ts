// Case-insensitive page URLs.
//
// Why: on 2026-12-20 Tim typed owlka.com/Security on his iPhone, iOS
// capitalised the first letter, and he got a 404. Every page route on this
// site is lowercase, so a URL whose first path segment matches a page in a
// different case is redirected to the lowercase form.
//
// Only PAGE routes are touched. Files under public/ can have real capitals
// (for example public/printerpilot/licences/OCCT), so below /printerpilot only
// the first segment is lowercased, never the rest. /api and /_next and any
// path containing a dot (a file) are excluded by the proxy matcher.

// Top-level page segments (src/app/<segment>/page.tsx). Kept in step with the
// app directory by src/lib/__tests__/caseRedirect.test.mts.
export const PAGE_SEGMENTS: readonly string[] = [
  "ai-use",
  "download",
  "enterprise",
  "faq",
  "how-it-works",
  "printerpilot",
  "privacy",
  "security",
  "status",
  "stories",
  "support",
  "terms",
];

// Segments whose deeper paths may name case-sensitive static files.
const KEEP_REST_CASE: ReadonlySet<string> = new Set(["printerpilot"]);

// Returns the lowercase path to redirect to, or null when no redirect applies.
export function lowercaseRedirectPath(pathname: string): string | null {
  const parts = pathname.split("/");
  const first = parts[1] ?? "";
  const lowerFirst = first.toLowerCase();
  if (!PAGE_SEGMENTS.includes(lowerFirst)) return null;
  const rest = parts.slice(2).join("/");
  const restOut = KEEP_REST_CASE.has(lowerFirst) ? rest : rest.toLowerCase();
  const target = "/" + lowerFirst + (parts.length > 2 ? "/" + restOut : "");
  return target === pathname ? null : target;
}
