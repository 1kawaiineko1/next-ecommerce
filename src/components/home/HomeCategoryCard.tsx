import Image from "next/image";
import Link from "next/link";

import type { CategoryI } from "@/types/category.type";

interface HomeCategoryCardProps {
  category: CategoryI;
}

export default function HomeCategoryCard({ category }: HomeCategoryCardProps) {
  return (
    <Link className="" href={`/categories/${category.slug}`}>
      <div className="h-20 w-20 overflow-hidden bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-primary-200 transition">
        <Image
          alt={category.name}
          loading="lazy"
          className="w-full h-full object-cover"
          width={300}
          height={300}
          src={category.image}
        />
      </div>

      <h3 className="font-medium text-[#364153]">{category.name}</h3>
    </Link>
  );
}
