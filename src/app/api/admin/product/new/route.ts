import connectToDB from "@/configs/db";
import {isValidObjectId} from "mongoose";
import Category from "@/models/Category";
import path from "path";
import * as fs from "fs";
import {writeFile} from "fs/promises";
import Product from "@/models/Product";

export async function POST(req: Request) {
    try {
        await connectToDB()
        const formData = await req.formData();
        const title = formData.get("title") as string;
        const price = formData.get("price") as number;
        const categoryId = formData.get("categoryId") as string;
        const stock = formData.get("stock") as number;
        const discount = formData.get("discount") as number;
        const specifications = formData.get("specifications") as string;
        const details = formData.get("details") as string;
        const productImages = formData.getAll("productImages") as File[];

        if (!title || !price || !categoryId || !stock || !specifications) {
            return Response.json({message: "لطفا اطلاعات ضروری را وارد کنید."}, {status: 400});
        }

        if (!isValidObjectId(categoryId)) {
            return Response.json({message: "شناسه معتبر نیست!"}, {status: 400});
        }

        const category = await Category.findById(categoryId).lean();
        if (!category) {
            return Response.json({message: "دسته بندی یافت نشد!"}, {status: 404});
        }

        const validImages = productImages.filter(file => file.size > 0 && file.name);
        if (validImages.length === 0) {
            return Response.json({message: "حداقل یک تصویر انتخاب کنید."}, {status: 400});
        }

        const uploadedImagePaths: string[] = [];
        const uploadDir = path.join(process.cwd(), "public/uploads");
        await fs.promises.mkdir(uploadDir, {recursive: true});

        for (const image of validImages) {
            const bytes = await image.arrayBuffer();
            const buffer = Buffer.from(bytes);

            const fileName = `${Date.now()}-${image.name}`;
            const filePath = path.join(uploadDir, fileName);
            await writeFile(filePath, buffer);

            uploadedImagePaths.push(`/uploads/${fileName}`);
        }

        const newProduct = new Product({
            title,
            price,
            category: categoryId,
            stock,
            discount,
            specifications,
            details,
            productImages: uploadedImagePaths,
        })

        await newProduct.save();

        return Response.json(
            {message: "محصول جدید با موفقیت اضافه شد"},
            {status: 201},
        );
    } catch (e) {
        return Response.json({message: e}, {status: 500});
    }
}