"use client";

import { useState } from "react";
import { Check, Package, Star, Truck } from "lucide-react";
import type { ProductDetailsI } from "@/types/productDetails.type";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBox,
  faCheck,
  faRotateLeft,
  faShieldHalved,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { faStar } from "@fortawesome/free-regular-svg-icons";

type ProductTab = "details" | "reviews" | "shipping";
function ProductRating({ rating, count }: { rating: number; count: number }) {
  const clampedRating = Math.max(0, Math.min(5, rating));

  return Array.from({ length: 5 }, (_, index) => (
    <FontAwesomeIcon
      icon={
        index < Math.round(clampedRating) ? ["fas", "star"] : ["far", "star"]
      }
      aria-hidden="true"
      className={
        index < Math.round(clampedRating)
          ? " text-amber-400"
          : "text-slate-300 "
      }
      key={index}
    />
  ));
}
export default function ProductInformation({
  product,
}: {
  product: ProductDetailsI;
}) {
  const [activeTab, setActiveTab] = useState<ProductTab>("details");
  const tabs: { id: ProductTab; label: string }[] = [
    { id: "details", label: "Product Details" },
    { id: "reviews", label: `Reviews (${product.ratingsQuantity})` },
    { id: "shipping", label: "Shipping & Returns" },
  ];

  return (
    <section className="py-8  ">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div
          aria-label="Product information"
          className="border-b border-gray-200 flex overflow-x-auto scrollbar-hide"
          role="tablist"
        >
          {tabs.map((tab) => (
            <button
              aria-controls={`product-panel-${tab.id}`}
              aria-selected={activeTab === tab.id}
              className={`flex items-center gap-2 px-6 py-4 font-medium whitespace-nowrap transition-all duration-200  ${
                activeTab === tab.id
                  ? "text-[#16a34a] border-b-2 border-[#16a34a] bg-[#f0fdf4]/50"
                  : "text-gray-600 hover:text-[#16a34a] hover:bg-gray-50"
              } ${
                tab.id === "details"
                  ? "w-[187px]"
                  : tab.id === "reviews"
                    ? "w-[168px]"
                    : "w-[214px]"
              }`}
              id={`product-tab-${tab.id}`}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              type="button"
            >
              {tab.id === "details" ? (
                <FontAwesomeIcon icon={faBox} className="text-sm" />
              ) : tab.id === "reviews" ? (
                <FontAwesomeIcon icon={faStar} className="text-sm" />
              ) : (
                <FontAwesomeIcon icon={faTruck} className="text-sm" />
              )}
              {tab.label}
            </button>
          ))}
        </div>

        <div
          aria-labelledby={`product-tab-${activeTab}`}
          className="p-6"
          id={`product-panel-${activeTab}`}
          role="tabpanel"
          tabIndex={0}
        >
          {activeTab === "details" && (
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="lg:col-span-2">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  About this Product
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </section>

              <section className="rounded-lg bg-slate-50 p-4">
                <h3 className="font-semibold text-[#21313c]">
                  Product Information
                </h3>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex min-h-5 justify-between gap-4">
                    <dt className="text-slate-500">Category</dt>
                    <dd className="text-right font-medium text-[#21313c]">
                      {product.category.name}
                    </dd>
                  </div>
                  {product.subcategory[0] && (
                    <div className="flex min-h-5 justify-between gap-4">
                      <dt className="text-slate-500">Subcategory</dt>
                      <dd className="text-right font-medium text-[#21313c]">
                        {product.subcategory[0].name}
                      </dd>
                    </div>
                  )}
                  <div className="flex min-h-5 justify-between gap-4">
                    <dt className="text-slate-500">Brand</dt>
                    <dd className="text-right font-medium text-[#21313c]">
                      {product.brand.name}
                    </dd>
                  </div>
                  <div className="flex min-h-5 justify-between gap-4">
                    <dt className="text-slate-500">Items Sold</dt>
                    <dd className="text-right font-medium text-[#21313c]">
                      {product.sold.toLocaleString()}+ sold
                    </dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-lg bg-slate-50 p-4">
                <h3 className="font-semibold text-[#21313c]">Key Features</h3>
                <ul className="mt-3 grid gap-2 text-sm text-slate-600">
                  {[
                    "Premium Quality Product",
                    "100% Authentic Guarantee",
                    "Fast & Secure Packaging",
                    "Quality Tested",
                  ].map((feature) => (
                    <li className="flex items-center gap-2" key={feature}>
                      <Check
                        aria-hidden="true"
                        className="size-4 shrink-0 text-[#0aad0a]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {activeTab === "reviews" && (
            <section aria-label="Customer reviews" className="space-y-6">
              <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                <div className="text-center">
                  <div className="text-5xl font-bold text-gray-900 mb-2">
                    {product.ratingsAverage}
                  </div>
                  <div className="text-yellow-400">
                    <ProductRating
                      count={product.ratingsQuantity}
                      rating={product.ratingsAverage}
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Based on {product.ratingsQuantity} reviews
                  </p>
                </div>
                <div className="flex-1 w-full">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-gray-600 w-8">5 star</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                        style={{
                          width: `${(product.reviews.filter((review) => review.rating == 5).length / product.reviews.length) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-10">
                      {(
                        (product.reviews.filter((review) => review.rating == 5)
                          .length /
                          product.reviews.length) *
                        100
                      ).toFixed()}
                      %
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-gray-600 w-8">4 star</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                        style={{
                          width: `${(product.reviews.filter((review) => review.rating == 4).length / product.reviews.length) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-10">
                      {(
                        (product.reviews.filter((review) => review.rating == 4)
                          .length /
                          product.reviews.length) *
                        100
                      ).toFixed()}
                      %
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-gray-600 w-8">3 star</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            (product.reviews.filter(
                              (review) => review.rating == 3,
                            ).length /
                              product.reviews.length) *
                            100
                          }`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-10">
                      {(
                        (product.reviews.filter((review) => review.rating == 3)
                          .length /
                          product.reviews.length) *
                        100
                      ).toFixed()}
                      %
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-gray-600 w-8">2 star</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            (product.reviews.filter(
                              (review) => review.rating == 2,
                            ).length /
                              product.reviews.length) *
                            100
                          }`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-10">
                      {(
                        (product.reviews.filter((review) => review.rating == 2)
                          .length /
                          product.reviews.length) *
                        100
                      ).toFixed()}
                      %
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm text-gray-600 w-8">1 star</span>
                    <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-yellow-400 rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            (product.reviews.filter(
                              (review) => review.rating == 1,
                            ).length /
                              product.reviews.length) *
                            100
                          }`,
                        }}
                      />
                    </div>
                    <span className="text-sm text-gray-500 w-10">
                      {(
                        (product.reviews.filter((review) => review.rating == 1)
                          .length /
                          product.reviews.length) *
                        100
                      ).toFixed()}
                      %
                    </span>
                  </div>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-6">
                {product.reviews.length ? (
                  <div className="divide-y divide-slate-100">
                    {product.reviews.map((review) => (
                      <article
                        className="py-4 first:pt-0 last:pb-0"
                        key={review._id}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-[#21313c]">
                            {review.user.name}
                          </p>
                          <time
                            className="text-xs text-slate-500"
                            dateTime={review.createdAt}
                          >
                            {new Date(review.createdAt).toLocaleDateString()}
                          </time>
                        </div>
                        <div
                          aria-label={`${review.rating} out of 5 stars`}
                          className="mt-1 flex"
                          role="img"
                        >
                          {Array.from({ length: 5 }, (_, index) => (
                            <Star
                              aria-hidden="true"
                              className={`size-4 ${
                                index < review.rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-300"
                              }`}
                              key={index}
                            />
                          ))}
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {review.review}
                        </p>
                      </article>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-600">
                    No written reviews yet. Be the first to share your
                    experience.
                  </p>
                )}
              </div>
            </section>
          )}

          {activeTab === "shipping" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-linear-to-br from-[#f0fdf4] to-[#dcfce7] rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 bg-[#16a34a] text-white rounded-full flex items-center justify-center">
                      <FontAwesomeIcon icon={faTruck} className="text-xl" />
                    </div>
                    <h4 className="font-semibold text-gray-900">
                      Shipping Information
                    </h4>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />

                      <span>Free shipping on orders over $50</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>Standard delivery: 3-5 business days</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>
                        Express delivery available (1-2 business days)
                      </span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>Track your order in real-time</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-linear-to-br from-green-50 to-green-100 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-12 w-12 bg-green-600 text-white rounded-full flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={faRotateLeft}
                        className="text-xl"
                      />
                    </div>
                    <h4 className="font-semibold text-gray-900">
                      Returns &amp; Refunds
                    </h4>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>30-day hassle-free returns</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>Full refund or exchange available</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>Free return shipping on defective items</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm text-gray-700">
                      <FontAwesomeIcon
                        icon={faCheck}
                        className="text-[#16a34a] mt-0.5"
                      />
                      <span>Easy online return process</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 flex items-center gap-4">
                <div className="h-14 w-14 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center shrink-0">
                  <FontAwesomeIcon icon={faShieldHalved} className="text-2xl" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Buyer Protection Guarantee
                  </h4>
                  <p className="text-sm text-gray-600">
                    Get a full refund if your order doesn't arrive or isn't as
                    described. We ensure your shopping experience is safe and
                    secure.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
