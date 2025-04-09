import connectToDB from "@/configs/db";
import { cookies } from "next/headers";
import Message from "@/models/Message";
import User from "@/models/User";
import { verifyAccessToken } from "@/utils/auth";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const body = await req.json();
    const { sender, email, title, text } = body;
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

    await Message.create({ sender, email, title, text });

    return Response.json(
      { message: "پیام شما با موفقیت ارسال شد" },
      { status: 201 }
    );
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
