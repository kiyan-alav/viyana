import connectToDB from "@/configs/db";
import Order from "@/models/Order";
import { cookies } from "next/headers";
import { verifyAccessToken } from "@/utils/auth";
import { paginate } from "@/utils/paginate";

interface IJwtPayload {
  id: string;
}

export async function GET(req: Request) {
  try {
    await connectToDB();
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;
    const isValidAccessToken = verifyAccessToken(
      accessToken as string
    ) as IJwtPayload;
    if (!isValidAccessToken) {
      return Response.json(
        { message: "خطا در عملیات احراز هویت" },
        { status: 400 }
      );
    }

    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;

    const query = Order.find({ user: isValidAccessToken.id })
      .populate({
        path: "items.product",
        select: "_id title price discount",
      })
      .select(
        "_id orderNumber status items totalQuantity totalPrice createdAt"
      );

    const result = await paginate(query, page, limit);

    return Response.json(result, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
