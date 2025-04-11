import connectToDB from "@/configs/db";
import Product from "@/models/Product";
import { paginate } from "@/utils/paginate";
import { isValidObjectId } from "mongoose";

export async function GET(req: Request) {
  try {
    await connectToDB();

    const { searchParams } = new URL(req.url);
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;
    const categoryId = searchParams.get("categoryId");
    const inStockOnly = searchParams.get("inStock");

    const filter: { category?: string; stock?: number | { $ne: number } } = {};
    if (categoryId && isValidObjectId(categoryId)) {
      filter.category = categoryId;
    }

    if (inStockOnly === "true") {
      filter.stock = { $ne: 0 };
    }

    const query = Product.find(filter).select(
      "_id title price productImages discount"
    );

    const result = await paginate(query, page, limit);

    return Response.json(result, { status: 200 });
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
