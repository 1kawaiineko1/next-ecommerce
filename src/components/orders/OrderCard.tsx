"use client";

import type { OrderI } from "@/types/order.type";
import {
  faBox,
  faCalendarDays,
  faCheck,
  faChevronDown,
  faChevronUp,
  faClock,
  faCreditCard,
  faLocationDot,
  faMoneyBill,
  faMoneyBillWave,
  faPhone,
  faReceipt,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useState } from "react";

interface OrderCardProps {
  order: OrderI;
  defaultExpanded?: boolean;
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(
    price,
  );
}

function formatOrderDate(date: string) {
  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}

export default function OrderCard({
  order,
  defaultExpanded = false,
}: OrderCardProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const itemCount = order.cartItems.reduce(
    (total, item) => total + item.count,
    0,
  );
  const subtotal = order.cartItems.reduce(
    (total, item) => total + item.price * item.count,
    0,
  );
  const isCardPayment = order.paymentMethodType.toLowerCase() !== "cash";
  const shippingAddress = order.shippingAddress;
  const firstItem = order.cartItems[0];

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition-colors ${
        isExpanded ? "border-green-200" : "border-gray-200"
      }`}
    >
      <div className="flex items-center gap-5 p-4 sm:min-h-[196.5px] sm:p-6">
        <div className="relative size-28 shrink-0 rounded-2xl border border-gray-100 bg-gray-50 p-2.5">
          {firstItem ? (
            <Image
              src={firstItem.product.imageCover}
              alt={firstItem.product.title}
              fill
              sizes="90px"
              className="object-contain p-2"
            />
          ) : (
            <FontAwesomeIcon
              icon={faBox}
              aria-hidden="true"
              className="size-full p-4 text-gray-300"
            />
          )}
          {order.cartItems.length > 1 && (
            <span className="absolute -top-2 -right-2 flex size-7 items-center justify-center rounded-full bg-gray-900 text-[12px] font-bold text-white">
              +{order.cartItems.length - 1}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 gap-[11.5px]">
          <div className="flex justify-between">
            <div className="gap-2">
              {" "}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                    order.isDelivered
                      ? "bg-green-100 text-green-700"
                      : order.isPaid
                        ? "bg-[#DCFCE7] text-[#155DFC]"
                        : "bg-[#FEF3C6] text-[#E17100]"
                  }`}
                >
                  {order.isDelivered ? (
                    <>
                      <FontAwesomeIcon
                        icon={faCheck}
                        aria-hidden="true"
                        className="text-[12px]"
                      />
                      Delivered
                    </>
                  ) : order.isPaid ? (
                    <>
                      <FontAwesomeIcon
                        icon={faTruck}
                        aria-hidden="true"
                        className="text-[12px]"
                      />
                      On the way
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon
                        icon={faClock}
                        aria-hidden="true"
                        className="text-[12px]"
                      />
                      Processing
                    </>
                  )}
                </span>
              </div>
              <h3 className="mt-1 text-lg font-bold text-gray-900 ">
                <span className="mr-2 text-gray-400">#</span>
                {order.id}
              </h3>
            </div>
            <div>
              {" "}
              <span
                title={order.paymentMethodType}
                aria-label={`Payment method: ${order.paymentMethodType}`}
                className={`flex size-10 items-center justify-center rounded-xl ${isCardPayment ? "bg-[#F3E8FF] text-[#9810FA]" : "bg-gray-100 text-gray-600"}`}
              >
                <FontAwesomeIcon
                  icon={isCardPayment ? faCreditCard : faMoneyBill}
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 text-[14px] text-gray-500">
            <span className="inline-flex items-center gap-1.5">
              <FontAwesomeIcon
                icon={faCalendarDays}
                aria-hidden="true"
                className=" text-gray-400"
              />
              {formatOrderDate(order.createdAt)}
            </span>
            <span aria-hidden="true" className="size-1 bg-[#D1D5DC]"></span>
            <span className="inline-flex items-center gap-1.5">
              <FontAwesomeIcon
                icon={faBox}
                aria-hidden="true"
                className=" text-gray-400"
              />
              {itemCount} {itemCount === 1 ? "item" : "items"}
            </span>
            {shippingAddress?.city && (
              <div>
                <span aria-hidden="true" className="size-1 bg-[#D1D5DC]"></span>
                <span className="inline-flex items-center gap-1.5">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    aria-hidden="true"
                    className=" text-gray-400"
                  />
                  {shippingAddress.city}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-[4.5px]">
            <p className="mt-2 text-2xl font-bold leading-tight text-gray-900">
              {formatPrice(order.totalOrderPrice)}
              <span className="ml-1 text-sm font-normal text-gray-400">
                EGP
              </span>
            </p>
            <button
              type="button"
              aria-expanded={isExpanded}
              onClick={() => setIsExpanded((expanded) => !expanded)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl py-2.5 px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 ${
                isExpanded
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {isExpanded ? "Hide" : "Details"}
              <FontAwesomeIcon
                icon={isExpanded ? faChevronUp : faChevronDown}
                aria-hidden="true"
                className="text-xs"
              />
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-100 bg-gray-50/50 px-4 py-4 sm:px-6 sm:py-6">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-800">
            <span className="flex size-6 items-center justify-center rounded-md bg-green-100 text-green-700">
              <FontAwesomeIcon
                icon={faReceipt}
                aria-hidden="true"
                className="text-xs"
              />
            </span>
            Order Items
          </div>

          <ul className="space-y-3">
            {order.cartItems.map((item) => (
              <li
                key={item._id}
                className="flex min-w-0 items-center gap-4 rounded-xl border border-gray-100 bg-white p-4"
              >
                <div className="relative size-16 shrink-0 rounded-xl bg-gray-50 p-2">
                  <Image
                    src={item.product.imageCover}
                    alt={item.product.title}
                    fill
                    sizes="64px"
                    className="object-contain p-2"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 sm:text-base">
                    {item.product.title}
                  </p>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.count} &times; {formatPrice(item.price)} EGP
                  </p>
                </div>
                <p className="shrink-0 text-right text-lg font-bold text-gray-900">
                  {formatPrice(item.price * item.count)}
                  <span className="block text-xs font-normal text-gray-400">
                    EGP
                  </span>
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="min-h-[166px] rounded-xl border border-gray-100 bg-white p-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">
                <span className="flex size-6 items-center justify-center rounded-md bg-green-100 text-blue-600">
                  <FontAwesomeIcon
                    icon={faLocationDot}
                    aria-hidden="true"
                    className="text-xs"
                  />
                </span>
                Delivery Address
              </h3>
              {shippingAddress ? (
                <>
                  <p className="text-[16px] font-medium text-gray-800">
                    {shippingAddress.city}
                  </p>
                  <p className="mt-1 text-sm leading-5 text-gray-600">
                    {shippingAddress.details}
                  </p>
                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <FontAwesomeIcon
                      icon={faPhone}
                      aria-hidden="true"
                      className="text-xs"
                    />
                    {shippingAddress.phone}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-500">
                  Delivery address unavailable.
                </p>
              )}
            </section>

            <section className="min-h-[166px] rounded-xl border border-amber-200 bg-amber-100/70 p-4">
              <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800">
                <span className="flex size-6 items-center justify-center rounded-md bg-amber-500 text-white">
                  <FontAwesomeIcon
                    icon={faClock}
                    aria-hidden="true"
                    className="text-xs"
                  />
                </span>
                Order Summary
              </h3>
              <dl className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center justify-between gap-4">
                  <dt>Subtotal</dt>
                  <dd>{formatPrice(subtotal)} EGP</dd>
                </div>
                {order.taxPrice > 0 && (
                  <div className="flex items-center justify-between gap-4">
                    <dt>Tax</dt>
                    <dd>{formatPrice(order.taxPrice)} EGP</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt>Shipping</dt>
                  <dd>
                    {order.shippingPrice > 0
                      ? `${formatPrice(order.shippingPrice)} EGP`
                      : "Free"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-amber-200 pt-2 font-bold text-gray-900">
                  <dt>Total</dt>
                  <dd className="text-base">
                    {formatPrice(order.totalOrderPrice)} EGP
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      )}
    </article>
  );
}
