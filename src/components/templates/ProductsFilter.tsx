"use client";
import React, {useEffect, useState} from "react";
import {usePathname} from "next/navigation";
import {Select, Selection, SelectItem, Switch} from "@heroui/react";
import {useAppDispatch, useAppSelector} from "@/redux/hooks";
import {getCategoryListFromServer, handleProductFilter, resetFilters} from "@/redux/slice/MainSlice";

interface ProductsFilterProps {
    categoryId?: string
}

function ProductsFilter({categoryId}: ProductsFilterProps) {
    const pathname = usePathname();

    const {categoryList} = useAppSelector((state) => state.main);
    const dispatch = useAppDispatch();

    const [inStockOnly, setInStockOnly] = useState(false);
    const [category, setCategory] = React.useState<Selection>(new Set([]));

    useEffect(() => {
        dispatch(getCategoryListFromServer());

        return () => {
            dispatch(resetFilters());
        };
    }, [dispatch, pathname]);

    useEffect(() => {
        dispatch(handleProductFilter({
            categoryId: Object.values(category)[0],
            inStockOnly: inStockOnly
        }))
    }, [inStockOnly, category]);

    return (
        <div className="col-span-4 md:col-span-1">
            <div className="flex flex-col gap-16">
                <div className="">
                    {pathname.startsWith("/products/category") ? (
                        <p className="md:text-sm text-base font-bold">دسته بندی فلان</p>
                    ) : (
                        <Select className="max-w-xs" label="دسته بندی..." selectedKeys={category}
                                onSelectionChange={setCategory}>
                            {categoryList.map((category) => (
                                <SelectItem key={category._id}>{category.name}</SelectItem>
                            ))}
                        </Select>
                    )}
                </div>
                <div className="">
                    <Switch isSelected={inStockOnly} onValueChange={setInStockOnly}>فقط کالاهای موجود</Switch>
                </div>
            </div>
        </div>
    );
}

export default ProductsFilter;
