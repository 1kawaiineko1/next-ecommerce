"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { addProductToCart } from "@/actions/cart.actions";
import { productI } from "@/types/product.type";
import { Spinner } from "../ui/spinner";
import { Plus } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatcher, RootState } from "@/redux/store";
import { cartAction } from "@/redux/slices/cartSlice";

export default function AddToCartBtn({ product }: { product: productI }) {
  const [isLoading, setIsLoading] = useState(false);
  const dispatcher = useDispatch<AppDispatcher>();

  async function addToCart(productId: string) {
    setIsLoading(true);
    try {
      const response = await addProductToCart(productId);
      dispatcher(cartAction());
      toast.success(response.message);
    } catch (error) {
      console.log(error);

      toast.error("failed to add product to cart");
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <Button
      aria-label={`Add ${product.title} to cart`}
      className="size-10 shrink-0 rounded-full bg-[#0aad0a] text-white hover:bg-[#078807]"
      size="icon"
      onClick={() => addToCart(product._id)}
    >
      {isLoading ? <Spinner /> : <Plus aria-hidden="true" className="size-5" />}
    </Button>
  );
}
