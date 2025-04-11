"use client";
import Link from "next/link";
import { MAIN_PATH } from "@/routes/path";
import { Button } from "@heroui/button";
import {
  Accordion,
  AccordionItem,
  AccordionItemIndicatorProps,
} from "@heroui/accordion";
import { Icon } from "@iconify/react";
import CommentSection from "@/components/templates/CommentSection";
import ProductDetailSlider from "@/components/templates/ProductDetailSlider";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect, useState } from "react";
import { getProductDetailsFromServer } from "@/redux/slice/MainSlice";
import { toast } from "react-toastify";
import { TOAST_OPTIONS } from "@/utils/Toast";

interface ProductDetailsContentProps {
  productId: string;
}

export interface SelectedProductTypes {
  product: {
    image: string;
    title: string;
    price: number;
    id: string;
    discount: number;
  };
  quantity: number;
}

function ProductDetailsContent({ productId }: ProductDetailsContentProps) {
  const { productDetailsData } = useAppSelector((state) => state.main);
  const dispatch = useAppDispatch();

  const [productCount, setProductCount] = useState(0);

  const getDiscountedPrice = () => {
    if (!productDetailsData) return 0;
    const { price, discount } = productDetailsData.product;
    return price - (price * discount) / 100;
  };

  const addProductHandler = function () {
    if (productCount === 0) {
      toast.error("تعداد کالا انتخاب نشده است", TOAST_OPTIONS);
      return;
    }

    if (productCount > Number(productDetailsData?.product.stock)) {
      toast.error("تعداد انتخاب شده بیشتر از موجودی است", TOAST_OPTIONS);
      return;
    }

    const selectedProduct: SelectedProductTypes = {
      quantity: productCount,
      product: {
        title: productDetailsData?.product.title as string,
        price: productDetailsData?.product.price as number,
        image: productDetailsData?.product.productImages[0] as string,
        id: productDetailsData?.product._id as string,
        discount: productDetailsData?.product.discount as number,
      },
    };

    const existingProducts: SelectedProductTypes[] = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const productIndex = existingProducts.findIndex(
      (product) => product.product.id === selectedProduct.product.id
    );

    if (productIndex !== -1) {
      existingProducts[productIndex].quantity += productCount;
    } else {
      existingProducts.unshift(selectedProduct);
    }

    localStorage.setItem("products", JSON.stringify(existingProducts));
    window.dispatchEvent(new Event("productUpdated"));
    toast.success("محصول با موفقیت به سبد خرید اضافه شد", TOAST_OPTIONS);
  };

  useEffect(() => {
    dispatch(getProductDetailsFromServer(productId));
  }, [dispatch, productId]);

  return (
    <div className="grid grid-cols-2 gap-8">
      <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
        <ProductDetailSlider
          productImages={productDetailsData?.product.productImages}
        />
      </div>
      <div className="col-span-2 md:col-span-1">
        <div className="">
          <div className="flex items-start justify-between">
            <h2 className="text-palette-50 text-lg md:text-xl lg:text-2xl 2xl:text-3xl font-bold hover:text-black mb-3.5">
              {productDetailsData?.product.title}
            </h2>
            <div className="flex  gap-4 items-center">
              <div className="text-palette-50 font-bold text-base md:text-xl lg:text-2xl">
                {productDetailsData?.product.discount === 0 &&
                  `${productDetailsData?.product.price.toLocaleString(
                    "ir-fa"
                  )} تومان`}
                {Number(productDetailsData?.product.discount) > 0 &&
                  `${getDiscountedPrice().toLocaleString("ir-fa")} تومان`}
              </div>
              <div className="line-through text-gray-400 text-sm md:text-base lg:text-lg">
                {productDetailsData &&
                  productDetailsData.product.discount > 0 &&
                  `${productDetailsData?.product.price} تومان`}
              </div>
            </div>
          </div>
          <ul className="my-4 space-y-4">
            <li>
              <span className="font-semibold text-palette-50 inline-block ltr:pr-2 rtl:pl-2">
                دسته بندی:
              </span>
              {productDetailsData && (
                <Link
                  href={MAIN_PATH.category(
                    productDetailsData.product.category._id
                  )}
                  className="text-palette-100 font-semibold transition hover:underline hover:text-palette-50"
                >
                  {productDetailsData.product.category.name}
                </Link>
              )}
            </li>
            <li>
              <span className="font-semibold text-palette-50 inline-block ltr:pr-2 rtl:pl-2">
                موجودی:
              </span>
              <span className="text-palette-100 font-semibold transition hover:underline hover:text-palette-50">
                {productDetailsData?.product.stock}
              </span>
            </li>
            <li>
              <span className="font-semibold text-palette-50 inline-block ltr:pr-2 rtl:pl-2">
                مشخصات:
              </span>
              <p className="text-palette-100 font-semibold text-sm lg:text-base leading-6 lg:leading-8">
                {productDetailsData?.product.specifications}
              </p>
            </li>
          </ul>
        </div>
        <hr />
        <div className="flex items-center gap-8 my-8">
          <div className="group flex items-center justify-between rounded-md overflow-hidden flex-shrink-0 border h-11 md:h-12 border-gray-300">
            <button
              onClick={() => setProductCount((prev) => Math.max(prev - 1, 0))}
              className="flex items-center justify-center flex-shrink-0 h-full transition ease-in-out duration-300 focus:outline-none w-10 md:w-12 text-heading border-e border-gray-300 hover:text-white hover:bg-palette-50"
            >
              <Icon icon="ic:outline-minus" width="24" height="24" />
            </button>
            <span className="font-semibold flex items-center justify-center h-full transition-colors duration-250 ease-in-out cursor-default flex-shrink-0 text-base text-heading w-12 md:w-20 xl:w-24">
              {productCount}
            </span>
            <button
              onClick={() => setProductCount((prev) => prev + 1)}
              className="flex items-center justify-center h-full flex-shrink-0 transition ease-in-out duration-300 focus:outline-none w-10 md:w-12 text-heading border-s border-gray-300 hover:text-white hover:bg-palette-50"
            >
              <Icon icon="ic:outline-plus" width="24" height="24" />
            </button>
          </div>
          <Button
            onPress={addProductHandler}
            className="text-[13px] md:text-sm leading-4 inline-flex items-center cursor-pointer transition ease-in-out duration-300 font-semibold text-center justify-center border-0 border-transparent focus-visible:outline-none focus:outline-none rounded-md h-11 md:h-12 px-5 bg-palette-50 text-white py-2 transform-none normal-case hover:text-white hover:bg-gray-600 hover:shadow-cart w-full md:w-6/12 xl:w-full"
          >
            افزودن به سبد خرید
          </Button>
        </div>
        <hr />
        <Accordion
          itemClasses={{
            heading:
              "text-sm font-bold text-palette-50 md:text-base lg:text-lg",
            content:
              "font-semibold pb-6 md:pb-7 leading-7 text-sm text-gray-600",
            indicator: "text-palette-50",
          }}
        >
          <AccordionItem
            key="1"
            title="اطلاعات تکمیلی"
            indicator={(props: AccordionItemIndicatorProps) =>
              props.isOpen ? (
                <Icon
                  className="rotate-90"
                  icon="ic:outline-minus"
                  width="24"
                  height="24"
                />
              ) : (
                <Icon icon="ic:outline-plus" width="24" height="24" />
              )
            }
          >
            {productDetailsData?.product.details}
          </AccordionItem>
          <AccordionItem
            key="2"
            title="نظرات مشتریان"
            indicator={(props: AccordionItemIndicatorProps) =>
              props.isOpen ? (
                <Icon
                  className="rotate-90"
                  icon="ic:outline-minus"
                  width="24"
                  height="24"
                />
              ) : (
                <Icon icon="ic:outline-plus" width="24" height="24" />
              )
            }
          >
            <CommentSection
              commentData={
                productDetailsData && productDetailsData.commentProduct
              }
              productId={productId}
            />
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}

export default ProductDetailsContent;
