import connectToDB from "@/configs/db";
import path from "path";
import * as fs from "fs";
import { writeFile } from "fs/promises";
import Category from "@/models/Category";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const formData = await req.formData();
    const image = formData.get("image") as File;
    const name = formData.get("name") as string;

    if (!image || !name) {
      return Response.json(
        { message: "عدم دریافت کامل اطلاعات" },
        { status: 400 }
      );
    }

    const bytes = await image.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public/uploads");
    await fs.promises.mkdir(uploadDir, { recursive: true });

    const fileName = `${Date.now()}-${image.name}`;
    const filePath = path.join(uploadDir, fileName);

    await writeFile(filePath, buffer);

    const newCategory = new Category({
      name,
      image: `/uploads/${fileName}`,
    });

    await newCategory.save();

    return Response.json(
      { message: "دسته بندی جدید با موفقیت اضافه شد" },
      { status: 201 }
    );
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
