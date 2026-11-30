import Link from "next/link";
import { ProductCard } from "@/components/storefront/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { productLabels } from "@/lib/queries";
import type { ProductWithMeta } from "@/lib/types";

export function ProductShelf({
  eyebrow,
  title,
  description,
  products,
  bestSellerCounts,
  newProductDays,
  href = "/products",
  hrefLabel = "مشاهده همه",
  tone = "default",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  products: ProductWithMeta[];
  bestSellerCounts: Map<string, number>;
  newProductDays: number;
  href?: string;
  hrefLabel?: string;
  tone?: "default" | "cream";
}) {
  return (
    <section className={tone === "cream" ? "bg-cream/70" : ""}>
      <div className="shell py-14 md:py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
          <Link
            href={href}
            className="group inline-flex items-center gap-2 rounded-full border border-plum/20 px-5 py-2.5 text-sm font-bold text-plum transition-all hover:border-plum hover:bg-plum hover:text-ivory"
          >
            {hrefLabel}
            <svg
              aria-hidden="true"
              className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M6 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              labels={productLabels(p, bestSellerCounts, {
                new_product_days: newProductDays,
              })}
              eager={i < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
