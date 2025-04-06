import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import TestSlider1 from "@/public/images/banner-2.jpg";
import TestSlider2 from "@/public/images/banner-3.jpg";
import TestSlider3 from "@/public/images/banner-8.jpg";

interface ProductDetailSliderProps {
  productImages: string[]
}

function ProductDetailSlider({productImages}: ProductDetailSliderProps) {
  return (
    <>
      <div className="h-[500]">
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
          {
            productImages?.map((image, idx) => <SwiperSlide className="rounded-lg overflow-hidden" key={idx}>
              <div className="h-[30vh] w-full relative">
                <Image
                    src={image ?? ""}
                    alt="logo"
                    fill
                    className="overflow-hidden"
                />
              </div>
            </SwiperSlide>)
          }
        </Swiper>
      </div>
      <div className="">
        <Swiper
          pagination={{
            dynamicBullets: true,
          }}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerView={3}
          spaceBetween={20}
          modules={[Autoplay, Pagination]}
          className="h-full"
        >
          {
            productImages?.map((image, idx) => <SwiperSlide className="rounded-lg overflow-hidden" key={idx}>
              <div className="h-44 w-44 relative">
                <Image
                    src={image}
                    alt="logo"
                    fill
                    className="overflow-hidden"
                />
              </div>
            </SwiperSlide>)
          }
        </Swiper>
      </div>
    </>
  );
}

export default ProductDetailSlider;
