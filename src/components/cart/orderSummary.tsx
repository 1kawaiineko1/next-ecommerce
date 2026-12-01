import React from "react";
import { Card, CardContent } from "../ui/card";
import { Lock, Shield, ShoppingBag, Tag, Truck } from "lucide-react";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { CartDataI } from "@/types/cart.type";
import Link from "next/link";
import Image from "next/image";

export default function OrderSummary({
  cartData,
  isCheckOut,
}: {
  cartData: CartDataI;
  isCheckOut: Boolean;
}) {
  const freeShippingClass =
    "bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 flex items-center gap-3";
  return (
    <div className="col-span-12 lg:col-span-4">
      <Card className="gap-0 overflow-hidden rounded-2xl py-0 shadow-sm">
        <div className="bg-primary p-5 text-primary-foreground">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <ShoppingBag className="size-5" />
            Order Summary
          </h2>
          <p className="mt-1 text-sm">
            {cartData?.numOfCartItems} item in your cart
          </p>
        </div>

        <CardContent className="space-y-4 p-5">
          {isCheckOut ? (
            <div className="space-y-3 max-h-56 overflow-y-auto mb-5 pr-1">
              {cartData.data.products.map((product) => (
                <div key={product._id} className="">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div className="w-14 h-14 rounded-lg bg-white p-1 border border-gray-100 shrink-0">
                      <Image
                        alt={product.product.title}
                        className="w-full h-full object-contain"
                        src={product.product.imageCover}
                        width={200}
                        height={200}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {product.product.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {product.count} × {product.price} EGP
                      </p>
                    </div>
                    <p className="text-sm font-bold text-gray-900 shrink-0">
                      {product.count * product.price}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : cartData?.data.totalCartPrice >= 500 ? (
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Truck className="text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-green-700">Free Shipping!</p>
                <p className="text-sm text-green-600">
                  You qualify for free delivery
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-2 rounded-xl bg-orange-50 p-4">
              <p className="flex items-center gap-2 text-sm">
                <Truck className="size-4 text-orange-500" />
                Add {500 - cartData?.data.totalCartPrice} EGP for free shipping
              </p>
              <div className="h-2 rounded-full bg-orange-100">
                <div
                  className={`h-full  rounded-full ${cartData?.data.totalCartPrice >= 500 ? `w-full` : `w-[${cartData?.data.totalCartPrice / 500}]`} bg-orange-500`}
                />
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>{cartData?.data.totalCartPrice} EGP</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            {cartData?.data.totalCartPrice >= 500 ? (
              <span> FREE</span>
            ) : (
              <span>50 EGP</span>
            )}
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="font-semibold">Total</span>
            <span className="text-2xl font-bold">
              {cartData?.data.totalCartPrice >= 500
                ? `${cartData?.data.totalCartPrice}`
                : `${cartData?.data.totalCartPrice + 50}`}
              <span className="text-sm font-normal text-muted-foreground">
                EGP
              </span>
            </span>
          </div>
          {isCheckOut ? (
            <>
              <Button size="lg" className="h-12 w-full" type="submit">
                <Shield />
                Proceed to Payment
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" className="h-12 w-full border-dashed">
                <Tag />
                Apply Promo Code
              </Button>
              <Button size="lg" className="h-12 w-full">
                <Link href={"/checkout"} className="flex gap-2">
                  <Lock />
                  Secure Checkout
                </Link>
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
