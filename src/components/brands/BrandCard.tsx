import { ProductBrandI } from "@/types/brand.type";
import Image from "next/image";
import React from "react";
import { Card, CardContent } from "../ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default function BrandCard({ brand }: { brand: ProductBrandI }) {
  return (
    <Link href={`/products?brand=${brand._id}`}>
      <Card className="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-violet-200 transition-all duration-300 hover:-translate-y-1 gap-0">
        <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-3 p-4 flex items-center justify-center relative">
          {brand.image ? (
            <Image
              alt={brand.name}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
              fill
              src={brand.image}
              unoptimized
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full items-center justify-center bg-slate-50 text-sm text-slate-400"
            >
              No image
            </div>
          )}
        </div>
        <CardContent className="">
          <h3 className="font-semibold text-gray-900 text-center text-sm group-hover:text-violet-600 transition-colors truncate">
            {brand.name}
          </h3>
          <div className="flex justify-center mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs text-violet-600 flex items-center gap-1">
              View Products
              <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
