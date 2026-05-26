"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
export default function CustomSwiper({ children }: any) {
  return (
    <div className="grid w-full h-full">
      <Swiper
        modules={[FreeMode]}
        spaceBetween={15}
        grabCursor
        loop
        freeMode={{
          enabled: true,
          sticky: true, // 👈 important
        }}
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 }
        }}
        className="w-full justify-center items-center py-10!"
      >
        {Array.isArray(children) ? (
          children.map((child, index) => (
            <SwiperSlide className="relative" key={index}>
              {child}
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide className="relative">{children}</SwiperSlide>
        )}
      </Swiper>
    </div>
  );
}