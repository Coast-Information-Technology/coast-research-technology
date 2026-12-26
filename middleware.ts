import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const hostname = request.headers.get("host")?.split(":")[0]?.toLowerCase() ?? "";
  // Staging and Netlify deploy previews must not compete with the official CRT domain in search.
  if (hostname.endsWith(".netlify.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
