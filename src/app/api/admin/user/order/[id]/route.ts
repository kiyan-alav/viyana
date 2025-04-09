import connectToDB from "@/configs/db";
import {isValidObjectId} from "mongoose";
import Order from "@/models/Order";

export async function GET(_: Request, {params}: { params: { id: string } }) {
    try {
        await connectToDB();
        const {id} = await params

        if (!id || !isValidObjectId(id)) {
            return Response.json({message: "شناسه معتبر نیست!"}, {status: 400});
        }

        const userOrders = await Order.find({user: id}).populate("user", "firstName lastName").populate("items.product", "_id title price discount").select("-updatedAt -__v")

        return Response.json({data: userOrders}, {status: 200})
    } catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}