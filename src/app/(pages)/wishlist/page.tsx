"use client";
import { getLoggedUserWishlist } from "@/actions/wishlist.actions";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Spinner } from "@/components/ui/spinner";
import WishlistItem from "@/components/wishlist/WishlistItem";
import { AppDispatcher } from "@/redux/store";
import { productI } from "@/types/product.type";
import { WishListDataI } from "@/types/wishlist.type";
import {
  faArrowRight,
  faCartShopping,
  faCheck,
  faHeart,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

export default function WishlistPage() {
  const [products, setProducts] = useState<productI[] | []>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatcher = useDispatch<AppDispatcher>();
  const [wishlistData, setWishlistData] = useState<WishListDataI | null>(null);
  async function getWishlist() {
    setIsLoading(true);
    try {
      const response: WishListDataI = await getLoggedUserWishlist();
      setProducts(response.data);
      setWishlistData(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getWishlist();
  }, []);
  if (isLoading) {
    return (
      <>
        <div className="flex flex-col h-screen justify-center items-center gap-4">
          <h2 className="text-6xl font-black">Loading...</h2>
          <Spinner className="size-7" />
        </div>
      </>
    );
  }
  if (products.length == 0) {
    return (
      <>
        <div className="min-h-screen bg-gray-50/50">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-sm mx-auto text-center">
              <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
                <FontAwesomeIcon
                  icon={faHeart}
                  className="text-3xl text-gray-400"
                />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Your wishlist is empty
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                Browse products and save your favorites here.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#16a34a] text-white font-semibold hover:bg-[#15803d] transition-colors"
                  href="/products"
                >
                  Browse Products
                  <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 py-8">
          <Breadcrumb className="flex items-center gap-2 text-sm  mb-6">
            <BreadcrumbList className=" text-gray-500">
              <BreadcrumbItem>
                <BreadcrumbLink
                  href="/"
                  className="hover:text-[#16a34a] transition-colors"
                >
                  Home
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-gray-900 font-medium">
                  Wishlist
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faHeart}
                className="text-xl text-red-500"
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-gray-500 text-sm">
                {wishlistData?.count} item saved
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-10">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-100 text-sm font-medium text-gray-500">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Status</div>
            <div className="col-span-2 text-center">Actions</div>
          </div>
          <div className="divide-y divide-gray-100">
            {products.map((product) => (
              <WishlistItem
                key={product._id}
                product={product}

                getWishlist={getWishlist}
              />
            ))}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <Link
            className="text-gray-500 hover:text-[#16a34a] text-sm font-medium transition-colors"
            href="/products"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
