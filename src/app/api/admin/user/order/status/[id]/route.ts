import connectToDB from "@/configs/db";
import {isValidObjectId} from "mongoose";
import Order from "@/models/Order";

export async function PUT(req: Request, {params}: { params: { id: string } }){
    try {
        await connectToDB();
        const {id} = await params

        if (!id || !isValidObjectId(id)) {
            return Response.json({message: "شناسه معتبر نیست!"}, {status: 400});
        }

        const {status} = await req.json()

        const validStatuses = ["PENDING", "ACCEPTED", "CANCELED"];

        if (!validStatuses.includes(status)) {
            return Response.json({ message: "وضعیت نامعتبر است!" }, { status: 400 });
        }

        await Order.findByIdAndUpdate(id, {
            $set: { status },
        });

        return Response.json({message: "وضعیت سفارش به روز رسانی شد"}, {status: 200})
    }catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}