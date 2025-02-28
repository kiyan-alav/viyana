import connectToDB from "@/configs/db";
import { cookies } from "next/headers";
import User from "@/models/User";

export async function POST() {
  try {
    await connectToDB();
    const cookieStore = cookies();

    const accessToken = (await cookieStore).get("accessToken");
    const refreshToken = (await cookieStore).get("refreshToken");
    const role = (await cookieStore).get("role");

    if (!accessToken && !refreshToken && !role) {
      return Response.json({ message: "No active session" }, { status: 400 });
    }

    (await cookieStore).delete("accessToken");
    (await cookieStore).delete("refreshToken");
    (await cookieStore).delete("role");

    if (refreshToken) {
      await User.deleteOne({ refreshToken: refreshToken.value });
    }

    const response = Response.json(
      {
        message: "با موفقیت خارج شدید",
      },
      {
        status: 200,
      }
    );

    response.headers.append(
      "Set-Cookie",
      "accessToken=; Path=/; HttpOnly; Secure; SameSite=Strict"
    );
    response.headers.append(
      "Set-Cookie",
      "refreshToken=; Path=/; HttpOnly; Secure; SameSite=Strict"
    );
    response.headers.append(
      "Set-Cookie",
      `role=; Path=/; Path=/; HttpOnly; Secure; SameSite=Strict`
    );

    return response;
  } catch (error) {
    console.error("Sign out error:", error);
    return Response.json({ message: "Internal server error" }, { status: 500 });
  }
}
