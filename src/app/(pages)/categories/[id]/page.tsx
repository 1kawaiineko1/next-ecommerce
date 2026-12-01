import SubCategoryCard from "@/components/categories/SubCategoryCard";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  getAllSubCategoriesOnCategory,
  getSpecificCategory,
} from "@/services/categories.services";
import { CategoryI, SubCategoryI } from "@/types/category.type";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default async function SubCategories({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const response = await getAllSubCategoriesOnCategory(id);
  const subCategories: SubCategoryI[] = response.data;
  const categoryResponse = await getSpecificCategory(id);
  const category: CategoryI = categoryResponse.data;
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-gradient-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80] text-white">
        <div className="container mx-auto px-4 py-12 sm:py-16">
          <Breadcrumb className="flex items-center gap-2 text-sm  mb-6">
            <BreadcrumbList className="text-white/70">
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/"
                  className="hover:text-white transition-colors"
                >
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-white/40" />
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/categories"
                  className="hover:text-white transition-colors"
                >
                  Categories
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-white/40" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-white font-medium">
                  {category.name}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30 overflow-hidden">
              <Image
                src={category.image}
                alt={category.name}
                width={64}
                height={64}
                className="w-12 h-12 object-contain"
              />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {category.name}
              </h1>
              <p className="text-white/80 mt-1">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-10">
        <Link
          href={"/categories"}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back to Categories</span>
        </Link>
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">
            {subCategories.length} Subcategories in Music
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {subCategories.map((subcategory) => (
            <SubCategoryCard key={subcategory._id} subcategory={subcategory} />
          ))}
        </div>
      </div>
    </div>
  );
}
