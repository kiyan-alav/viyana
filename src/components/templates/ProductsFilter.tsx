"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Select, Selection, SelectItem, Switch } from "@heroui/react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  getCategoryListFromServer,
  getSingleCategoryFromServer,
  handleProductFilter,
  resetFilters,
} from "@/redux/slice/MainSlice";
import { CategoryItem } from "@/redux/slice/types/mainSlice.types";

interface ProductsFilterProps {
  categoryId?: string;
}

function ProductsFilter({ categoryId }: ProductsFilterProps) {
  const pathname = usePathname();

  const { categoryList, singleCategory } = useAppSelector(
    (state) => state.main
  );
  const dispatch = useAppDispatch();

  const [inStockOnly, setInStockOnly] = useState(false);
  const [category, setCategory] = React.useState<Selection>(new Set([]));

  useEffect(() => {
    dispatch(getCategoryListFromServer());
    if (categoryId) {
      dispatch(getSingleCategoryFromServer(categoryId));
    }

    return () => {
      dispatch(resetFilters());
    };
  }, [dispatch, pathname, categoryId]);

  useEffect(() => {
    dispatch(
      handleProductFilter({
        categoryId:
          Object.values(category)[0] !== "-1" ? Object.values(category)[0] : "",
        inStockOnly: inStockOnly,
      })
    );
  }, [dispatch, inStockOnly, category]);

  const selectItemList = categoryList as CategoryItem[];

  const defaultCategory: CategoryItem = {
    _id: "-1",
    name: "-",
    image: "",
    productCount: 0,
  };

  const itemsWithDefault: CategoryItem[] = [defaultCategory, ...selectItemList];

  return (
    <div className="col-span-4 md:col-span-1">
      <div className="flex flex-col gap-16">
        <div className="">
          {pathname.startsWith("/products/category") ? (
            <p className="md:text-sm text-base font-bold">
              {singleCategory?.name}
            </p>
          ) : (
            <Select<CategoryItem>
              className="max-w-xs"
              label="دسته بندی..."
              selectedKeys={category}
              onSelectionChange={setCategory}
              items={itemsWithDefault}
            >
              {(item) => <SelectItem key={item._id}>{item.name}</SelectItem>}
            </Select>
          )}
        </div>
        <div className="">
          <Switch isSelected={inStockOnly} onValueChange={setInStockOnly}>
            فقط کالاهای موجود
          </Switch>
        </div>
      </div>
    </div>
  );
}

export default ProductsFilter;
