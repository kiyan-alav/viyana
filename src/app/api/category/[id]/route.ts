import connectToDB from "@/configs/db";
import Category from "@/models/Category";
import { isValidObjectId } from "mongoose";

export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDB();
    const { id } = await params;

    if (!id || !isValidObjectId(id)) {
      return Response.json({ message: "شناسه نامعتبر" }, { status: 400 });
    }

    const foundedCategory = await Category.findById(id).select("_id name");

    return Response.json({ data: foundedCategory }, { status: 200 });
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
