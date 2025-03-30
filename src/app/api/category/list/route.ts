import connectToDB from "@/configs/db";
import Category from "@/models/Category";

export async function GET(){
    try {
        await connectToDB()
        const categoryList = await Category.find().select("-__v")

        return Response.json({data: categoryList}, {status: 200})
    }catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}