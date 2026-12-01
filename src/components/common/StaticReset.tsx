import { LockKeyhole, Mail, ShieldCheck } from "lucide-react";

export default function StaticReset() {
  return (
    <section
      aria-labelledby="reset-promo-title"
      className="mx-auto w-full max-w-[38.5rem] overflow-hidden rounded-2xl bg-white"
    >
      <div
        aria-hidden="true"
        className="relative aspect-[1.58/1] overflow-hidden rounded-2xl bg-[#f0fbf4]"
      >
        <span className="absolute left-[12%] top-[12%] size-16 rounded-full bg-[#e5f8eb] sm:size-[4.5rem]" />
        <span className="absolute right-[13%] top-[16%] size-12 rounded-full bg-[#e5f8eb]" />
        <span className="absolute bottom-[13%] right-[8%] size-20 rounded-full bg-[#e8f9ed]" />

        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 sm:gap-4">
          <div className="-rotate-6 rounded-xl bg-white p-3 shadow-[0_5px_14px_rgba(27,107,62,0.12)] sm:p-4">
            <Mail className="size-5 text-[#27a957] sm:size-6" strokeWidth={2.5} />
          </div>
          <div className="rounded-2xl bg-white p-2 shadow-[0_8px_20px_rgba(27,107,62,0.14)] sm:p-2.5">
            <div className="flex size-14 items-center justify-center rounded-xl bg-[#e7f8ed] sm:size-[4.25rem]">
              <LockKeyhole
                className="size-7 fill-[#219653] text-[#219653] sm:size-8"
                strokeWidth={2.5}
              />
            </div>
          </div>
          <div className="rotate-6 rounded-xl bg-white p-3 shadow-[0_5px_14px_rgba(27,107,62,0.12)] sm:p-4">
            <ShieldCheck className="size-5 text-[#27a957] sm:size-6" strokeWidth={2.5} />
          </div>
        </div>

        <div className="absolute left-1/2 top-[72%] flex -translate-x-1/2 gap-1.5">
          <span className="size-1.5 rounded-full bg-[#36bd68]" />
          <span className="size-1.5 rounded-full bg-[#36bd68]" />
          <span className="size-1.5 rounded-full bg-[#36bd68]" />
        </div>
      </div>

      <div className="flex flex-col items-center px-4 pb-5 pt-4 text-center sm:min-h-[162px] sm:px-8 sm:pb-6 sm:pt-5">
        <h2
          id="reset-promo-title"
          className="text-lg font-bold tracking-tight text-[#243142] sm:text-xl"
        >
          Reset Your Password
        </h2>
        <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#5b6470] sm:text-sm">
          Don&apos;t worry, it happens to the best of us. We&apos;ll help you get
          back into your account in no time.
        </p>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-5">
          <li className="flex items-center gap-1.5 text-[10px] font-medium text-[#68736d] sm:text-xs">
            <Mail aria-hidden="true" className="size-3 text-[#219653]" />
            <span>Email Verification</span>
          </li>
          <li className="flex items-center gap-1.5 text-[10px] font-medium text-[#68736d] sm:text-xs">
            <LockKeyhole aria-hidden="true" className="size-3 text-[#219653]" />
            <span>Secure Reset</span>
          </li>
          <li className="flex items-center gap-1.5 text-[10px] font-medium text-[#68736d] sm:text-xs">
            <ShieldCheck aria-hidden="true" className="size-3 text-[#219653]" />
            <span>Encrypted</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
