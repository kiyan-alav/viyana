import connectToDB from "@/configs/db";
import Comment from "@/models/Comment";
import {paginate} from "@/utils/paginate";

export async function GET(req: Request) {
    try {
        await connectToDB();

        const {searchParams} = new URL(req.url)
        const page = Number(searchParams.get("page")) || 1;
        const limit = Number(searchParams.get("limit")) || 10;

        const query = Comment.find()
            .populate("user", "_id firstName lastName")
            .populate({
                path: "product",
                select: "_id title category",
                populate: {
                    path: "category",
                    select: "_id name",
                },
            })
            .select("-__v -updatedAt");

        const result = await paginate(query, page, limit);

        return Response.json(result, {status: 200});
    } catch (error) {
        console.log(error)
        return Response.json({message: error}, {status: 500});
    }
}
