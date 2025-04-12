import connectToDB from "@/configs/db";
import { isValidObjectId } from "mongoose";
import Order from "@/models/Order";
import { paginate } from "@/utils/paginate";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDB();
    const { id } = await params;

    if (!id || !isValidObjectId(id)) {
      return Response.json({ message: "شناسه معتبر نیست!" }, { status: 400 });
    }

    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;

    const query = Order.find({ user: id })
      .populate("user", "firstName lastName")
      .populate("items.product", "_id title price discount")
      .select("-updatedAt -__v");

    const result = await paginate(query, page, limit);

    return Response.json(result, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
