import connectToDB from "@/configs/db";
import path from "path";
import * as fs from "fs";
import { writeFile } from "fs/promises";
import Banner from "@/models/Banner";

export async function POST(req: Request) {
  try {
    await connectToDB();
    const formData = await req.formData();
    const file = formData.get("image") as File;
    const link = formData.get("link") as string;
    const type = formData.get("type") as string;

    if (!file || !type) {
      return Response.json(
        { message: "عدم دریافت کامل اطلاعات" },
        { status: 400 },
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = path.join(process.cwd(), "public/uploads");
    await fs.promises.mkdir(uploadDir, { recursive: true });

    const fileName = `${Date.now()}-${file.name}`;
    const filePath = path.join(uploadDir, fileName);
    await writeFile(filePath, buffer);

    const newBanner = new Banner({
      link,
      image: `/uploads/${fileName}`,
      type,
    });

    await newBanner.save();

    // await Banner.create({
    //     link,
    //     image: `/uploads/${fileName}`,
    //     type
    // })

    return Response.json(
      { message: "اطلاعات با موفقیت ثبت شد" },
      { status: 201 },
    );
  } catch (error) {
    return Response.json({ message: error }, { status: 500 });
  }
}
