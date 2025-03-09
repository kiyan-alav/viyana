import { NextRequest, NextResponse } from "next/server";
import * as jose from "jose";
import { MAIN_PATH } from "@/routes/path";
import { roleMiddleWare } from "./roleMiddleware";

const secret = new TextEncoder().encode(process.env.AccessTokenSecretKey);

export async function authMiddleware(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken")?.value;

  if (!accessToken) {
    return NextResponse.redirect(new URL(MAIN_PATH.auth, req.url));
  }

  try {
    const tokenPayload = await jose.jwtVerify(accessToken, secret);

    if (!tokenPayload) {
      return NextResponse.redirect(new URL(MAIN_PATH.auth, req.url));
    }

    const roleResponse = roleMiddleWare(req);
    if (roleResponse) return roleResponse;

    return NextResponse.next();
  } catch (error) {
    console.error("Error ❌", error);
    return NextResponse.redirect(new URL(MAIN_PATH.auth, req.url));
  }
}
