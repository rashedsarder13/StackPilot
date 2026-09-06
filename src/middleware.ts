import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getAdminCookieName, isAdminAuthConfigured, verifyAdminSessionToken } from "@/lib/admin-auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");
  const isLoginPage = pathname === "/admin/login";
  const isAuthApi = pathname === "/api/admin/login" || pathname === "/api/admin/logout";

  if (!isAdminPage && !isAdminApi) return NextResponse.next();
  if (isLoginPage || isAuthApi) return NextResponse.next();

  if (!isAdminAuthConfigured()) {
    if (process.env.NODE_ENV === "production") {
      return new NextResponse("Admin auth is not configured. Set STACKPILOT_ADMIN_SECRET.", { status: 503 });
    }
    return NextResponse.next();
  }

  const token = request.cookies.get(getAdminCookieName())?.value;
  if (await verifyAdminSessionToken(token)) {
    return NextResponse.next();
  }

  if (isAdminApi) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/admin/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
