import connectToDB from "@/configs/db";
import Order from "@/models/Order";
import {cookies} from "next/headers";
import {verifyAccessToken} from "@/utils/auth";

export async function GET(){
    try {
        await connectToDB()
        const cookieStore = await cookies()
        const accessToken = cookieStore.get("accessToken")?.value
        const isValidAccessToken = verifyAccessToken(accessToken as string);
        if (!isValidAccessToken) {
            return Response.json(
                {message: "خطا در عملیات احراز هویت"},
                {status: 400}
            );
        }

        const userOrders = await Order.find({user: isValidAccessToken.id}).populate({
            path: "items.product",
            select: "_id title price discount",
        }).select("_id orderNumber status items totalQuantity totalPrice createdAt")
        console.log(userOrders)

        return Response.json({ data: userOrders }, { status: 200 });
    }catch (e) {
        return Response.json({ message: e }, { status: 500 });
    }
}