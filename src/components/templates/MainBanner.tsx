"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import CategoryItem from "./CategoryItem";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import {
  getBannerListFromServer,
  getCategoryListFromServer,
} from "@/redux/slice/MainSlice";
import { AppDispatch } from "@/redux/store";
import Link from "next/link";

function MainBanner() {
  const { bannerList, categoryList } = useAppSelector((state) => state.main);
  const dispatch = useAppDispatch();

  const fetchInitialData = () => async (dispatch: AppDispatch) => {
    await Promise.all([
      dispatch(getCategoryListFromServer()),
      dispatch(getBannerListFromServer()),
    ]);
  };

  useEffect(() => {
    dispatch(fetchInitialData());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-6 gap-4">
      <div className="col-span-6 lg:col-span-2">
        <div className="flex flex-col gap-4">
          {categoryList.map((category) => (
            <CategoryItem key={category._id} {...category} />
          ))}
        </div>
      </div>
      <div className="col-span-6 lg:col-span-4">
        <Swiper
          pagination={{
            dynamicBullets: true,
          }}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay, Pagination]}
          className="h-full"
        >
          {bannerList
            .filter((item) => item.type === "SQUARE")
            .map((banner) => (
              <SwiperSlide
                key={banner._id}
                className="rounded-lg overflow-hidden"
              >
                <Link
                  href={banner.link}
                  className="h-[60vh] w-full relative block"
                >
                  <Image
                    src={banner.image}
                    alt="logo"
                    fill
                    className="overflow-hidden"
                  />
                </Link>
              </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </div>
  );
}

export default MainBanner;
