"use client";
import { ReactNode } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ChevronRight, MapPin, Settings, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ProfileLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <div className="min-h-screen bg-gray-50/50">
        <div className="w-full bg-linear-135 from-[#16A34A] via-[#22C55E] to-[#4ADE80] px-4 sm:px-6 lg:px-2">
          <div className="container mx-auto px-4 py-10 sm:py-12">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="text-[#FFFFFFB2]">
                    Home
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />

                <BreadcrumbItem className="min-w-0">
                  <BreadcrumbPage className="max-w-[min(60vw,32rem)] truncate text-white">
                    My Account
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-xl ring-1 ring-white/30">
                <UserRound className="size-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  My Account
                </h1>
                <p className="text-white/80 mt-1">
                  Manage your addresses and account settings
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
          <aside className="w-full lg:w-72 shrink-0">
            <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">My Account</h2>
              </div>
              <ul className="p-2">
                <li>
                  <Link
                    href={"/profile/my-addresses"}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group  ${
                      pathname === "/profile/my-addresses"
                        ? "bg-[#F0FDF4]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                        pathname === "/profile/my-addresses"
                          ? "bg-[#22C55E]"
                          : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                      }`}
                    >
                      <MapPin
                        className={`size-3.5 ${
                          pathname === "/profile/my-addresses"
                            ? "text-white"
                            : "text-[#6A7282]"
                        }`}
                      />
                    </div>
                    <span
                      className={`flex-1 font-medium ${
                        pathname === "/profile/my-addresses"
                          ? "text-[#15803D]"
                          : "text-[#4A5565]"
                      }`}
                    >
                      My Addresses
                    </span>
                    <ChevronRight
                      className={`size-5 ${
                        pathname === "/profile/my-addresses"
                          ? "text-[#22C55E]"
                          : "text-[#99A1AF]"
                      }`}
                    />
                  </Link>
                </li>
                <li>
                  <Link
                    href={"/profile/settings"}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                      pathname === "/profile/settings"
                        ? "bg-[#F0FDF4]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors  ${
                        pathname === "/profile/settings"
                          ? "bg-[#22C55E]"
                          : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                      }`}
                    >
                      <Settings
                        className={`size-4 ${
                          pathname === "/profile/settings"
                            ? "text-white"
                            : "text-[#6A7282]"
                        }`}
                      />
                    </div>
                    <span
                      className={`flex-1 text-sm font-medium ${
                        pathname === "/profile/settings"
                          ? "text-[#15803D]"
                          : "text-[#4A5565]"
                      }`}
                    >
                      Settings
                    </span>
                    <ChevronRight
                      className={`size-4 ${
                        pathname === "/profile/settings"
                          ? "text-[#22C55E]"
                          : "text-[#99A1AF]"
                      }`}
                    />
                  </Link>
                </li>
              </ul>
            </nav>
          </aside>
          {children}
        </div>
      </div>
    </>
  );
}
