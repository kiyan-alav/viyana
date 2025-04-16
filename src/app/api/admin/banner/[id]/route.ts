import connectToDB from "@/configs/db";
import { isValidObjectId } from "mongoose";
import Banner from "@/models/Banner";
import path from "path";
import * as fs from "fs";
import { unlink, writeFile } from "fs/promises";

interface IBanner {
  link: string;
  image?: string;
  type: "SQUARE" | "RECTANGLE";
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

    const foundedBanner = (await Banner.findById(
      id
    ).lean()) as unknown as IBanner;

    if (!foundedBanner) {
      return Response.json({ message: "یافت نشد!" }, { status: 404 });
    }

    if (foundedBanner.image) {
      const imageName = foundedBanner.image.split("/api/uploads/")[1];
      const imagePath = path.join(process.cwd(), "uploads", imageName);
      try {
        await unlink(imagePath);
      } catch (err) {
        console.error("خطا در حذف فایل:", err);
      }
    }

    await Banner.deleteOne({ _id: id });
    return Response.json({ message: "بنر با موفقیت حذف شد" }, { status: 200 });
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

    const banner = await Banner.findById(id);
    if (!banner) {
      return Response.json({ message: "بنر یافت نشد!" }, { status: 404 });
    }

    const formData = await req.formData();
    const file = formData.get("image") as File;
    const link = formData.get("link") as string;
    const type = formData.get("type") as string;

    const updatedData: { image?: string; link?: string; type?: string } = {};

    if (file) {
      if (banner.image) {
        const imageName = banner.image.split("/api/uploads/")[1];
        const imagePath = path.join(process.cwd(), "uploads", imageName);
        try {
          await unlink(imagePath);
        } catch (err) {
          console.error("خطا در حذف فایل:", err);
        }
      }

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public/uploads");
      await fs.promises.mkdir(uploadDir, { recursive: true });

      const fileName = `${Date.now()}-${file.name}`;
      const filePath = path.join(uploadDir, fileName);
      await writeFile(filePath, buffer);

      updatedData.image = `/api/uploads/${fileName}`;
    }

    if (link) updatedData.link = link;
    if (type) updatedData.type = type;

    if (Object.keys(updatedData).length > 0) {
      await Banner.updateOne({ _id: id }, { $set: updatedData });
    }

    return Response.json(
      { message: "بنر با موفقیت بروزرسانی شد" },
      { status: 200 }
    );
  } catch (e) {
    return Response.json({ message: e }, { status: 500 });
  }
}
