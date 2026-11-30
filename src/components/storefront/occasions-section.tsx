import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CategoryRow } from "@/lib/types";

/** Shop by occasion — soft editorial band on cream. */
export function OccasionsSection({ occasions }: { occasions: CategoryRow[] }) {
  if (occasions.length === 0) return null;
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-rose-soft/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-20 top-10 h-72 w-72 rounded-full bg-rose/20 blur-3xl"
      />
      <div className="shell relative py-14 md:py-20">
        <SectionHeading
          eyebrow="خرید بر اساس مناسبت"
          title="برای هر لحظه‌ای، یک گل"
          description="تولد، سالگرد، عشق یا تشکر؛ مناسبتت را انتخاب کن تا ما گلش را پیدا کنیم."
          align="center"
          className="mb-8 md:mb-12"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {occasions.slice(0, 6).map((o, i) => (
            <Link
              key={o.id}
              href={`/products?occasion=${o.slug}`}
              className={`group flex flex-col items-center gap-3 rounded-[1.4rem] rounded-tl-[0.6rem] border border-white/70 bg-ivory/80 p-4 text-center shadow-card backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift ${
                i === 0 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="relative block h-20 w-20 overflow-hidden rounded-full ring-2 ring-rose/30 ring-offset-2 ring-offset-ivory transition-transform duration-500 group-hover:scale-105 md:h-24 md:w-24">
                {o.image_path ? (
                  <Image
                    src={o.image_path}
                    alt={o.title}
                    fill
                    sizes="100px"
                    className="object-cover"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center bg-rose-soft text-2xl">
                    🌸
                  </span>
                )}
              </span>
              <span className="text-sm font-bold text-plum">{o.title}</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gold-deep">
                خرید گل
                <svg
                  aria-hidden="true"
                  className="h-3 w-3 rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5"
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
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
