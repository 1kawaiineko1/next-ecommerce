"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { productI } from "@/types/product.type";
import ProductCard from "../product-card";

export default function RelatedProducts({
  products,
}: {
  products: productI[];
}) {
  const carouselRef = useRef<HTMLDivElement>(null);

  if (!products.length) return null;

  function scroll(direction: -1 | 1) {
    const carousel = carouselRef.current;
    const firstCard = carousel?.firstElementChild;
    const secondCard = firstCard?.nextElementSibling;
    if (!carousel || !firstCard || !secondCard) return;

    const cardStep =
      secondCard.getBoundingClientRect().left -
      firstCard.getBoundingClientRect().left;

    carousel.scrollBy({
      left: direction * cardStep,
      behavior: "smooth",
    });
  }

  return (
    <section aria-labelledby="related-products-heading" className="py-10">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full" />
          <h2 className="text-2xl font-bold text-gray-800">
            You May Also <span className="text-emerald-600">Like</span>
          </h2>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            aria-label="Previous"
            className="inline-flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
            onClick={() => scroll(-1)}
            type="button"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            aria-label="Next"
            className="inline-flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
            onClick={() => scroll(1)}
            type="button"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      <div
        className="flex snap-x snap-mandatory gap-[10px] overflow-x-auto pb-2 sm:gap-4"
        ref={carouselRef}
      >
        {products.map((product) => (
          <div
            className="w-[min(100%,343px)] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4rem)/5)]"
            key={product._id}
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
