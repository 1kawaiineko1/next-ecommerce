import { getAllCategories } from "@/services/categories.services";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

import type { CategoryI } from "@/types/category.type";

import HomeCategoryCard from "./HomeCategoryCard";

export default async function CategorySection() {
  const response = await getAllCategories();
  const categories: CategoryI[] = response.data;

  return (
    <section
      aria-labelledby="home-categories-heading"
      className="mx-auto w-full container px-4 py-10"
    >
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
        <div
          className="flex items-center gap-3 my-8"
          id="home-categories-heading"
        >
          <span
            aria-hidden="true"
            className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full"
          />
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Shop By <span className="text-emerald-600">Category</span>
          </h2>
        </div>
        <Link
          className="text-[#16a34a] self-end sm:self-auto hover:text-[#15803d] font-medium flex items-center cursor-pointer"
          href="/categories"
        >
          View All Categories
          <ArrowRight aria-hidden="true" className="size-4 ml-2" />
        </Link>
      </div>

      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <li
            key={category._id}
            className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition group cursor-pointer"
          >
            <HomeCategoryCard category={category} />
          </li>
        ))}
      </ul>
    </section>
  );
}
