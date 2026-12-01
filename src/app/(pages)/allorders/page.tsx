"use client";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { getUserOrders } from "@/actions/orders.actions";
import { Handbag, Package2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { toast } from "sonner";
import { OrderI } from "@/types/order.type";
import OrderCard from "@/components/orders/OrderCard";

export default function AllOrdersPage() {
  const [orders, setOrders] = useState<OrderI[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  async function getOrders() {
    setIsLoading(true);
    try {
      const response: OrderI[] = await getUserOrders();
      setOrders(response);
    } catch (error) {
      toast.error("failed to fetch orders");
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    getOrders();
  }, []);
  return (
    <>
      <main>
        <div className="mx-auto my-6 w-full container px-4 sm:px-6 lg:px-8 gap-8">
          <div className="mb-8">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="max-w-[min(60vw,32rem)]">
                    My Orders
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="w-full flex justify-between items-center">
              <div className="flex gap-4">
                <div className="flex items-center justify-center w-14 h-14 rounded-[16px] bg-linear-135 from-[#22C55E] to-[#16A34A]">
                  <Package2 className="text-white " />
                </div>
                <div>
                  <h2 className="font-bold text-3xl">My Orders</h2>
                  <p className="font-medium text-sm text-[#6A7282]">
                    Track and manage your {orders?.length} orders
                  </p>
                </div>
                <div></div>
              </div>
              <div>
                <Link
                  href={"/products"}
                  className="flex gap-2 text-[#16A34A] text-sm items-center font-medium"
                >
                  <Handbag className="size-3" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {orders?.map((order, index) => (
              <OrderCard
                key={order._id}
                order={order}
                defaultExpanded={index === 0}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
