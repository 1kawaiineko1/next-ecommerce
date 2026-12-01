import Image from "next/image";
import React from "react";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { CategoryI } from "@/types/category.type";

export default function CategoryCard({ category }: { category: CategoryI }) {
  return (
    <Link href={`categories/${category._id}`}>
      <Card className="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-6 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 hover:-translate-y-1 gap-0">
        <div className="aspect-square rounded-xl overflow-hidden bg-gray-50 mb-4 relative">
          {category.image ? (
            <Image
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              fill
              src={category.image}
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
          <h3 className="font-bold text-gray-900 text-center group-hover:text-[#16A34A] transition-colors">
            {category.name}
          </h3>
          <div className="flex justify-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="text-xs text-[#16A34A] flex items-center gap-1">
              View Subcategories
              <FontAwesomeIcon icon={faArrowRight} className="text-[10px]" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
