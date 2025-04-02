import connectToDB from "@/configs/db";
import Category from "@/models/Category";

export async function GET() {
  try {
    await connectToDB();
    
    const categoryList = await Category.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "category",
          as: "products",
        },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          image: 1,
          createdAt: 1,
          updatedAt: 1,
          productCount: { $size: "$products" },
        },
      },
    ]);

    return Response.json({ data: categoryList }, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
