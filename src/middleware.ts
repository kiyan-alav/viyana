import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { authMiddleware } from "./middlewares/authMiddleware";
import { ADMIN_PANEL_PATH, MAIN_PATH, USER_PANEL_PATH } from "./routes/path";

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/my-account") {
    const url = request.nextUrl.clone();
    url.pathname = USER_PANEL_PATH.detailsAccount;
    return NextResponse.redirect(url);
  }
  if (request.nextUrl.pathname === "/admin") {
    const url = request.nextUrl.clone();
    url.pathname = ADMIN_PANEL_PATH.dashboard;
    return NextResponse.redirect(url);
  }
  if (request.nextUrl.pathname === "/auth") {
    const url = request.nextUrl.clone();
    url.pathname = MAIN_PATH.authRegister;
    return NextResponse.redirect(url);
  }

  const authResponse = await authMiddleware(request);
  if (authResponse) return authResponse;

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/my-account",
    "/admin",
    "/auth",
    "/admin/:path*",
    "/my-account/:path*",
  ],
};
