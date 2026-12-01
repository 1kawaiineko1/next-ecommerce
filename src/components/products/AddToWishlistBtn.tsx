"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { productI } from "@/types/product.type";
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatcher, RootState } from "@/redux/store";
import {
  addProductToWishlist,
  removeProductFromWishlist,
} from "@/actions/wishlist.actions";
import { wishlistAction } from "@/redux/slices/wishlistSlice";
import { toast } from "sonner";
import { Spinner } from "../ui/spinner";

export default function AddToWishlistBtn({ product }: { product: productI }) {
  const [isLoading, setIsLoading] = useState(false);
  const dispatcher = useDispatch<AppDispatcher>();
  const wishlist = useSelector((state: RootState) => state.wishlist.wishlist);
  const isInWishlist =
    wishlist?.data.some((item) => item._id === product._id) ?? false;
  async function addToWishlist(productId: string) {
    setIsLoading(true);
    try {
      const response = await addProductToWishlist(productId);
      dispatcher(wishlistAction());
      toast.success(response.message);
    } catch (error) {
      console.log(error);

      toast.error("failed to add product to wishlist");
    } finally {
      setIsLoading(false);
    }
  }
  async function deleteItem(productId: string) {
    setIsLoading(true);
    try {
      const response = await removeProductFromWishlist(productId);
      toast.success(response.message);
      dispatcher(wishlistAction());
    } catch (error) {
      console.log(error);
      toast.error("failed to remove product from cart");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <>
      {isInWishlist ? (
        <Button
          aria-label={`remove ${product.title} from wishlist`}
          className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition shadow-sm  hover:text-red-600 text-red-500"
          size="icon"
          variant="ghost"
          onClick={() => deleteItem(product._id)}
        >
          {isLoading ? (
            <Spinner />
          ) : (
            <Heart
              aria-hidden="true"
              fill="currentcolor"
              className="size-[18px]"
            />
          )}
        </Button>
      ) : (
        <Button
          aria-label={`Add ${product.title} to wishlist`}
          className="bg-white h-8 w-8 rounded-full flex items-center justify-center transition shadow-sm text-gray-600 hover:text-red-500"
          size="icon"
          variant="ghost"
          onClick={() => addToWishlist(product._id)}
        >
          {isLoading ? (
            <Spinner />
          ) : (
            <Heart aria-hidden="true" className="size-[18px]" />
          )}
        </Button>
      )}
    </>
  );
}
