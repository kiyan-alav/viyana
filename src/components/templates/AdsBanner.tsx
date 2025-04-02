"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useEffect } from "react";
import { getBannerListFromServer } from "@/redux/slice/MainSlice";
import Image from "next/image";
import Link from "next/link";

function AdsBanner() {
  const { bannerList } = useAppSelector((state) => state.main);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getBannerListFromServer());
  }, [dispatch]);

  return (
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
        .filter((item) => item.type === "RECTANGLE")
        .map((banner) => (
          <SwiperSlide key={banner._id} className="rounded-lg overflow-hidden">
            <Link
              href={banner.link}
              className="h-full group flex justify-center overflow-hidden"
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
  );
}

export default AdsBanner;
