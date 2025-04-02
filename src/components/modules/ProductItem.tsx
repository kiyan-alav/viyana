"use client";
import Link from "next/link";
import Image from "next/image";
import { MAIN_PATH } from "@/routes/path";

interface ProductItemProps {
  _id: string;
  title: string;
  price: number;
  productImages: string[];
  discount: number;
}

export default function ProductItem({
  _id,
  price,
  productImages,
  title,
  discount,
}: ProductItemProps) {
  return (
    <>
      <Link href={MAIN_PATH.productDetail(_id)} className="block">
        <div className="group box-border overflow-hidden flex rounded-md cursor-pointer ltr:pr-0 rtl:pl-0 pb-2 lg:pb-3 flex-col items-start transition duration-200 ease-in-out transform hover:-translate-y-1 md:hover:-translate-y-1.5 hover:shadow-md bg-white border">
          <div className="relative h-48 w-full">
            <Image
              src={`${productImages[0]}`}
              alt="product"
              fill
              className="overflow-hidden w-full h-full"
            />
          </div>
          <div className="w-full overflow-hidden p-2 md:px-2.5 xl:px-4">
            <h2 className="truncate mb-1 text-sm md:text-base font-semibold text-slate-900">
              {title}
            </h2>
            <div
              className="font-semibold text-sm sm:text-base mt-1.5 flex flex-wrap gap-x-2 lg:text-lg lg:mt-2.5
           text-heading"
            >
              <span className="inline-block">
                {discount === 0 && `${price.toLocaleString("ir-fa")} تومان`}
                {discount > 0 && `${price - (discount * price) / 100} تومان`}
              </span>
              <del className="sm:text-base font-normal text-gray-800">
                {discount > 0 && `${price} تومان`}
              </del>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
