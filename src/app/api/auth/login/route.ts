import connectToDB from "@/configs/db";
import User from "@/models/User";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyPassword,
} from "@/utils/auth";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const body = await req.json();
    const { email, password } = body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return Response.json(
        { message: "کاربری با این ایمیل وجود ندارد" },
        { status: 404 },
      );
    }

    const isCorrectPasswordWithHash = await verifyPassword(
      password,
      existingUser.password,
    );

    if (!isCorrectPasswordWithHash) {
      return Response.json(
        { message: "ایمیل یا پسورد اشتباه است" },
        { status: 400 },
      );
    }

    const accessToken = generateAccessToken({
      id: existingUser._id,
      role: existingUser.role,
    });
    const refreshToken = generateRefreshToken({
      id: existingUser._id,
      role: existingUser.role,
    });

    await User.findOneAndUpdate(
      { email },
      {
        $set: { refreshToken },
      },
    );

    const response = Response.json(
      {
        message: "با موفقیت وارد شدید",
      },
      {
        status: 200,
      },
    );

    response.headers.append(
      "Set-Cookie",
      `accessToken=${accessToken}; Path=/; HttpOnly; SameSite=Strict`,
    );

    response.headers.append(
      "Set-Cookie",
      `refreshToken=${refreshToken}; Path=/; HttpOnly; SameSite=Strict`,
    );

    response.headers.append(
      "Set-Cookie",
      `role=${existingUser.role}; Path=/; HttpOnly; SameSite=Strict`,
    );

    return response;
  } catch (error) {
    return Response.json(
      { message: error },
      {
        status: 500,
      },
    );
  }
}
