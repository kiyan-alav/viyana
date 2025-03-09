import { NextRequest, NextResponse } from "next/server";
import { MAIN_PATH } from "@/routes/path";

export function roleMiddleWare(req: NextRequest) {
  const role = req.cookies.get("role")?.value;

  if (req.nextUrl.pathname.includes("/admin") && role !== "ADMIN") {
    return NextResponse.redirect(new URL(MAIN_PATH.auth, req.url));
  }

  return NextResponse.next();
}
