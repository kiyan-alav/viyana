import connectToDB from "@/configs/db";
import Comment from "@/models/Comment";
import Product from "@/models/Product";
import { isValidObjectId } from "mongoose";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDB();
    const { id } = await params;

    if (!id || !isValidObjectId(id)) {
      return Response.json({ message: "شناسه معتبر نیست!" }, { status: 400 });
    }

    const product = await Product.findById(id)
      .populate("category", "name")
      .select("-__v");
    if (!product) {
      return Response.json(
        { message: "محصولی با این شناسه یافت نشد!" },
        { status: 404 }
      );
    }

    const commentProduct = await Comment.find({
      product: id,
      status: "ACCEPTED",
    })
      .populate("user", "_id firstName lastName avatar")
      .select("rate commentBody");

    return Response.json(
      {
        data: {
          product,
          commentProduct,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
