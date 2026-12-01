"use client";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import CartItem from "@/components/cart/cartItem";
import OrderSummary from "@/components/cart/orderSummary";
import { clearUserCart, getLoggedUserCart } from "@/actions/cart.actions";
import { useEffect, useState } from "react";
import { CartDataI, CartProductI } from "@/types/cart.type";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { AppDispatcher } from "@/redux/store";
import { cartAction } from "@/redux/slices/cartSlice";

// pointer-events-auto overrides the Button default, which would hide the cursor.

export default function CartPage() {
  const [products, setProducts] = useState<CartProductI[] | []>([]);
  const [isLoading, setIsLoading] = useState(true);
  const dispatcher = useDispatch<AppDispatcher>();
  const [cartData, setCartData] = useState<CartDataI | null>(null);
  async function getCart() {
    setIsLoading(true);
    try {
      const response: CartDataI = await getLoggedUserCart();
      setProducts(response.data.products);
      setCartData(response);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getCart();
  }, []);
  async function clearCart() {
    try {
      const response = await clearUserCart();
      setProducts(response.data.products);
      dispatcher(cartAction());
      setCartData(response);
      toast.success(response.message);
    } catch (error) {
      console.log(error);
      toast.error("failed to clear cart");
    }
  }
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
        <div className="flex h-screen flex-col gap-4 justify-center items-center">
          <Button variant={"link"} className="text-6xl">
            <Link
              href="/products"
              className="flex flex-col gap-4 justify-center items-center"
            >
              Go Shopping <ShoppingCart />
            </Link>
          </Button>
        </div>
      </>
    );
  }
  return (
    <div className="container mx-auto my-6 px-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Shopping Cart</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="my-6">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShoppingCart className="size-6" />
          </span>
          <h1 className="font-heading text-3xl font-bold">Shopping Cart</h1>
        </div>
        <p className="mt-2 text-muted-foreground">
          You have{" "}
          <span className="font-semibold text-primary">
            {cartData?.numOfCartItems} item
          </span>{" "}
          in your cart
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Cart items */}
        <div className="col-span-12 space-y-4 lg:col-span-8">
          {products.map((product) => (
            <CartItem
              product={product}
              key={product._id}
              setProducts={setProducts}
              setCartData={setCartData}
            />
          ))}

          <Separator />

          <div className="flex items-center justify-between">
            <Link
              href="/products"
              className="flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowLeft className="size-4" />
              Continue Shopping
            </Link>
            <Button
              variant="ghost"
              className="text-muted-foreground"
              onClick={clearCart}
            >
              <Trash2 />
              Clear all items
            </Button>
          </div>
        </div>

        {/* Order summary */}
        <OrderSummary cartData={cartData!} isCheckOut={false} />
      </div>
    </div>
  );
}
