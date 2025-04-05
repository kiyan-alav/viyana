"use client";
import ProductItem from "@/components/modules/ProductItem";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getProductListFromServer } from "@/redux/slice/MainSlice";
import { Pagination } from "@heroui/pagination";
import { useEffect } from "react";

function PublicProductSection() {
  const { productList } = useAppSelector((state) => state.main);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getProductListFromServer());
  }, [dispatch]);

  return (
    <>
      <div className="grid gap-x-3 md:gap-x-5 xl:gap-x-7 gap-y-3 xl:gap-y-5 2xl:gap-y-8 bg-white grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4">
        {productList.map((product) => (
          <ProductItem key={product._id} {...product} />
        ))}
      </div>
      <div className="ltrClass my-8 flex justify-center">
        <Pagination initialPage={1} total={10} />
      </div>
    </>
  );
}

export default PublicProductSection;
