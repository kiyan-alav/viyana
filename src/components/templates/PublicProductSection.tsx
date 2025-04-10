"use client";
import ProductItem from "@/components/modules/ProductItem";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import {getProductListFromServer} from "@/redux/slice/MainSlice";
import {ProductItem as ProductItemType} from "@/redux/slice/types/mainSlice.types";
import {Pagination} from "@heroui/pagination";
import {useEffect, useState} from "react";

interface PublicProductSectionProps {
    categoryId?: string
}

function PublicProductSection({categoryId}: PublicProductSectionProps) {
    const {productList, productFilter} = useAppSelector((state) => state.main);
    const dispatch = useAppDispatch();

    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        dispatch(getProductListFromServer({
            page: currentPage,
            categoryId: categoryId ? categoryId : productFilter?.categoryId,
            inStockOnly: productFilter?.inStockOnly
        }));
    }, [dispatch, currentPage, productFilter]);

    const productData = (productList?.data ?? []) as ProductItemType[];

    return (
        <>
            <div
                className="grid gap-x-3 md:gap-x-5 xl:gap-x-7 gap-y-3 xl:gap-y-5 2xl:gap-y-8 bg-white grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
                {productData.map((product) => (
                    <ProductItem key={product._id} {...product} />
                ))}
            </div>
            <div className="ltrClass my-8 flex justify-center">
                <Pagination
                    color="primary"
                    page={currentPage}
                    total={productList?.totalPage as number}
                    onChange={setCurrentPage}
                />
            </div>
        </>
    );
}

export default PublicProductSection;
