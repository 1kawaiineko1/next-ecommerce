import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  {
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    icon: Truck,
  },
  {
    title: "Easy Returns",
    description: "14-day return policy",
    icon: RotateCcw,
  },
  {
    title: "Secure Payment",
    description: "100% secure checkout",
    icon: ShieldCheck,
  },
  {
    title: "24/7 Support",
    description: "Contact us anytime",
    icon: Headset,
  },
];

export default function BenefitsBar() {
  return (
    <section
      aria-label="Shopping benefits"
      className="w-full bg-[#f0fff5] px-4 py-5 sm:px-6 sm:py-6 lg:min-h-[98px] lg:py-[25px]"
    >
      <ul className="mx-auto grid max-w-[1536px] grid-cols-1 gap-x-3 gap-y-4 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
        {benefits.map(({ title, description, icon: Icon }) => (
          <li
            key={title}
            className="flex min-w-0 items-center gap-2.5 sm:gap-3 lg:pl-4"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#dcfce7] text-[#059c55] sm:size-12">
              <Icon aria-hidden="true" className="size-5" strokeWidth={2.25} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold leading-5 text-[#172033]">
                {title}
              </span>
              <span className="block text-xs leading-4 text-[#718096]">
                {description}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
