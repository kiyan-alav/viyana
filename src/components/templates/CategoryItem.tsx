import Link from "next/link";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { MAIN_PATH } from "@/routes/path";

interface CategoryItemProps {
  _id: string;
  image: string;
  name: string;
  productCount: number;
}

function CategoryItem({ _id, image, name, productCount }: CategoryItemProps) {
  return (
    <Link href={MAIN_PATH.category(_id)} className="block">
      <div className="bg-palette-300 shadow-sm flex justify-between rounded-md p-4">
        <div className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-full overflow-hidden relative">
            <Image src={image} alt="logo" fill className="overflow-hidden" />
          </div>
          <h2 className="md:text-sm text-base font-bold">{name}</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-[palette-400 rounded-sm w-4 h-4 flex items-center justify-center md:text-sm text-base">
            {productCount}
          </span>
          <span>
            <Icon
              icon="ep:arrow-left-bold"
              width="12"
              height="12"
              style={{ color: "#000" }}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default CategoryItem;
