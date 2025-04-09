import connectToDB from "@/configs/db";
import Comment from "@/models/Comment";
import User from "@/models/User";
import { verifyAccessToken } from "@/utils/auth";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const body = await req.json();
    const { rate, commentBody, email, productId } = body;
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;
    const isValidAccessToken = verifyAccessToken(accessToken as string);

    if (!isValidAccessToken) {
      return Response.json(
        { message: "خطا در عملیات احراز هویت" },
        { status: 400 }
      );
    }

    const user = await User.findOne({ email });

    if (!user) {
      return Response.json(
        { message: "کاربری با این ایمیل وجود ندارد" },
        { status: 400 }
      );
    }

    if (!user || !user.isActive) {
      return Response.json(
        { message: "حساب کاربری شما غیرفعال شده است" },
        { status: 403 }
      );
    }

    await Comment.create({
      rate,
      commentBody,
      email,
      product: productId,
      user: user._id,
    });

    return Response.json(
      { message: "نظر شما با موفقیت ثبت شد" },
      { status: 201 }
    );
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
