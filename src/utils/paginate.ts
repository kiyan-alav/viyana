import { Document, Query } from "mongoose";

interface PaginationResult<T> {
    data: T[];
    pageNumber: number;
    pageSize: number;
    totalCount: number;
    totalPage: number;
    prevPage: number | null;
    nextPage: number | null;
}

export async function paginate<T extends Document>(
    query: Query<T[], T>,
    page: number = 1,
    limit: number = 10
): Promise<PaginationResult<T>> {
    const pageNumber = Math.max(page, 1);
    const pageSize = Math.max(limit, 1);
    const skip = (pageNumber - 1) * pageSize;

    const [data, totalCount] = await Promise.all([
        query.skip(skip).limit(pageSize),
        query.model.countDocuments(query.getQuery())
    ]);

    const totalPage = Math.ceil(totalCount / pageSize);

    return {
        data,
        pageNumber,
        pageSize,
        totalCount,
        totalPage,
        prevPage: pageNumber > 1 ? pageNumber - 1 : null,
        nextPage: pageNumber < totalPage ? pageNumber + 1 : null
    };
}
