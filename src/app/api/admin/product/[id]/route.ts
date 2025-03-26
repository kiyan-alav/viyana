import connectToDB from "@/configs/db";
import mongoose, {isValidObjectId} from "mongoose";
import Product from "@/models/Product";
import path from "path";
import {unlink, writeFile} from "fs/promises";
import fs from "fs";

interface IProduct {
    title: string;
    price: number;
    category: mongoose.Types.ObjectId;
    stock: number;
    discount: number;
    specifications: string;
    details: string;
    productImages: string[];
}

export async function DELETE(_, {params}) {
    try {
        await connectToDB();
        const {id} = await params;

        if (!id || !isValidObjectId(id)) {
            return Response.json({message: "شناسه معتبر نیست!"}, {status: 400});
        }

        const foundedProduct = await Product.findById(id).lean() as IProduct;
        if (!foundedProduct) {
            return Response.json({message: "یافت نشد!"}, {status: 404});
        }

        for (const product of foundedProduct.productImages) {
            const imagePath = path.join(process.cwd(), "public", product);
            try {
                await unlink(imagePath);
            } catch (err) {
                console.error("خطا در حذف فایل:", err);
            }
        }

        await Product.deleteOne({_id: id})
        return Response.json({message: "محصول با موفقیت حذف شد"}, {status: 200});
    } catch (e) {
        return Response.json({message: e}, {status: 500});
    }
}

export async function PATCH(req, {params}) {
    try {
        await connectToDB();
        const {id} = await params;

        if (!id || !isValidObjectId(id)) {
            return Response.json({message: "شناسه معتبر نیست!"}, {status: 400});
        }

        const foundedProduct = await Product.findById(id).lean() as IProduct;
        if (!foundedProduct) {
            return Response.json({message: "یافت نشد!"}, {status: 404});
        }

        const formData = await req.formData();
        const title = formData.get("title") as string;
        const price = formData.get("price") as number;
        const categoryId = formData.get("categoryId") as mongoose.Types.ObjectId;
        const stock = formData.get("stock") as number;
        const discount = formData.get("discount") as number;
        const specifications = formData.get("specifications") as string;
        const details = formData.get("details") as string;
        const productImages = formData.getAll("productImages") as File[];

        let updatedData = {} as IProduct;

        if (title) updatedData.title = title;
        if (price) updatedData.price = price;
        if (categoryId && isValidObjectId(categoryId)) updatedData.category = categoryId;
        if (stock) updatedData.stock = stock;
        if (discount) updatedData.discount = discount;
        if (specifications) updatedData.specifications = specifications;
        if (details) updatedData.details = details;

        if (productImages.length > 0) {
            for (const product of foundedProduct.productImages) {
                const imagePath = path.join(process.cwd(), "public", product);
                try {
                    await unlink(imagePath);
                } catch (err) {
                    console.error("خطا در حذف فایل:", err);
                }
            }

            const validImages = productImages.filter(file => file.size > 0 && file.name);
            if (validImages) {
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
                updatedData.productImages = uploadedImagePaths;
            }
        }

        if (Object.keys(updatedData).length > 0) {
            await Product.updateOne({_id: id}, {$set: updatedData})
        }

        return Response.json(
            {message: "محصول با موفقیت بروزرسانی شد"},
            {status: 200},
        );
    } catch (e) {
        return Response.json({message: e}, {status: 500});
    }
}