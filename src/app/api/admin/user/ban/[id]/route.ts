import connectToDB from "@/configs/db";
import {isValidObjectId} from "mongoose";
import User from "@/models/User";

export async function PUT(_: Request, {params}: { params: { id: string } }) {
    try {
        await connectToDB();
        const {id} = await params

        if (!id || !isValidObjectId(id)) {
            return Response.json({message: "شناسه معتبر نیست!"}, {status: 400});
        }

        const user = await User.findById(id);
        if (!user) {
            return Response.json({ message: "کاربر پیدا نشد" }, { status: 404 });
        }

        const updatedUser = await User.findByIdAndUpdate(id, {
            $set: { isActive: !user.isActive }
        })

        if(!updatedUser.isActive){
            return Response.json({ message: "کاربر رفع محدودیت شد" }, { status: 200 });
        }else {
            return Response.json({ message: "کاربر با موفقیت محدود شد" }, { status: 200 });
        }
    } catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}