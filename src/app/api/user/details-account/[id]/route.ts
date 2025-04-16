import connectToDB from "@/configs/db";
import {isValidObjectId} from "mongoose";
import User from "@/models/User";
import path from "path";
import * as fs from "fs";
import {unlink, writeFile} from "fs/promises";

export async function PATCH(
    req: Request,
    {params}: { params: Promise<{ id: string }> }
) {
    try {
        await connectToDB();
        const {id} = await params;

        if (!isValidObjectId(id)) {
            return Response.json({message: "شناسه نامعتبر"}, {status: 400});
        }

        const foundedUser = await User.findById(id);

        if (!foundedUser) {
            return Response.json({message: "کاربر پیدا نشد"}, {status: 404});
        }

        const formData = await req.formData();
        const firstName = formData.get("firstName") as string;
        const lastName = formData.get("lastName") as string;
        const phoneNumber = formData.get("phoneNumber") as string;
        const email = formData.get("email") as string;
        const avatarImg = formData.get("avatarImg") as File;

        const updatedData: {
            firstName?: string;
            lastName?: string;
            mobile?: string;
            email?: string;
            avatar?: string;
        } = {};

        if (firstName) updatedData.firstName = firstName;
        if (lastName) updatedData.lastName = lastName;
        if (phoneNumber) updatedData.mobile = phoneNumber;
        if (email) updatedData.email = email;

        if (avatarImg) {
            if (foundedUser.avatar) {
                const imageName = foundedUser.avatar.split("/api/uploads/")[1]
                const imagePath = path.join(
                    process.cwd(),
                    "uploads", imageName
                );
                try {
                    await unlink(imagePath);
                } catch (e) {
                    console.error("خطا در حذف فایل:", e);
                }
            }

            const bytes = await avatarImg.arrayBuffer();
            const buffer = Buffer.from(bytes);

            const uploadDir = path.join(process.cwd(), "uploads");
            await fs.promises.mkdir(uploadDir, {recursive: true});

            const fileName = `${Date.now()} - ${avatarImg.name}`;
            const filePath = path.join(uploadDir, fileName);
            await writeFile(filePath, buffer);

            updatedData.avatar = `/api/uploads/${fileName}`;
        }

        if (Object.keys(updatedData).length > 0) {
            foundedUser.firstName = updatedData.firstName;
            foundedUser.lastName = updatedData.lastName;
            foundedUser.mobile = updatedData.mobile;
            foundedUser.email = updatedData.email;

            if (updatedData.avatar) {
                foundedUser.avatar = updatedData.avatar;
            }

            await foundedUser.save();
        }

        return Response.json(
            {message: "اطلاعات شما با موفقیت بروزرسانی شد"},
            {status: 200}
        );
    } catch (e) {
        return Response.json({message: e}, {status: 500});
    }
}
