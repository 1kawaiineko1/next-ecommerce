import StaticAuth from "@/components/common/staticAuth";
import StaticReset from "@/components/common/StaticReset";
import React from "react";

export default function LayoutReset({ children }: LayoutProps<"/">) {
  return (
    <div className="mx-auto grid w-full max-w-[82rem] grid-cols-1 items-center gap-8 px-4 pb-8 pt-8 xl:grid-cols-2 xl:gap-10 xl:pt-16">
      <div className="hidden xl:block">
        <StaticReset />
      </div>
      <div className="w-full">{children}</div>
    </div>
  );
}
