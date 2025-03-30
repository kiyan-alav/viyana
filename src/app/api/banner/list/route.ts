import connectToDB from "@/configs/db";
import Banner from "@/models/Banner";

export async function GET(){
    try {
        await connectToDB()
        const bannerList = await Banner.find().select("-__v")

        return Response.json({data: bannerList}, {status: 200})
    }catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}