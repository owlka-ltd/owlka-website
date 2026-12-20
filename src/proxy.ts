import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { lowercaseRedirectPath } from "@/lib/caseRedirect";

// Redirects /Security, /PRIVACY, /Stories/The-Sold-Out-Pass and the like to
// their lowercase page. See src/lib/caseRedirect.ts for why and for the rules.
export function proxy(request: NextRequest) {
  const target = lowercaseRedirectPath(request.nextUrl.pathname);
  if (target === null) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = target;
  // 308 keeps the method; browsers cache it, which is fine because the
  // lowercase page is the permanent address.
  return NextResponse.redirect(url, 308);
}

export const config = {
  // Only paths that contain at least one capital letter, and never /api,
  // /_next or anything with a dot (static files).
  matcher: ["/((?!api/|_next/|[^?]*\\.)(?=[^?]*[A-Z]).*)"],
};
