"use client";

import Link from "next/link";
import {
  Gift,
  LogOut,
  Mail,
  Phone,
  Truck,
  User,
  UserRound,
  UserRoundPlus,
} from "lucide-react";
import { Button } from "../ui/button";

type TopbarProps = {
  authenticated: boolean;
  onSignOut: () => void;
  userName: string | null | undefined;
};

const itemClass =
  "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[10px] font-medium text-[#7b8794] transition-colors hover:text-[#0aad0a] xl:gap-2 xl:text-sm";
const iconClass = "size-3.5 shrink-0 xl:size-4";

export default function Topbar({
  authenticated,
  onSignOut,
  userName,
}: TopbarProps) {
  return (
    <div className="hidden lg:block text-sm border-b border-gray-100">
      <div className="container mx-auto px-4 flex justify-between items-center h-10">
        <div className="flex items-center gap-6 text-gray-500">
          <span className={itemClass}>
            <Truck
              aria-hidden="true"
              className={`${iconClass} text-[#0aad4e]`}
              fill="currentColor"
            />
            Free Shipping on Orders 500 EGP
          </span>
          <span className={itemClass}>
            <Gift
              aria-hidden="true"
              className={`${iconClass} text-[#0aad4e]`}
              fill="currentColor"
            />
            New Arrivals Daily
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a className={itemClass} href="tel:+18001234567">
            <Phone
              aria-hidden="true"
              className={iconClass}
              fill="currentColor"
            />
            +1 (800) 123-4567
          </a>
          <a className={itemClass} href="mailto:support@freshcart.com">
            <Mail aria-hidden="true" className={iconClass} />
            support@freshcart.com
          </a>
          <span aria-hidden="true" className="h-4 border-l border-[#7b8794]" />
          {authenticated ? (
            <>
              <div className="flex items-center gap-4">
                <Link href={"/profile"} className={itemClass}>
                  <User className={iconClass} aria-hidden="true" />
                  {userName && userName}
                </Link>

                <button className={itemClass} onClick={onSignOut} type="button">
                  <LogOut aria-hidden="true" className={iconClass} />
                  Sign Out
                </button>
              </div>
            </>
          ) : (
            <>
              <Link className={itemClass} href="/login">
                <UserRound
                  aria-hidden="true"
                  className={iconClass}
                  fill="currentColor"
                />
                Sign In
              </Link>
              <Link className={itemClass} href="/register">
                <UserRoundPlus
                  aria-hidden="true"
                  className={iconClass}
                  fill="currentColor"
                />
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
