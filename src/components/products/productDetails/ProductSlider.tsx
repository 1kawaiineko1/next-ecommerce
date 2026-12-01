"use client";
import React, { useState } from "react";
// Import Swiper React components
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { FreeMode, Thumbs } from "swiper/modules";
import Image from "next/image";

export default function ProductSlider({ images }: { images: string[] }) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperClass | null>(null);

  return (
    <>
      <Swiper
        style={
          {
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          } as React.CSSProperties
        }
        spaceBetween={0}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[FreeMode, Thumbs]}
        className="mySwiper2 !h-auto !aspect-[3/4]"
      >
        {images.map((image, index) => {
          return (
            <SwiperSlide className="!bg-white" key={`main-${index}`}>
              <Image
                src={image}
                width={500}
                height={500}
                alt={`main-img-${index}`}
                className="!object-contain"
                loading="eager"
                unoptimized
              />
            </SwiperSlide>
          );
        })}
      </Swiper>
      <Swiper
        onSwiper={setThumbsSwiper}
        spaceBetween={2}
        slidesPerView={3.5}
        freeMode={true}
        watchSlidesProgress={true}
        modules={[FreeMode, Thumbs]}
        className="mySwiper !mt-2 !h-auto !py-[5px]"
      >
        {images.map((image, index) => {
          return (
            <SwiperSlide
              className="!h-auto !aspect-[3/4] !cursor-pointer !border-4 !border-transparent !bg-white [&.swiper-slide-thumb-active]:!border-[#337ab7] hover:!border-[#337ab7] !transition-colors !duration-300"
              key={`thumbnail-${index}`}
            >
              <button
                aria-label={`Show product image ${index + 1}`}
                className="block h-full w-full"
                type="button"
              >
                <Image
                  src={image}
                  width={500}
                  height={500}
                  alt={`thumbnail-img-${index}`}
                  className="h-full w-full object-cover"
                  loading="eager"
                  unoptimized
                />
              </button>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </>
  );
}
