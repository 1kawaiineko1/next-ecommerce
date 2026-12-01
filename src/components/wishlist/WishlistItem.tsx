"use client";
import { removeProductFromWishlist } from "@/actions/wishlist.actions";
import { wishlistAction } from "@/redux/slices/wishlistSlice";
import { AppDispatcher } from "@/redux/store";
import { productI } from "@/types/product.type";
import { WishListDataI } from "@/types/wishlist.type";
import {
  faCartShopping,
  faCheck,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { cartAction } from "@/redux/slices/cartSlice";
import { addProductToCart } from "@/actions/cart.actions";
export default function WishlistItem({
  product,
  getWishlist,
}: {
  product: productI;
  getWishlist: () => void;
}) {
  const cart = useSelector((state: RootState) => state.cart.cart);
  const isInCart =
    cart?.data.products.some((item) => item.product._id === product._id) ??
    false;
  const discountedPrice = product.priceAfterDiscount;
  const currentPrice =
    typeof discountedPrice === "number" &&
    discountedPrice > 0 &&
    discountedPrice < product.price
      ? discountedPrice
      : product.price;
  const hasDiscount = currentPrice < product.price;
  const dispatcher = useDispatch<AppDispatcher>();
  async function deleteItem(productId: string) {
    try {
      const response = await removeProductFromWishlist(productId);
      toast.success(response.message);
      getWishlist();
      dispatcher(wishlistAction());
    } catch (error) {
      console.log(error);
      toast.error("failed to remove product from cart");
    }
  }
  async function addToCart(productId: string) {
    try {
      const response = await addProductToCart(productId);
      dispatcher(cartAction());
      toast.success(response.message);
    } catch (error) {
      console.log(error);

      toast.error("failed to add product to cart");
    }
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 md:px-6 md:py-5 items-center hover:bg-gray-50/50 transition-colors">
      <div className="md:col-span-6 flex items-center gap-4">
        <Link
          className="w-20 h-20 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0 relative"
          href="/products/6428ead5dc1175abc65ca0ad"
        >
          <Image
            alt={product.title}
            className="w-full h-full object-contain p-2"
            fill
            src={product.imageCover}
          />
        </Link>
        <div className="min-w-0">
          <Link
            className="font-medium text-gray-900 hover:text-[#16a34a] transition-colors line-clamp-2"
            href="/products/6428ead5dc1175abc65ca0ad"
          >
            {product.title}
          </Link>
          <p className="text-sm text-gray-400 mt-1">{product.category.name}</p>
        </div>
      </div>
      <div className="md:col-span-2 flex md:justify-center items-center gap-2">
        <span className="md:hidden text-sm text-gray-500">Price:</span>
        <div className="text-right md:text-center">
          <div className="font-semibold text-gray-900">{currentPrice} EGP</div>
          {hasDiscount && (
            <div className="text-sm text-gray-400 line-through">
              {product.price} EGP
            </div>
          )}
        </div>
      </div>
      <div className="md:col-span-2 flex md:justify-center">
        <span className="md:hidden text-sm text-gray-500 mr-2">Status:</span>
        {isInCart ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#f0fdf4] text-[#15803d]">
            <FontAwesomeIcon icon={faCartShopping} className="text-[10px]" />
            In Cart
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#f0fdf4] text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
            In Stock
          </span>
        )}
      </div>
      <div className="md:col-span-2 flex items-center gap-2 md:justify-center">
        {isInCart ? (
          <Link
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
            href="/cart"
          >
            <FontAwesomeIcon
              icon={faCheck}
              className="text-xs text-green-600"
            />
            <span className="md:hidden lg:inline">View Cart</span>
          </Link>
        ) : (
          <button
            className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all bg-[#16a34a] text-white hover:bg-[#15803d]"
            onClick={() => addToCart(product._id)}
          >
            <FontAwesomeIcon icon={faCartShopping} className="text-xs" />
            <span className="md:hidden lg:inline">Add to Cart</span>
          </button>
        )}
        <button
          className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all disabled:opacity-50"
          title="Remove"
          onClick={() => deleteItem(product._id)}
        >
          <FontAwesomeIcon icon={faTrash} className="text-sm" />
        </button>
      </div>
    </div>
  );
}
