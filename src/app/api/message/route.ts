import connectToDB from "@/configs/db";
import { cookies } from "next/headers";
import Message from "@/models/Message";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const body = await req.json();
    const { sender, email, title, text } = body;
    const cookieStore = await cookies();

    const accessToken = cookieStore.get("accessToken")?.value;
    const user = await User.findOne({ email });

    if (!accessToken) {
      return Response.json(
        { message: "خطا در عملیات احراز هویت" },
        { status: 400 }
      );
    }

    if (!user) {
      return Response.json(
        { message: "کاربری با این ایمیل وجود ندارد" },
        { status: 400 }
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
