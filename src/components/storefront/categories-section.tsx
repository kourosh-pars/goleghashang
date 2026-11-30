import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CategoryRow } from "@/lib/types";

/** Featured categories — asymmetric editorial grid. */
export function CategoriesSection({
  categories,
}: {
  categories: CategoryRow[];
}) {
  const featured = categories.filter((c) => c.image_path).slice(0, 5);
  if (featured.length < 4) return null;

  const [a, b, c, d, e] = featured;

  return (
    <section className="bg-ivory">
      <div className="shell py-14 md:py-20">
        <SectionHeading
          eyebrow="دسته‌بندی گل‌ها"
          title="برای هر سلیقه‌ای، گلی هست"
          description="از دسته‌گل‌های خاص تا باکس‌های عاشقانه؛ گلچینی از محبوب‌ترین دسته‌بندی‌های گل قشنگ."
          align="center"
          className="mb-8 md:mb-12"
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {/* large card */}
          <CategoryCard
            category={a}
            className="col-span-2 row-span-2 aspect-auto md:aspect-auto"
            tall
            priority
          />

          <CategoryCard category={b} />
          <CategoryCard category={c} />
          {e ? <CategoryCard category={e} /> : null}
          <CategoryCard category={d} />
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  className,
  tall = false,
  priority = false,
}: {
  category: CategoryRow;
  className?: string;
  tall?: boolean;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className={`group relative block overflow-hidden rounded-[1.4rem] rounded-tl-[0.6rem] shadow-card transition-shadow duration-500 hover:shadow-lift ${tall ? "min-h-72 md:min-h-full" : "aspect-[4/5]"} ${className ?? ""}`}
    >
      {category.image_path ? (
        <Image
          src={category.image_path}
          alt={category.title}
          fill
          priority={priority}
          sizes={
            tall
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 50vw, 25vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
        />
      ) : (
        <div className="absolute inset-0 bg-rose-soft/60" />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-plum/80 via-plum/15 to-transparent transition-opacity duration-500 group-hover:from-plum/85"
      />

      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3
          className={`font-extrabold text-ivory ${tall ? "text-2xl md:text-3xl" : "text-sm md:text-base"}`}
        >
          {category.title}
        </h3>
        {category.description ? (
          <p
            className={`mt-1.5 line-clamp-2 text-rose-soft/90 ${tall ? "text-sm leading-6" : "text-[11px] leading-5"}`}
          >
            {category.description}
          </p>
        ) : null}
        <span
          className={`mt-3 inline-flex items-center gap-1.5 text-gold ${tall ? "text-sm" : "text-[11px]"}`}
        >
          مشاهده دسته‌بندی
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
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
        </span>
      </div>
    </Link>
  );
}
