import connectToDB from "@/configs/db";
import User from "@/models/User"
import Order from "@/models/Order"

export async function GET() {
    try {
        await connectToDB()


    } catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}