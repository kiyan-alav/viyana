import connectToDB from "@/configs/db";
import Comment from "@/models/Comment";

export async function GET() {
  try {
    await connectToDB();
    const commentList = await Comment.find()
      .populate("user", "_id firstName lastName")
      .populate({
        path: "product",
        select: "_id title category",
        populate: {
          path: "category",
          select: "_id name",
        },
      })
      .select("-__v -updatedAt");

    return Response.json({ data: commentList }, { status: 200 });
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
