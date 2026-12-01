import Image from "next/image";
import { Eye, Heart, Plus, RefreshCw, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { productI } from "@/types/product.type";
import Link from "next/link";

import AddToCartBtn from "./AddToCartBtn";
import AddToWishlistBtn from "./AddToWishlistBtn";

function RatingStars({ rating }: { rating: number }) {
  const clampedRating = Math.max(0, Math.min(5, rating));

  return (
    <span
      aria-label={`${clampedRating.toFixed(1)} out of 5 stars`}
      className="flex items-center"
      role="img"
    >
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, clampedRating - index));

        return (
          <span className="relative size-[18px]" key={index}>
            <Star
              aria-hidden="true"
              className="absolute inset-0 size-[18px] text-amber-400"
              strokeWidth={1.8}
            />
            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <Star
                aria-hidden="true"
                className="size-[18px] fill-amber-400 text-amber-400"
                strokeWidth={1.8}
              />
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function ProductCard({
  product,
  priority = false,
}: {
  product: productI;
  priority?: boolean;
}) {
  const discountedPrice = product.priceAfterDiscount;
  const currentPrice =
    typeof discountedPrice === "number" &&
    discountedPrice > 0 &&
    discountedPrice < product.price
      ? discountedPrice
      : product.price;
  const hasDiscount = currentPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - currentPrice) / product.price) * 100)
    : 0;
    

  return (
    <Card className="bg-white border border-gray-200 rounded-lg overflow-hidden transition-all hover:shadow-md hover:-translate-y-1.25 p-0 gap-0">
      <div className="relative aspect-[1.05/1] bg-white">
        {product.imageCover ? (
          <Image
            alt={product.title}
            className="w-full h-60 object-contain bg-white"
            fill
            src={product.imageCover}
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full items-center justify-center bg-slate-50 text-sm text-slate-400"
          >
            No image
          </div>
        )}

        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded bg-[#ff3548] px-2 py-1 text-xs text-white">
            -{discountPercent}%
          </span>
        )}

        <div className="absolute top-3 right-3 flex flex-col space-y-2">
          <AddToWishlistBtn product={product} />
          <Button
            aria-label={`Compare ${product.title}`}
            className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-[#16a34a] shadow-sm"
            size="icon"
            variant="ghost"
          >
            <RefreshCw aria-hidden="true" className="size-[18px]" />
          </Button>
          <Link href={`/products/${product._id}`}>
            <Button
              aria-label={`View ${product.title}`}
              className="bg-white h-8 w-8 rounded-full flex items-center justify-center text-gray-600 hover:text-[#16a34a] shadow-sm"
              size="icon"
              variant="ghost"
            >
              <Eye aria-hidden="true" className="size-[18px]" />
            </Button>
          </Link>
        </div>
      </div>

      <CardContent className="p-4">
        <p className="text-xs text-gray-500 mb-1">{product.category.name}</p>
        <Link href={`/products/${product._id}`}>
          <h3 className="font-medium mb-1 cursor-pointer">{product.title}</h3>
        </Link>

        <div className="flex items-center mb-2">
          <RatingStars rating={product.ratingsAverage} />
          <span className="truncate text-xs text-slate-500">
            {product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex min-w-0 items-baseline gap-2">
            <span
              className={`truncate text-lg font-bold ${
                hasDiscount ? "text-[#16a34a]" : "text-gray-800"
              }`}
            >
              {currentPrice} EGP
            </span>
            {hasDiscount && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {product.price} EGP
              </span>
            )}
          </div>
          <AddToCartBtn product={product} />
        </div>
      </CardContent>
    </Card>
  );
}
