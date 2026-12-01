"use client";
import { getAllProducts } from "@/services/product.service";
import { productI } from "@/types/product.type";
import ProductCard from "@/components/products/product-card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBoxOpen,
  faFilter,
  faFolderOpen,
  faLayerGroup,
  faTags,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CategoryI, SubCategoryI } from "@/types/category.type";
import { BrandI } from "@/types/brand.type";
import { getSpecificBrand } from "@/services/brands.services";
import {
  getSpecificCategory,
  getSpecificSubCategory,
} from "@/services/categories.services";
import Image from "next/image";
import Link from "next/link";
import { Spinner } from "@/components/ui/spinner";

function ProductsContent() {
  const searchParams = useSearchParams();
  const brandId = searchParams.get("brand");
  const subcategoryId = searchParams.get("subcategory");
  const categoryId = searchParams.get("category");
  const [products, setProducts] = useState<productI[] | []>([]);
  const [subCategory, setSubCategory] = useState<SubCategoryI | null>(null);
  const [brand, setBrand] = useState<BrandI | null>(null);
  const [category, setCategory] = useState<CategoryI | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const getProducts = useCallback(async () => {
    setIsLoading(true);
    setBrand(null);
    setSubCategory(null);
    try {
      const response = await getAllProducts();
      let data: productI[] = response.data;

      if (brandId) {
        data = data.filter((p) => p.brand?._id === brandId);
        const respone = await getSpecificBrand(brandId);
        setBrand(respone.data);
      } else if (subcategoryId) {
        data = data.filter((p) =>
          p.subcategory?.some((sub) => sub._id === subcategoryId),
        );
        const response = await getSpecificSubCategory(subcategoryId);
        setSubCategory(response.data);
      } else if (categoryId) {
        data = data.filter((p) => p.category?._id === categoryId);
        const response = await getSpecificCategory(categoryId);
        setCategory(response.data);
      }

      setProducts(data);
    } catch (error) {
      console.error("Failed to load products:", error);
    } finally {
      setIsLoading(false);
    }
  }, [brandId, subcategoryId, categoryId]);
  useEffect(() => {
    void getProducts();
  }, [getProducts]);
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
              {subCategory ? (
                <>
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
                      {subCategory.name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              ) : category ? (
                <>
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
                </>
              ) : brand ? (
                <>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      href="/brands"
                      className="hover:text-white transition-colors"
                    >
                      Brands
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="text-white/40" />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-white font-medium">
                      {brand.name}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              ) : (
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-white font-medium">
                    All Products
                  </BreadcrumbPage>
                </BreadcrumbItem>
              )}
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
              {subCategory ? (
                <FontAwesomeIcon icon={faFolderOpen} className="text-3xl" />
              ) : category ? (
                <Image
                  src={category.image}
                  fill
                  alt={category.name}
                  className="w-10 h-10 object-contain"
                />
              ) : brand ? (
                <Image
                  src={brand.image}
                  fill
                  alt={brand.name}
                  className="w-10 h-10 object-contain"
                />
              ) : (
                <FontAwesomeIcon icon={faBoxOpen} className="text-3xl" />
              )}
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                {subCategory
                  ? `${subCategory.name}`
                  : category
                    ? `${category.name}`
                    : brand
                      ? `${brand.name}`
                      : `All Products`}
              </h1>
              <p className="text-white/80 mt-1">
                {subCategory
                  ? `Browse ${subCategory.name} products`
                  : category
                    ? `Browse ${category.name} products`
                    : brand
                      ? `Shop ${brand.name} products`
                      : `Explore our complete product collection`}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-10">
        {isLoading ? (
          <>
            <div className="flex flex-col h-screen justify-center items-center gap-4">
              <h2 className="text-6xl font-black">Loading...</h2>
              <Spinner className="size-7" />
            </div>
          </>
        ) : (
          <>
            {" "}
            {subCategory ? (
              <div className="mb-6 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faFilter} />
                  Active Filters:
                </span>
                <Link
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium hover:bg-emerald-200 transition-colors"
                  href="/products"
                >
                  <FontAwesomeIcon icon={faFolderOpen} className="text-xs" />
                  {subCategory?.name}
                  <FontAwesomeIcon icon={faXmark} className="text-xs" />
                </Link>
                <Link
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                  href="/products"
                >
                  Clear all
                </Link>
              </div>
            ) : category ? (
              <div className="mb-6 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faFilter} />
                  Active Filters:
                </span>
                <Link
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium hover:bg-emerald-200 transition-colors"
                  href="/products"
                >
                  <FontAwesomeIcon icon={faLayerGroup} className="text-xs" />
                  {category?.name}
                  <FontAwesomeIcon icon={faXmark} className="text-xs" />
                </Link>
                <Link
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                  href="/products"
                >
                  Clear all
                </Link>
              </div>
            ) : brand ? (
              <div className="mb-6 flex items-center gap-3 flex-wrap">
                <span className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faFilter} />
                  Active Filters:
                </span>
                <Link
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-100 text-violet-700 text-sm font-medium hover:bg-violet-200 transition-colors"
                  href="/products"
                >
                  <FontAwesomeIcon icon={faTags} className="text-xs" />
                  {brand?.name}
                  <FontAwesomeIcon icon={faXmark} className="text-xs" />
                </Link>
                <Link
                  className="text-sm text-gray-500 hover:text-gray-700 underline"
                  href="/products"
                >
                  Clear all
                </Link>
              </div>
            ) : (
              <></>
            )}
            <div className="mb-6 text-sm text-gray-500">
              Showing {products?.length} products
            </div>
            {products.length != 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {products?.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-5">
                  <FontAwesomeIcon
                    icon={faBoxOpen}
                    className="text-3xl text-gray-400"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  No Products Found
                </h3>
                <p className="text-gray-500 mb-6">
                  No products match your current filters.
                </p>
                <Link
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors"
                  href="/products"
                >
                  View All Products
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
          <h2 className="text-6xl font-black">Loading...</h2>
          <Spinner className="size-7" />
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
