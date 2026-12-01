"use client";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  Headphones,
  Search,
  ShoppingCart,
  CircleUserRound,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBoxOpen,
  faCartShopping,
  faGear,
  faHeadset,
  faMagnifyingGlass,
  faRightFromBracket,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faAddressBook,
  faCircleUser,
  faHeart,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { categoryLinks, navLinks } from "./navbar-links";
import { signOut, useSession } from "next-auth/react";
import { Spinner } from "../ui/spinner";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatcher, RootState } from "@/redux/store";
import { Badge } from "../ui/badge";
import { cartAction } from "@/redux/slices/cartSlice";
import Topbar from "./topbar";
import Logo from "@/assets/freshcart-logo.svg";
import { wishlistAction } from "@/redux/slices/wishlistSlice";
function CategoryMenu() {
  const links = categoryLinks.map((link) => (
    <Link
      key={link.href}
      className="block px-4 py-2.5 text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
      href={link.href}
    >
      {link.label}
    </Link>
  ));

  return (
    <div className="group relative">
      <Link
        className="flex items-center gap-1 rounded-md px-1.5 py-2 text-sm font-medium hover:text-[#0aad0a]"
        href="/categories"
      >
        Categories
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
        />
      </Link>
      <div className="invisible absolute top-full left-0 pt-1 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <div className="min-w-[200px] rounded-xl border border-gray-100 bg-white py-2 shadow-xl">
          {links}
        </div>
      </div>
    </div>
  );
}

function SearchForm({
  mobile = false,
  onSubmit,
}: {
  mobile?: boolean;
  onSubmit?: () => void;
}) {
  return (
    <form
      action="/search"
      className={
        mobile
          ? "p-4 border-b border-gray-100"
          : `hidden lg:flex flex-1 max-w-2xl`
      }
      onSubmit={onSubmit}
      role="search"
    >
      <div className="relative w-full">
        <label
          className="sr-only"
          htmlFor={mobile ? "mobile-search" : "search"}
        >
          Search for products, brands and more
        </label>
        <input
          className={
            mobile
              ? "w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/20 focus:border-[#22c55e] text-sm"
              : "w-full px-5 py-3 pr-12 rounded-full border border-gray-200 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#22c55e]/20 focus:border-[#22c55e] transition-all text-sm"
          }
          id={mobile ? "mobile-search" : "search"}
          name="q"
          placeholder={
            mobile
              ? "Search products..."
              : "Search for products, brands and more..."
          }
          type="search"
        />
        <Button
          aria-label="Search"
          className={
            mobile
              ? "absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg bg-[#16a34a] text-white border-0"
              : `absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#16a34a] text-white flex items-center justify-center hover:bg-[#15803d] transition-colors`
          }
          size="icon"
          type="submit"
        >
          {mobile ? (
            <FontAwesomeIcon
              aria-hidden="true"
              icon={faMagnifyingGlass}
              className="text-sm"
            />
          ) : (
            <Search aria-hidden="true" />
          )}
        </Button>
      </div>
    </form>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const session = useSession();
  const userName = session.data?.user?.name;
  function signoutUser() {
    signOut({ redirect: true, callbackUrl: "/login" });
  }
  const { cart } = useSelector((state: RootState) => state.cart);
  const { wishlist } = useSelector((state: RootState) => state.wishlist);

  const dispatcher = useDispatch<AppDispatcher>();
  useEffect(() => {
    if (session.status == "authenticated") {
      dispatcher(cartAction());
      dispatcher(wishlistAction());
    }
  }, [session.status]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  return (
    <>
      <Topbar
        authenticated={session.status === "authenticated"}
        userName={userName}
        onSignOut={signoutUser}
      />
      <header className="sticky top-0 z-50 inset-x-0 bg-white text-[#21313c] shadow-[0px_1px_2px_-1px_#0000001A,0px_1px_3px_0px_#0000001A]">
        <div className="container mx-auto px-4 flex items-center justify-between h-16 lg:h-[72px] gap-4 lg:gap-8">
          <Link aria-label="FreshCart home" className="shrink-0" href="/">
            <Image
              alt="FreshCart"
              className="h-6 lg:h-8 w-auto"
              height={31}
              priority
              src={Logo}
              width={160}
            />
          </Link>

          <div className="hidden min-w-0 flex-1 items-center gap-7 xl:flex">
            <SearchForm />
            <nav
              aria-label="Main navigation"
              className="flex shrink-0 items-center gap-[18px]"
            >
              {navLinks.map((link) =>
                link.label === "Categories" ? (
                  <CategoryMenu key={link.href} />
                ) : (
                  <Link
                    aria-current={link.label === "Home" ? "page" : undefined}
                    className={`rounded-md px-1.5 py-2 text-sm font-medium transition-colors text-[#21313c] hover:text-[#0aad0a]`}
                    href={link.href}
                    key={link.href}
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </nav>
          </div>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#edf8ed]">
              <Headphones
                aria-hidden="true"
                className="size-4 text-[#0aad0a]"
              />
            </span>
            <Link
              className="text-xs leading-tight hover:text-[#0aad0a]"
              href="/support"
            >
              <div className="text-gray-400">Support</div>
              <div className="font-semibold text-gray-700">24/7 Help</div>
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:gap-2">
            <Link
              aria-label="Wishlist"
              className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
              href="/wishlist"
            >
              <Heart
                aria-hidden="true"
                className="size-5 text-gray-500 group-hover:text-[#16a34a] transition-colors"
              />
              {wishlist?.count ? (
                <Badge
                  variant="default"
                  className="absolute top-0.5 right-0.5 size-[18px] rounded-full  bg-red-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white"
                >
                  {wishlist?.count}
                </Badge>
              ) : (
                <></>
              )}
            </Link>
            <Link
              aria-label="Shopping cart"
              className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group"
              href="/cart"
            >
              <ShoppingCart
                className="size-5 text-gray-500 group-hover:text-[#16a34a] transition-colors"
                aria-hidden="true"
              />
              {cart?.numOfCartItems ? (
                <Badge
                  variant="default"
                  className="absolute top-0.5 right-0.5 size-[18px] rounded-full bg-[#16a34a] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white"
                >
                  {cart?.numOfCartItems}
                </Badge>
              ) : (
                <></>
              )}
            </Link>

            <div className="hidden lg:block relative ">
              {session.status == "loading" ? (
                <Spinner />
              ) : session.status == "authenticated" ? (
                <details>
                  <summary className="relative p-2.5 rounded-full hover:bg-gray-100 transition-colors group list-none cursor-pointer">
                    <FontAwesomeIcon
                      icon={faCircleUser}
                      className="text-xl text-gray-500 group-hover:text-[#16a34a] transition-colors"
                    />
                  </summary>
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl transition-all duration-200 origin-top-right opacity-100 scale-100 visible">
                    <div className="p-4 border-b border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#dcfce7] flex items-center justify-center">
                          <FontAwesomeIcon
                            icon={faCircleUser}
                            className="text-xl text-[#16a34a]"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-800 truncate">
                            {userName}
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {session.data.user.email}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="py-2">
                      <Link
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                        href="/profile"
                      >
                        <FontAwesomeIcon
                          icon={faUser}
                          className="text-gray-600"
                        />
                        My Profile
                      </Link>
                      <Link
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                        href="/allorders"
                      >
                        <FontAwesomeIcon
                          icon={faBoxOpen}
                          className="w-4 text-gray-400"
                        />
                        My Orders
                      </Link>
                      <Link
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                        href="/wishlist"
                      >
                        <FontAwesomeIcon
                          icon={faHeart}
                          className="w-4 text-gray-400"
                        />
                        My Wishlist
                      </Link>
                      <Link
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                        href="/profile/my-addresses"
                      >
                        <FontAwesomeIcon
                          icon={faAddressBook}
                          className="w-4 text-gray-400"
                        />
                        Addresses
                      </Link>
                      <Link
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:text-[#16a34a] hover:bg-[#f0fdf4] transition-colors"
                        href="/profile/settings"
                      >
                        <FontAwesomeIcon
                          icon={faGear}
                          className="w-4 text-gray-400"
                        />
                        Settings
                      </Link>
                    </div>
                    <div className="border-t border-gray-100 py-2">
                      <button
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors w-full text-left"
                        onClick={signoutUser}
                      >
                        <FontAwesomeIcon
                          icon={faRightFromBracket}
                          className="w-4"
                        />
                        Sign Out
                      </button>
                    </div>
                  </div>
                </details>
              ) : (
                <>
                  <Link
                    className="hidden lg:flex items-center gap-2 ml-2 px-5 py-2.5 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white text-sm font-semibold transition-colors shadow-sm shadow-[#16a34a]/20"
                    href="/login"
                  >
                    <FontAwesomeIcon icon={faUser} className="text-xs" />
                    Sign in
                  </Link>
                </>
              )}
            </div>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={isMobileMenuOpen}
              aria-label="Open navigation menu"
              className="ml-1 flex size-10 items-center justify-center rounded-full bg-[#16a34a] text-white transition-colors hover:bg-[#15803d] xl:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
              type="button"
            >
              <FontAwesomeIcon aria-hidden="true" icon={faBars} />
            </button>
          </div>
        </div>
        <button
          aria-hidden="true"
          className={`fixed inset-0 z-[60] bg-black/50 transition-opacity duration-300 xl:hidden ${
            isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
          tabIndex={-1}
          type="button"
        />
        <aside
          aria-hidden={!isMobileMenuOpen}
          aria-label="Mobile navigation"
          aria-modal={isMobileMenuOpen}
          className={`fixed top-0 right-0 z-[70] h-full w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl transition-transform duration-300 xl:hidden ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          id="mobile-navigation"
          inert={!isMobileMenuOpen}
          role="dialog"
        >
          <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 p-4">
            <Link
              aria-label="FreshCart home"
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Image
                alt="FreshCart"
                className="h-8 w-auto"
                height={31}
                src={Logo}
                width={160}
              />
            </Link>
            <button
              aria-label="Close navigation menu"
              className="flex size-9 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
              onClick={() => setIsMobileMenuOpen(false)}
              type="button"
            >
              <FontAwesomeIcon
                aria-hidden="true"
                className="text-gray-600"
                icon={faXmark}
              />
            </button>
          </div>
          <SearchForm mobile onSubmit={() => setIsMobileMenuOpen(false)} />
          <nav aria-label="Mobile navigation" className="p-4">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  className="flex items-center gap-3 rounded-xl px-4 py-3 font-medium text-gray-700 transition-colors hover:bg-[#f0fdf4] hover:text-[#16a34a]"
                  href={link.href}
                  key={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
          <div className="mx-4 border-t border-gray-100" />
          <div className="space-y-1 p-4">
            <Link
              className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#f0fdf4]"
              href="/wishlist"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-red-50">
                  <FontAwesomeIcon
                    aria-hidden="true"
                    className="text-red-500"
                    icon={faHeart}
                  />
                </span>
                Wishlist
              </span>
              {wishlist?.count ? (
                <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full border-0">
                  {wishlist.count}
                </span>
              ) : null}
            </Link>
            <Link
              className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#f0fdf4]"
              href="/cart"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#f0fdf4]">
                  <FontAwesomeIcon
                    aria-hidden="true"
                    className="text-[#16a34a]"
                    icon={faCartShopping}
                  />
                </span>
                Cart
              </span>
              {cart?.numOfCartItems ? (
                <span className="bg-[#16a34a] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  {cart.numOfCartItems}
                </span>
              ) : null}
            </Link>
          </div>
          <div className="mx-4 border-t border-gray-100" />
          <div className="p-4">
            {session.status === "unauthenticated" ? (
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Link
                  className="flex items-center justify-center rounded-xl bg-[#16a34a] px-4 py-3 font-semibold text-white transition-colors hover:bg-[#15803d]"
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  className="flex items-center justify-center rounded-xl border-2 border-[#16a34a] px-4 py-3 font-semibold text-[#16a34a] transition-colors hover:bg-[#f0fdf4]"
                  href="/register"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            ) : session.status === "authenticated" ? (
              <div className=" space-y-1">
                <Link
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#f0fdf4] transition-colors"
                  href="/profile"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                    <FontAwesomeIcon icon={faUser} className="text-gray-500" />
                  </div>
                  <span className="font-medium text-gray-700">{userName}</span>
                </Link>
                <button
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 transition-colors w-full text-left"
                  onClick={signoutUser}
                  type="button"
                >
                  <div className="w-9 h-9 rounded-full bg-red-50 flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={faRightFromBracket}
                      className="text-red-500"
                    />
                  </div>

                  <span className="font-medium text-red-600">Sign Out</span>
                </button>
              </div>
            ) : null}
          </div>
          <Link
            className="mx-4 mt-2 flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 p-4 transition-colors hover:bg-[#f0fdf4]"
            href="/support"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-[#dcfce7]">
              <FontAwesomeIcon
                aria-hidden="true"
                className="text-[#16a34a]"
                icon={faHeadset}
              />
            </span>
            <span>
              <span className="block text-sm font-medium text-gray-700">
                Need Help?
              </span>
              <span className="block text-sm text-[#16a34a]">
                Contact Support
              </span>
            </span>
          </Link>
        </aside>
      </header>
    </>
  );
}
