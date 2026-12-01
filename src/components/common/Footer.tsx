import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/freshcart-logo.svg";
import {
  Camera,
  CirclePlay,
  CreditCard,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  UsersRound,
} from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { icon, library } from "@fortawesome/fontawesome-svg-core";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import {
  faApple,
  fab,
  faFacebookF,
  faGooglePlay,
  faInstagram,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);
const footerColumns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
      { label: "Electronics", href: "/products" },
      { label: "Men's Fashion", href: "/products" },
      { label: "Women's Fashion", href: "/products" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My Account", href: "/profile" },
      { label: "Order History", href: "/allorders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "mailto:support@freshcart.com" },
      { label: "Help Center", href: "/support" },
      { label: "Shipping Info", href: "/support/shipping" },
      { label: "Returns & Refunds", href: "/support/returns" },
      { label: "Track Order", href: "/allorders" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];

const contactDetails = [
  {
    label: "+1 (800) 123-4567",
    href: "tel:+18001234567",
    icon: Phone,
  },
  {
    label: "support@freshcart.com",
    href: "mailto:support@freshcart.com",
    icon: Mail,
  },
  {
    label: "123 Commerce Street, New York, NY 10001",
    href: "https://maps.google.com/?q=123+Commerce+Street,+New+York,+NY+10001",
    icon: MapPin,
  },
];

const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com", icon: faFacebookF },
  { label: "Twitter", href: "https://www.twitter.com", icon: faTwitter },
  { label: "Instagram", href: "https://www.instagram.com", icon: faInstagram },
  { label: "YouTube", href: "https://www.youtube.com", icon: faYoutube },
];

const paymentMethods = ["Visa", "Mastercard", "PayPal"];

export default function Footer() {
  return (
    <footer className="w-full bg-[#101827] text-[#98a2b3]">
      <div className="mx-auto grid max-w-[1552px] grid-cols-1 gap-x-8 gap-y-10 px-4 py-10 sm:grid-cols-2 sm:px-6 sm:py-12 lg:grid-cols-[2fr_repeat(4,minmax(0,1fr))] lg:gap-x-0 lg:py-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link
            aria-label="FreshCart home"
            className="mb-7 inline-flex rounded-lg bg-white px-3 py-2"
            href="/"
          >
            <Image
              alt="FreshCart"
              height={31}
              src={Logo}
              width={160}
            />
          </Link>

          <p className="max-w-[440px] text-sm leading-[1.6]">
            FreshCart is your one-stop destination for quality products. From
            fashion to electronics, we bring you the best brands at competitive
            prices with a seamless shopping experience.
          </p>

          <ul className="mt-6 space-y-3 text-sm">
            {contactDetails.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  href={href}
                  rel={href.startsWith("https://") ? "noreferrer" : undefined}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                >
                  <Icon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[#22c55e]"
                    strokeWidth={2.5}
                  />
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>

          <ul
            aria-label="Social media"
            className="mt-6 flex items-center gap-3"
          >
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full bg-[#1f2937] text-[#98a2b3] transition-colors hover:bg-[#263446] hover:text-white"
                  href={href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <FontAwesomeIcon icon={Icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {footerColumns.map(({ title, links }) => (
          <nav key={title} aria-label={`${title} links`}>
            <h2 className="text-base font-semibold leading-6 text-white">
              {title}
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    className="transition-colors hover:text-white"
                    href={href}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1552px] flex-col gap-4 px-4 py-5 text-xs sm:px-6 sm:py-6 lg:flex-row lg:items-center lg:justify-between">
          <p>© 2026 FreshCart. All rights reserved.</p>
          <ul
            aria-label="Accepted payment methods"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {paymentMethods.map((method) => (
              <li key={method} className="inline-flex items-center gap-2">
                <CreditCard
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={2}
                />
                <span>{method}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
