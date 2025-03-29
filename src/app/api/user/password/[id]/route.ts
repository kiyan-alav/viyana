import connectToDB from "@/configs/db";
import {isValidObjectId} from "mongoose";
import User from "@/models/User";
import {hashPassword, verifyPassword} from "@/utils/auth";

export async function PUT(req: Request, {params}: { params: { id: string } }) {
    try {
        await connectToDB();
        const {id} = await params;
        const body = await req.json();
        const {currentPassword, newPassword} = body;

        if (!isValidObjectId(id)) {
            return Response.json({message: "شناسه نامعتبر!"}, {status: 400})
        }

        const foundedUser = await User.findById(id)
        if(!foundedUser){
            return Response.json({message: "کاربر یافت نشد"}, {status: 404})
        }

        const verifyOldPassword = await verifyPassword(currentPassword, foundedUser.password)

        if (!verifyOldPassword) {
            return Response.json(
                { message: "پسورد فعلی نادرست است" },
                { status: 400 },
            );
        }

        foundedUser.password = await hashPassword(newPassword)
        await foundedUser.save()

        return Response.json({message: "پسورد با موقیت تغییر کرد"}, {status: 200})
    } catch (e) {
        console.log(e)
        return Response.json({message: e}, {status: 500})
    }
}

