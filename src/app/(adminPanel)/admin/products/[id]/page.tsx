"use client";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { Select, Selection, SelectItem } from "@heroui/react";
import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";
import Image from "next/image";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  editProductToServer,
  getSingleProductFromServer,
} from "@/redux/slice/AdminSlice";
import { useCategoryList } from "@/hooks/useCategoryList";
import { useInfiniteScroll } from "@heroui/use-infinite-scroll";
import { useParams } from "next/navigation";

function EditProduct() {
  const dispatch = useAppDispatch();
  const { singleProduct } = useAppSelector((state) => state.admin);

  const params = useParams();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [category, setCategory] = useState<Selection>(new Set([]));
  const [stock, setStock] = useState(0);
  const [specification, setSpecification] = useState("");
  const [details, setDetails] = useState("");
  const [productImgFiles, setProductImgFiles] = useState<File[] | string[]>([]);
  const [productImgDisplays, setProductImgDisplays] = useState<
    File[] | string[]
  >([]);

  const [isOpen, setIsOpen] = useState(false);

  const { categoryList, isLoading } = useCategoryList();
  const [, scrollerRef] = useInfiniteScroll({
    isEnabled: isOpen,
    shouldUseLoader: true,
  });

  const onFileSelectProductImage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file && productImgFiles.length < 3) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductImgFiles((prev) => [...prev, file] as File[]);
        setProductImgDisplays((prev) => [...prev, reader.result] as string[]);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("مجاز بع آپلود بیش از 3 عکس نمی باشید", TOAST_OPTIONS);
    }
  };

  const replaceImage = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductImgFiles((prev) => {
          const newFiles = [...prev];
          newFiles[index] = file;
          return newFiles as File[];
        });
        setProductImgDisplays((prev) => {
          const newDisplays = [...prev];
          newDisplays[index] = reader.result as string;
          return newDisplays as string[];
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index: number) => {
    setProductImgFiles((prev) => prev.filter((_, i) => i !== index) as File[]);
    setProductImgDisplays(
      (prev) => prev.filter((_, i) => i !== index) as string[]
    );
  };

  const editProductHandler = async function () {
    const formData = new FormData();

    formData.append("title", title);
    formData.append("price", price.toString());
    formData.append("categoryId", Object.values(category)[0]);
    formData.append("stock", stock.toString());
    formData.append("discount", discount.toString());
    formData.append("specifications", specification);
    formData.append("details", details);

    productImgFiles.forEach((file) => {
      formData.append("productImages", file);
    });

    if (params.id) {
      dispatch(
        editProductToServer({
          data: formData,
          id: params.id as string,
        })
      );
    }
  };

  useEffect(() => {
    if (singleProduct) {
      setTitle(singleProduct.title);
      setPrice(singleProduct.price);
      setDiscount(singleProduct.discount);
      setCategory(new Set([singleProduct.category._id]));
      setStock(singleProduct.stock);
      setSpecification(singleProduct.specifications);
      setDetails(singleProduct.details);
      setProductImgDisplays(singleProduct.productImages);
    }
  }, [singleProduct]);

  useEffect(() => {
    if (params.id) {
      dispatch(getSingleProductFromServer(params.id as string));
    }
  }, [dispatch, params.id]);

  return (
    <>
      <h2 className="text-lg md:text-xl xl:text-2xl font-bold text-palette-50">
        ویرایش محصول
      </h2>
      <div className="flex flex-col gap-4 mt-4">
        <div className="grid grid-cols-5 gap-4">
          <Input
            isRequired
            label="عنوان محصول"
            labelPlacement="outside"
            type="text"
            className="col-span-1 font-semibold"
            classNames={{
              inputWrapper:
                "bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            value={title}
            onValueChange={setTitle}
          />
          <Input
            isRequired
            label="قیمت"
            labelPlacement="outside"
            type="text"
            className="col-span-1 font-semibold"
            classNames={{
              inputWrapper:
                "bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            value={String(price)}
            onChange={(e) => setPrice(+e.target.value)}
          />
          <Input
            label="تخفیف"
            labelPlacement="outside"
            type="text"
            className="col-span-1 font-semibold"
            classNames={{
              inputWrapper:
                "bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            value={String(discount)}
            onChange={(e) => setDiscount(+e.target.value)}
          />
          <Select
            isRequired
            className="col-span-1 font-semibold"
            label="دسته بندی"
            labelPlacement="outside"
            classNames={{
              trigger:
                "bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            isLoading={isLoading}
            items={categoryList?.data ?? []}
            scrollRef={scrollerRef}
            onOpenChange={setIsOpen}
            selectedKeys={category}
            onSelectionChange={setCategory}
          >
            {(item) => (
              <SelectItem key={item._id} className="capitalize">
                {item.name}
              </SelectItem>
            )}
          </Select>
          <Input
            isRequired
            label="تعداد موجودی"
            labelPlacement="outside"
            type="number"
            className="col-span-1 font-semibold"
            classNames={{
              inputWrapper:
                "bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            value={String(stock)}
            onChange={(e) => setStock(+e.target.value)}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Textarea
            className="col-span-1 font-semibold h-full"
            classNames={{
              inputWrapper:
                "h-max bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            isRequired
            label="مشخصات"
            labelPlacement="outside"
            value={specification}
            onValueChange={setSpecification}
          />
          <Textarea
            className="col-span-1 font-semibold h-full"
            classNames={{
              inputWrapper:
                "h-max bg-white data-[hover=true]:bg-white group-data-[focus=true]:bg-white",
            }}
            label="توضیحات تکمیلی"
            labelPlacement="outside"
            value={details}
            onValueChange={setDetails}
          />
        </div>
        <div className="grid grid-cols-2 gap-8">
          <Input
            type="file"
            id="category"
            className="hidden"
            onChange={onFileSelectProductImage}
          />
          <div className="col-span-1">
            <label
              className="bg-white rounded-lg p-5 pt-6 border border-solid cursor-pointer flex flex-col items-center"
              htmlFor="category"
            >
              <Icon icon="mdi:image-add-outline" width="36" height="36" />
              <span className="text-medium text-palette-50 mt-2">
                برای بارگذاری <span className="text-palette-50">کلیک</span>{" "}
                نمایید
              </span>
            </label>
          </div>
          <div className="col-span-1 flex gap-4">
            {productImgDisplays.map((img, index) => (
              <div
                key={index}
                className="relative border border-solid rounded-lg w-36 h-24"
              >
                <Image src={img as string} alt={`category-${index}`} fill />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white text-xs p-1 rounded-full w-5 h-5"
                >
                  ✕
                </button>
                <label
                  htmlFor={`replace-${index}`}
                  className="absolute bottom-1 left-1 bg-gray-800 text-white px-2 py-1 text-xs cursor-pointer rounded"
                >
                  جایگزینی
                </label>
                <Input
                  type="file"
                  id={`replace-${index}`}
                  className="hidden"
                  onChange={(e) => replaceImage(index, e)}
                />
              </div>
            ))}
          </div>
        </div>
        <Button
          variant="solid"
          className="bg-blue-600 text-white w-1/4 py-4 px-8 font-bold"
          onPress={editProductHandler}
        >
          ویرایش
        </Button>
      </div>
    </>
  );
}

export default EditProduct;
