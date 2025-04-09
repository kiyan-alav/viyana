import connectToDB from "@/configs/db";
import User from "@/models/User";

export async function GET(){
    try {
        await connectToDB()
        const usersList = await User.find().select("_id firstName lastName mobile email createdAt isActive role");

        return Response.json({data: usersList}, {status: 200})
    }catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}