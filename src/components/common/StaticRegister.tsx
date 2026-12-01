import Image from "next/image";
import { ShieldCheck, Star, Truck } from "lucide-react";
import womanIcon from "@/assets/woman-icon.png";

const benefits = [
  {
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
    icon: Star,
  },
  {
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas",
    icon: Truck,
  },
  {
    title: "Secure Shopping",
    description: "Your data and payments are completely secure",
    icon: ShieldCheck,
  },
];

export default function StaticRegister() {
  return (
    <section
      aria-labelledby="register-welcome"
      className="flex w-full flex-col gap-6 py-2 lg:pb-1 lg:pt-5"
    >
      <header className="space-y-2">
        <h1
          className="font-heading text-3xl font-bold tracking-tight text-[#344054] sm:text-4xl"
          id="register-welcome"
        >
          Welcome to <span className="text-[#0aad4e]">FreshCart</span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-[#344054] sm:text-base">
          Join thousands of happy customers who enjoy fresh groceries delivered
          right to their doorstep.
        </p>
      </header>

      <ul className="space-y-4">
        {benefits.map(({ title, description, icon: Icon }) => (
          <li className="flex items-start gap-4" key={title}>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#b8f5d0] text-[#0aad4e]">
              <Icon aria-hidden="true" className="size-5 fill-current" />
            </span>
            <div className="pt-0.5">
              <h2 className="text-sm font-semibold text-[#344054]">{title}</h2>
              <p className="mt-0.5 text-sm leading-snug text-[#475467]">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <figure className="rounded-lg border border-slate-100 bg-white p-3 shadow-sm sm:p-4">
        <figcaption className="flex items-center gap-3">
          <Image
            alt="Sarah Johnson"
            className="size-10 rounded-full object-cover"
            height={40}
            src={womanIcon}
            width={40}
          />
          <div className="space-y-0.5">
            <p className="text-sm font-medium text-[#344054]">Sarah Johnson</p>
            <div aria-label="5 out of 5 stars" className="flex text-amber-400">
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  aria-hidden="true"
                  className="size-3.5 fill-current"
                  key={index}
                />
              ))}
            </div>
          </div>
        </figcaption>
        <blockquote className="mt-3 text-sm italic leading-relaxed text-[#475467]">
          “FreshCart has transformed my shopping experience. The quality of the
          products is outstanding, and the delivery is always on time. Highly
          recommend!”
        </blockquote>
      </figure>
    </section>
  );
}
