import connectToDB from "@/configs/db";
import { verifyAccessToken } from "@/utils/auth";
import { cookies } from "next/headers";
import User from "@/models/User";
import { JwtPayload } from "jsonwebtoken";

interface MyJwtPayload extends JwtPayload {
  id: string;
}

export async function GET() {
  try {
    await connectToDB();
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return Response.json(
        { message: "توکن وجود ندارد، لطفاً وارد شوید" },
        { status: 400 }
      );
    }

    let tokenPayload;

    try {
      tokenPayload = verifyAccessToken(accessToken) as MyJwtPayload;
    } catch (error: any) {
      if (error.name === "TokenExpiredError") {
        return Response.json(
          { message: "اکسس توکن منقضی شده است" },
          { status: 401 }
        );
      }
      return Response.json({ message: "توکن نامعتبر است" }, { status: 403 });
    }

    const verifiedUser = await User.findById(tokenPayload.id).select(
      "email firstName lastName mobile _id mobile"
    ).lean();

    if (verifiedUser) {
      verifiedUser.fullName = `${verifiedUser.firstName} ${verifiedUser.lastName}`;
    }

    if (!verifiedUser) {
      return Response.json({ message: "کاربر یافت نشد" }, { status: 404 });
    }

    return Response.json(
      { message: "اطلاعات کاربر", data: verifiedUser },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return Response.json({ message: error }, { status: 500 });
  }
}
