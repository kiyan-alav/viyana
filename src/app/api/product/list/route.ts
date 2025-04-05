import connectToDB from "@/configs/db";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectToDB();
    const productList = await Product.find().select(
      "_id title price productImages discount"
    );

    return Response.json({ data: productList }, { status: 200 });
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
