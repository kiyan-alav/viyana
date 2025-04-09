import connectToDB from "@/configs/db";
import { generateAccessToken, verifyRefreshToken } from "@/utils/auth";
import { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";
import User from "@/models/User";

interface MyJwtPayload extends JwtPayload {
  id: string;
  role: string;
}

export async function GET() {
  try {
    await connectToDB();

    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refreshToken")?.value;

    if (!refreshToken) {
      return Response.json({ message: "لطفاً وارد شوید" }, { status: 401 });
    }

    let refreshTokenPayload: MyJwtPayload;
    try {
      refreshTokenPayload = verifyRefreshToken(refreshToken) as MyJwtPayload;
    } catch (error) {
      console.error("Refresh token verification failed:", error);
      cookieStore.delete("accessToken");
      cookieStore.delete("refreshToken");
      return Response.json(
        { message: "نشست شما منقضی شده، لطفاً وارد شوید" },
        { status: 401 }
      );
    }

    const userExists = await User.exists({ _id: refreshTokenPayload.id });

    if (!userExists) {
      cookieStore.delete("accessToken");
      cookieStore.delete("refreshToken");
      return Response.json({ message: "کاربر یافت نشد" }, { status: 404 });
    }

    const newAccessToken = generateAccessToken({
      id: refreshTokenPayload.id,
      role: refreshTokenPayload.role,
    });

    const response = Response.json(
      { message: "اکسس توکن جدید صادر شد" },
      { status: 201 }
    );

    response.headers.append(
      "Set-Cookie",
      `accessToken=${newAccessToken}; Path=/; HttpOnly; SameSite=Strict`
    );

    return response;
  } catch (error) {
    console.error("Error in refresh token API:", error);
    return Response.json({ message: "خطای سرور" }, { status: 500 });
  }
}
