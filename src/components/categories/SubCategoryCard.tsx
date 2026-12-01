import { SubCategoryI } from "@/types/category.type";
import Link from "next/link";
import React from "react";
import { Card, CardContent } from "../ui/card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFolderOpen } from "@fortawesome/free-solid-svg-icons";

export default function SubCategoryCard({
  subcategory,
}: {
  subcategory: SubCategoryI;
}) {
  return (
    <Link href={`/products?subcategory=${subcategory._id}`}>
      <Card className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 hover:-translate-y-1 gap-0">
        <div className="w-14 h-14 rounded-xl bg-[#f0fdf4] flex items-center justify-center mb-4 group-hover:bg-[#dcfce7] transition-colors">
          <FontAwesomeIcon
            icon={faFolderOpen}
            className="text-2xl text-[#16a34a] "
          />
        </div>

        <CardContent className="p-0">
          <h3 className="font-bold text-gray-900 text-lg group-hover:text-[#16a34a] transition-colors mb-2">
            {subcategory.name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-[#16a34a] opacity-0 group-hover:opacity-100 transition-opacity">
            <span>Browse Products</span>
            <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
