import connectToDB from "@/configs/db";
import Product from "@/models/Product";
import {paginate} from "@/utils/paginate";

export async function GET(req: Request) {
    try {
        await connectToDB();

        const {searchParams} = new URL(req.url)
        const page = Number(searchParams.get("page")) || 1;
        const limit = Number(searchParams.get("limit")) || 10;

        const query = Product.find()
            .populate("category", "name _id")
            .select("-__v");


        const result = await paginate(query, page, limit);

        return Response.json(result, {status: 200});
    } catch (e) {
        return Response.json({message: e}, {status: 500});
    }
}
