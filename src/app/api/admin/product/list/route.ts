import connectToDB from "@/configs/db";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectToDB();
    const productList = await Product.find()
      .populate("category", "name _id")
      .select("-__v");

    return Response.json({ data: productList }, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
