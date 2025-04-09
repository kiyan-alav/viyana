import connectToDB from "@/configs/db";
import User from "@/models/User";
import {paginate} from "@/utils/paginate";

export async function GET(req: Request){
    try {
        await connectToDB()

        const {searchParams} = new URL(req.url)
        const page = Number(searchParams.get("page")) || 1;
        const limit = Number(searchParams.get("limit")) || 10;

        const query = User.find().select("_id firstName lastName mobile email createdAt isActive role");

        const result = await paginate(query, page, limit);

        return Response.json(result, {status: 200})
    }catch (e) {
        return Response.json({message: e}, {status: 500})
    }
}