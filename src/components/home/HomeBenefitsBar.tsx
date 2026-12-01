import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  {
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    icon: Truck,
    iconClassName: "bg-blue-50 text-[#3b82f6]",
  },
  {
    title: "Secure Payment",
    description: "100% secure transactions",
    icon: ShieldCheck,
    iconClassName: "bg-[#ecfdf5] text-[#10b981]",
  },
  {
    title: "Easy Returns",
    description: "14-day return policy",
    icon: RotateCcw,
    iconClassName: "bg-[#fff7ed] text-[#f97316]",
  },
  {
    title: "24/7 Support",
    description: "Dedicated support team",
    icon: Headset,
    iconClassName: "bg-[#faf5ff] text-[#a855f7]",
  },
];

export default function HomeBenefitsBar() {
  return (
    <section
      aria-label="Shopping benefits"
      className="w-full bg-[#f8fafc] px-4 py-6 sm:px-6 lg:py-8"
    >
      <ul className="mx-auto grid max-w-[1472px] grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-4">
        {benefits.map(({ title, description, icon: Icon, iconClassName }) => (
          <li
            key={title}
            className="flex h-[82px] min-w-0 items-center gap-3 rounded-xl border border-[#e5e7eb] bg-white px-4 shadow-sm"
          >
            <span
              className={`flex size-11 shrink-0 items-center justify-center rounded-full ${iconClassName}`}
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={2.25} />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold leading-4 text-[#172033]">
                {title}
              </span>
              <span className="block text-[11px] leading-[14px] text-[#718096]">
                {description}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
