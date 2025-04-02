import connectToDB from "@/configs/db";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectToDB();
    const discountProduct = await Product.find({ discount: { $gt: 0 } })
      .limit(5)
      .select("-__v");
    const newestProduct = await Product.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("-__v");

    return Response.json(
      {
        data: {
          discountProduct,
          newestProduct,
        },
      },
      { status: 200 }
    );
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
