import connectToDB from "@/configs/db";
import { isValidObjectId } from "mongoose";
import Category from "@/models/Category";
import path from "path";
import * as fs from "fs";
import { writeFile, unlink } from "fs/promises";

interface ICategory {
  _id: string;
  _v: number;
  name: string;
  image?: string;
}

export async function DELETE(
  _: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDB();
    const { id } = await params;

    if (!id || !isValidObjectId(id)) {
      return Response.json({ message: "شناسه معتبر نیست!" }, { status: 400 });
    }

    const category: ICategory | null = (await Category.findById(
      id
    ).lean()) as unknown as ICategory;
    if (!category) {
      return Response.json({ message: "دسته بندی یافت نشد!" }, { status: 404 });
    }

    if (category.image) {
      const imageName = category.image.split("/api/uploads/")[1];
      const imagePath = path.join(process.cwd(), "uploads", imageName);
      try {
        await unlink(imagePath);
      } catch (err) {
        console.error("خطا در حذف فایل:", err);
      }
    }

    await Category.findByIdAndDelete(id);
    return Response.json(
      { message: "دسته بندی با موفقیت حذف شد" },
      { status: 200 }
    );
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDB();
    const { id } = await params;

    if (!id || !isValidObjectId(id)) {
      return Response.json({ message: "شناسه معتبر نیست!" }, { status: 400 });
    }

    const category = await Category.findById(id);
    if (!category) {
      return Response.json({ message: "بنر یافت نشد!" }, { status: 404 });
    }

    const formData = await req.formData();
    const image = formData.get("image") as File;
    const name = formData.get("name") as string;

    const updatedData: { image?: string; name?: string } = {};

    if (image) {
      if (category.image) {
        const imageName = category.image.split("/api/uploads/")[1];
        const imagePath = path.join(process.cwd(), "uploads", imageName);
        try {
          await unlink(imagePath);
        } catch (err) {
          console.error("خطا در حذف فایل:", err);
        }
      }

      const bytes = await image.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "uploads");
      await fs.promises.mkdir(uploadDir, { recursive: true });

      const fileName = `${Date.now()}-${image.name}`;
      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, buffer);

      updatedData.image = `/api/uploads/${fileName}`;
    }

    if (name) {
      updatedData.name = name;
    }

    if (Object.keys(updatedData).length > 0) {
      await Category.updateOne({ _id: id }, { $set: updatedData });
    }

    return Response.json(
      { message: "دسته بندی با موفقیت بروزرسانی شد" },
      { status: 200 }
    );
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
