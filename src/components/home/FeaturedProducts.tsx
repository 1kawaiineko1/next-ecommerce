import { getAllProducts } from "@/services/product.service";
import { productI } from "@/types/product.type";
import React from "react";
import ProductCard from "../products/product-card";

export default async function FeaturedProducts() {
  const response = await getAllProducts();
  const products: productI[] = response.data;
  return (
    <section
      aria-labelledby="home-categories-heading"
      className="mx-auto w-full container py-10"
    >
      <div className="flex items-center gap-3 my-8">
        <div
          aria-hidden="true"
          className="h-8 w-1.5 bg-linear-to-b from-emerald-500 to-emerald-700 rounded-full"
        />
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
          Featured <span className="text-emerald-600">Products</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {" "}
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            priority={index < 4}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}
