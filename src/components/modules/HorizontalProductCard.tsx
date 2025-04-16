import Image from "next/image";
import Link from "next/link";
import { MAIN_PATH } from "@/routes/path";
import { SelectedProductTypes } from "../templates/ProductDetailsContent";
import { Icon } from "@iconify/react/dist/iconify.js";

function HorizontalProductCard({ product, quantity }: SelectedProductTypes) {
  return (
    <Link href={`${MAIN_PATH.productDetail(product.id)}`} className="block">
      <div className="flex justify-between">
        <div className="w-20 h-20 relative">
          <Image src={product.image} alt="logo" fill />
        </div>
        <div className="flex flex-col">
          <p className="">{product.title}</p>
          <p className="flex items-center">
            {quantity}
            <Icon icon="ic:baseline-close" width="16" height="16" />
          </p>
        </div>
      </div>
    </Link>
  );
}

export default HorizontalProductCard;
