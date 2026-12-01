"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Pagination } from "swiper/modules";

import carouselImage from "@/assets/home-slider.png";

import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    heading: "Fresh Products Delivered to your Door",
    description: "Get 20% off your first order",
    gradient: "from-green-500/90 to-green-400/50",
    buttonPadding: "px-6",
    actions: [
      { label: "Shop Now", href: "/products", style: "text-green-500" },
      { label: "View Deals", href: "/deals", style: "bg-transparent text-white" },
    ],
  },
  {
    heading: "Premium Quality Guaranteed",
    description: "Fresh from farm to your table",
    gradient: "from-[#00C950E5] to-[#05DF7280]",
    buttonPadding: "px-4",
    actions: [
      { label: "Shop Now", href: "/products", style: "text-blue-500" },
      { label: "Learn More", href: "/about", style: "bg-transparent text-white" },
    ],
  },
  {
    heading: "Fast & Free Delivery",
    description: "Same day delivery available",
    gradient: "from-green-500/90 to-green-400/50",
    buttonPadding: "px-4",
    actions: [
      { label: "Order Now", href: "/products", style: "text-purple-500" },
      { label: "Delivery Info", href: "/delivery", style: "bg-transparent text-white" },
    ],
  },
];

const buttonClassName =
  "inline-block rounded-lg border-2 border-white/50 py-2 text-base font-semibold transition-transform hover:scale-105";

function CustomNavButtons() {
  const swiper = useSwiper();

  return (
    <div className="custom-nav">
      <button
        aria-label="Previous slide"
        className="custom-prev"
        onClick={() => swiper.slidePrev()}
        type="button"
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
      </button>
      <button
        aria-label="Next slide"
        className="custom-next"
        onClick={() => swiper.slideNext()}
        type="button"
      >
        <ChevronRight aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}

export default function HomeCarousel() {
  return (
    <Swiper
      slidesPerView={1}
      spaceBetween={0}
      loop
      pagination={{
        clickable: true,
        renderBullet: (_index, className) => `<span class="${className}"></span>`,
      }}
      modules={[Pagination]}
      className="homeCarousel h-[400px]"
    >
      {slides.map(
        ({ heading, description, gradient, buttonPadding, actions }, index) => (
          <SwiperSlide key={heading}>
            <div className="relative h-full w-full overflow-hidden">
              <Image
                src={carouselImage}
                alt=""
                fill
                sizes="100vw"
                preload={index === 0}
                className="z-0 object-cover"
              />
              <div
                className={`relative z-10 h-full w-full bg-linear-to-r ${gradient} px-4 py-20 text-white`}
              >
                <div className="mx-auto h-full w-full px-4 content-center text-left container md:px-8">
                  <h2 className="mb-4 max-w-96 text-3xl font-bold text-white">
                    {heading}
                  </h2>
                  <p className="text-base">{description}</p>
                  <div className="mt-4">
                    {actions.map(({ label, href, style }, actionIndex) => (
                      <Link
                        className={`${buttonClassName} ${buttonPadding} ${
                          actionIndex === 0
                            ? `bg-white ${style}`
                            : `${style} ml-2`
                        }`}
                        href={href}
                        key={label}
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ),
      )}
      <CustomNavButtons />
    </Swiper>
  );
}
