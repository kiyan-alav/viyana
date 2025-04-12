import connectToDB from "@/configs/db";
import Comment from "@/models/Comment";

export async function PATCH(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDB();
    const { id } = await params;

    const comment = await Comment.findById(id);
    if (!comment) {
      return Response.json({ message: "کامنت پیدا نشد" }, { status: 404 });
    }

    if (comment.status !== "PENDING") {
      return Response.json(
        { message: "این کامنت قبلاً بررسی شده است" },
        { status: 400 }
      );
    }

    comment.status = "ACCEPTED";
    await comment.save();

    return Response.json(
      { message: "نظر با موفقیت تایید شد" },
      { status: 200 }
    );
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
