import connectToDB from "@/configs/db";
import {cookies} from "next/headers";
import {verifyAccessToken} from "@/utils/auth";

export async function POST(req: Request) {
    try {
        await connectToDB();
        const cookieStore = await cookies()
        const body = await req.json()
        const {items, totalQuantity, totalPrice} = body
        const {accessToken} = cookieStore.get("accessToken")?.value as string

        const isValidAccessToken = verifyAccessToken(accessToken as string);

        if (!isValidAccessToken) {
            return Response.json(
                {message: "خطا در عملیات احراز هویت"},
                {status: 400}
            );
        }


    } catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}