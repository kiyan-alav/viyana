"use client";
import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { Select, SelectItem, Switch } from "@heroui/react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { getCategoryListFromServer } from "@/redux/slice/MainSlice";

function ProductsFilter() {
  const pathname = usePathname();

  const { categoryList } = useAppSelector((state) => state.main);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCategoryListFromServer());
  }, [dispatch]);

  return (
    <div className="col-span-4 md:col-span-1">
      <div className="flex flex-col gap-16">
        <div className="">
          {pathname.startsWith("/products/category") ? (
            <p className="md:text-sm text-base font-bold">دسته بندی فلان</p>
          ) : (
            <Select className="max-w-xs" label="دسته بندی...">
              {categoryList.map((category) => (
                <SelectItem key={category._id}>{category.name}</SelectItem>
              ))}
            </Select>
          )}
        </div>
        <div className="">
          <Switch>فقط کالاهای موجود</Switch>
        </div>
      </div>
    </div>
  );
}

export default ProductsFilter;
