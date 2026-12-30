import Image from "next/image";
import Link from "next/link";
import type { FlowerSubscriptionPlanRow } from "@/lib/types";
import { formatToman, resolveImageUrl } from "@/lib/utils";

export function SubscriptionCta({
  plans,
}: {
  plans: FlowerSubscriptionPlanRow[];
}) {
  const featured = plans[0];
  const image = resolveImageUrl(
    featured?.image_path ?? "/images/products/peony-table-01.jpg",
  );

  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="shell">
        <div className="grid overflow-hidden rounded-[2rem] rounded-tl-[0.8rem] bg-plum text-ivory shadow-lift lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-64 lg:order-2">
            <Image
              src={image}
              alt={featured?.title ?? "گل‌های تازه برای فضای کار"}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/5 to-transparent lg:bg-gradient-to-l"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/30 bg-plum/65 px-4 py-3 backdrop-blur-md lg:inset-x-6 lg:bottom-6">
              <p className="text-xs font-bold text-rose-soft">
                گل تازه، بخشی از روز کاری
              </p>
              <p className="mt-1 text-sm font-black text-white">
                هر هفته یک چیدمان تازه برای فضای شما
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 md:p-10 lg:order-1 lg:p-14">
            <p className="eyebrow text-gold">گل اشتراکی هفتگی</p>
            <h2 className="mt-4 max-w-lg text-3xl font-black leading-[1.5] text-ivory md:text-4xl">
              گل اشتراکی؛
              <span className="text-rose-soft"> هر هفته یک دسته‌گل تازه</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-8 text-rose-soft/80">
              برای دفتر کار، لابی، کافه یا خانه در شیراز؛ یک برنامه‌ی منظم
              گل‌آرایی با پرداخت یک‌جای دوره‌ی چهار هفته‌ای و چهار تحویل هفتگی.
            </p>
            {featured ? (
              <p className="mt-5 text-xs font-medium text-rose-soft/75">
                شروع قیمت از{" "}
                <span className="font-black text-gold">
                  {formatToman(featured.price)}
                </span>{" "}
                برای چهار هفته
              </p>
            ) : null}
            <Link
              href="/subscriptions"
              className="mt-7 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-gold px-7 text-sm font-black text-plum transition-colors hover:bg-ivory"
            >
              دیدن طرح‌های گل اشتراکی
              <span aria-hidden="true">←</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
