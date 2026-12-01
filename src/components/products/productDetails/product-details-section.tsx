"use client";

import { useState } from "react";
import {
  Heart,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
  Undo2,
  Zap,
} from "lucide-react";
import type { ProductDetailsI } from "@/types/productDetails.type";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatcher, RootState } from "@/redux/store";
import {
  addProductToWishlist,
  removeProductFromWishlist,
} from "@/actions/wishlist.actions";
import { wishlistAction } from "@/redux/slices/wishlistSlice";
import { toast } from "sonner";
import { addProductToCart } from "@/actions/cart.actions";
import { cartAction } from "@/redux/slices/cartSlice";
import { Spinner } from "@/components/ui/spinner";

function ProductRating({ rating, count }: { rating: number; count: number }) {
  const clampedRating = Math.max(0, Math.min(5, rating));

  return (
    <div className="flex min-h-6 flex-wrap items-center gap-x-2 gap-y-1">
      <span
        aria-label={`${clampedRating.toFixed(1)} out of 5 stars`}
        className="flex items-center gap-0.5"
        role="img"
      >
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            aria-hidden="true"
            className={`size-4 ${
              index < Math.round(clampedRating)
                ? "fill-amber-400 text-amber-400"
                : "text-slate-300"
            }`}
            key={index}
          />
        ))}
      </span>
      <span className="text-xs text-slate-500">
        {clampedRating.toFixed(1)} ({count} reviews)
      </span>
    </div>
  );
}

function ServiceBenefit({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Truck;
  title: string;
  description: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-[#0aad0a]">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-[#21313c]">
          {title}
        </span>
        <span className="block truncate text-xs text-slate-500">
          {description}
        </span>
      </span>
    </div>
  );
}

export default function ProductDetailsSection({
  product,
}: {
  product: ProductDetailsI;
}) {
  const [quantity, setQuantity] = useState(1);
  const [shareStatus, setShareStatus] = useState("");
  const inStock = product.quantity > 0;
  const totalPrice = product.price * quantity;
  const discountedPrice = product.priceAfterDiscount;
  const currentPrice =
    typeof discountedPrice === "number" &&
    discountedPrice > 0 &&
    discountedPrice < product.price
      ? discountedPrice
      : product.price;
  const hasDiscount = currentPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - currentPrice) / product.price) * 100)
    : 0;
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const dispatcher = useDispatch<AppDispatcher>();
  const wishlist = useSelector((state: RootState) => state.wishlist.wishlist);
  const isInWishlist =
    wishlist?.data.some((item) => item._id === product._id) ?? false;
  async function addToWishlist(productId: string) {
    setIsWishlistLoading(true);
    try {
      const response = await addProductToWishlist(productId);
      dispatcher(wishlistAction());
      toast.success(response.message);
    } catch (error) {
      console.log(error);

      toast.error("failed to add product to wishlist");
    } finally {
      setIsWishlistLoading(false);
    }
  }
  async function addToCart(productId: string) {
    setIsCartLoading(true);
    try {
      let response;
      for (let i = 0; i < quantity; i++) {
        response = await addProductToCart(productId);
      }
      dispatcher(cartAction());
      toast.success(response.message);
    } catch (error) {
      console.log(error);

      toast.error("failed to add product to cart");
    } finally {
      setIsCartLoading(false);
    }
  }
  async function deleteItem(productId: string) {
    setIsWishlistLoading(true);
    try {
      const response = await removeProductFromWishlist(productId);
      toast.success(response.message);
      dispatcher(wishlistAction());
    } catch (error) {
      console.log(error);
      toast.error("failed to remove product from cart");
    } finally {
      setIsWishlistLoading(false);
    }
  }
  async function shareProduct() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.title,
          url: window.location.href,
        });
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("Product link copied.");
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      setShareStatus("Unable to share this product.");
    }
  }

  return (
    <section
      aria-label="Product details"
      className="bg-white rounded-xl shadow-sm p-6"
    >
      <div className="flex flex-wrap gap-2 mb-4">
        <Link
          href={`/categories/${product.category._id}`}
          className="bg-[#f0fdf4] text-[#15803d] text-xs px-3 py-1.5 rounded-full hover:bg-[#dcfce7] transition"
        >
          {product.category.name}
        </Link>
        <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1.5 rounded-full">
          {product.brand.name}
        </span>
      </div>

      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-3">
        {product.title}
      </h1>
      <div className="mt-3 mb-4">
        <ProductRating
          count={product.ratingsQuantity}
          rating={product.ratingsAverage}
        />
      </div>

      <div className="flex items-center flex-wrap gap-3 mb-6">
        <span className="text-3xl font-bold text-gray-900">
          {currentPrice} EGP
        </span>
        {hasDiscount && (
          <>
            <span className="text-lg text-gray-400 line-through">
              {product.price} EGP
            </span>
            <span className="bg-red-500 text-white text-sm px-3 py-1 rounded-full font-medium">
              Save {discountPercent}%
            </span>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 mb-6">
        <span
          className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full  ${
            inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              inStock ? "bg-green-500" : "bg-red-500"
            }`}
          />
          {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="border-t border-gray-100 pt-5 mb-6">
        {" "}
        <p className="text-gray-600 leading-relaxed">{product.description}</p>
      </div>

      <div className="mb-6">
        <span className="block text-sm font-medium leading-5 text-slate-600">
          Quantity
        </span>
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <div
            aria-label="Product quantity"
            className="inline-flex h-[52px] items-center rounded-md border border-slate-200"
            role="group"
          >
            <button
              aria-label="Decrease quantity"
              className="inline-flex size-[52px] items-center justify-center text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={quantity <= 1 || !inStock}
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              type="button"
            >
              <Minus aria-hidden="true" className="size-3" />
            </button>
            <span
              aria-live="polite"
              className="min-w-[68px] text-center text-sm text-[#21313c]"
            >
              {quantity}
            </span>
            <button
              aria-label="Increase quantity"
              className="inline-flex size-[52px] items-center justify-center text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={!inStock || quantity >= product.quantity}
              onClick={() =>
                setQuantity((value) => Math.min(product.quantity, value + 1))
              }
              type="button"
            >
              <Plus aria-hidden="true" className="size-3" />
            </button>
          </div>
          <span className="text-sm text-slate-500">
            {product.quantity.toLocaleString()} available
          </span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total Price:</span>
          <span className="text-2xl font-bold text-[#16a34a]">
            {totalPrice.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{" "}
            EGP
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <button
          className="flex-1 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-[#15803d] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#16a34a]/25 bg-[#16a34a]"
          disabled={!inStock || isCartLoading}
          type="button"
          onClick={() => addToCart(product._id)}
        >
          {isCartLoading ? (
            <Spinner />
          ) : (
            <ShoppingCart aria-hidden="true" className="size-4" />
          )}
          Add to Cart
        </button>
        <button
          className="flex-1 bg-gray-900 text-white py-3.5 px-6 rounded-xl font-medium hover:bg-gray-800 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          disabled={!inStock}
          type="button"
        >
          <Zap aria-hidden="true" className="size-4" />
          Buy Now
        </button>
      </div>

      <div className="flex gap-3 mb-6">
        <button
          className={`flex-1 border-2 py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2 ${isInWishlist ? "border-red-200 text-red-600 bg-red-50" : "border-gray-200 text-gray-700 hover:border-[#86efac] hover:text-[#16a34a]"}`}
          disabled={isWishlistLoading}
          type="button"
          onClick={
            isInWishlist
              ? () => deleteItem(product._id)
              : () => addToWishlist(product._id)
          }
        >
          {isWishlistLoading ? (
            <Spinner />
          ) : (
            <Heart
              aria-hidden="true"
              className="size-3.5"
              fill={isInWishlist ? "currentcolor" : "none"}
            />
          )}
          {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
        </button>
        <button
          aria-label="Share product"
          className="border-2 border-gray-200 text-gray-700 py-3 px-4 rounded-xl hover:border-[#86efac] hover:text-[#16a34a] transition"
          onClick={shareProduct}
          type="button"
        >
          <Share2 aria-hidden="true" className="size-4" />
        </button>
      </div>
      {shareStatus && (
        <p aria-live="polite" className="mt-1 text-xs text-slate-500">
          {shareStatus}
        </p>
      )}

      <div className="mt-[49px] grid gap-4 lg:grid-cols-3">
        <ServiceBenefit
          description="Orders over $50"
          icon={Truck}
          title="Free Delivery"
        />
        <ServiceBenefit
          description="Money back"
          icon={Undo2}
          title="30 Days Return"
        />
        <ServiceBenefit
          description="100% Protected"
          icon={ShieldCheck}
          title="Secure Payment"
        />
      </div>
    </section>
  );
}
