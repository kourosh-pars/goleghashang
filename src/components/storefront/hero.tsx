import Image from "next/image";
import Link from "next/link";

const TRUST = [
  { icon: "truck", title: "ارسال سریع", desc: "تحویل در شیراز، همان روز" },
  { icon: "flower", title: "تازگی تضمینی", desc: "گل‌های تازه هر روز صبح" },
  { icon: "heart", title: "چیده‌شده با عشق", desc: "طراحی اختصاصی هر سفارش" },
];

function TrustIcon({ name }: { name: string }) {
  const paths: Record<string, string> = {
    truck:
      "M3 7h11v8H3zM14 10h4l2 3v2h-6M7 17.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm9 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
    flower:
      "M12 4c1.6 3.9 5.9 4.8 8 12-6 1.8-8.1 2.9-8 8-.1-5.1-2.2-6.2-8-8 2.2-7.2 6.4-8.1 8-12z",
    heart:
      "M12 20.3S4.5 15.5 4.5 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7.5 2.9c0 5.6-7.5 10.4-7.5 10.4z",
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path
        d={paths[name] ?? paths.flower}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* soft botanical backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 end-[-6rem] h-96 w-96 rounded-full bg-rose-soft/70 blur-3xl" />
        <div className="absolute bottom-[-8rem] start-[-6rem] h-96 w-96 rounded-full bg-sage/20 blur-3xl" />
        <svg
          className="absolute inset-y-0 end-0 h-full w-auto opacity-[0.07]"
          viewBox="0 0 300 600"
          fill="none"
        >
          <g stroke="#542342" strokeWidth="1.4">
            <path d="M150 600c0-80 30-140 90-180" />
            <path d="M150 600c-10-90-60-150-130-180" />
            <circle cx="150" cy="290" r="16" />
            <circle cx="240" cy="400" r="10" />
            <circle cx="62" cy="404" r="8" />
            <path d="M150 274c-8-22 4-40 26-44M150 274c8-22-4-40-26-44" />
          </g>
        </svg>
      </div>

      <div className="shell relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
        {/* copy */}
        <div className="max-w-xl">
          <span className="eyebrow animate-fade-up">
            <svg
              aria-hidden="true"
              className="h-3 w-3"
              viewBox="0 0 12 12"
              fill="currentColor"
            >
              <path d="M6 0c1 2.4 3.6 4 6 6-2.4 2-4 3.6-6 6-2-2.4-3.6-4-6-6 2.4-2 4-3.6 6-6z" />
            </svg>
            بوتیک آنلاین گل قشنگ در شیراز
          </span>

          <h1 className="animate-fade-up mt-5 text-[2.1rem] font-black leading-[1.35] text-plum [animation-delay:80ms] md:text-5xl md:leading-[1.3] lg:text-[3.4rem]">
            زیبایی را با
            <span className="relative mx-2 inline-block text-wine">
              گل شیراز
              <svg
                aria-hidden="true"
                className="absolute -bottom-2 left-1/2 w-3/4 -translate-x-1/2 text-gold"
                viewBox="0 0 120 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 6C30 2 90 2 118 5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
            به عزیزانت هدیه بده
          </h1>

          <p className="animate-fade-up mt-6 text-sm leading-8 text-muted [animation-delay:160ms] md:text-base md:leading-9">
            هر گل، داستانی از عشق و احساس است. در گل قشنگ، گل‌فروشی آنلاین در
            شیراز، دسته‌گل‌های تازه را برای لحظه‌هایی می‌چینیم که می‌خواهید خاص
            و ماندگار باشند.
          </p>

          <div className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:240ms]">
            <Link
              href="/products"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-plum px-8 text-base font-bold text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-wine hover:shadow-lift"
            >
              مشاهده محصولات
              <svg
                aria-hidden="true"
                className="h-4 w-4 rotate-180"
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
            <Link
              href="/contact#consult"
              className="inline-flex h-13 items-center rounded-full border border-plum/25 bg-transparent px-8 text-base font-bold text-plum transition-all hover:border-plum hover:bg-plum/5"
            >
              مشاوره رایگان
            </Link>
          </div>

          <dl className="animate-fade-up mt-10 grid max-w-md grid-cols-3 gap-4 [animation-delay:320ms]">
            {TRUST.map((t) => (
              <div key={t.title} className="flex flex-col gap-1.5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-gold-deep shadow-card">
                  <TrustIcon name={t.icon} />
                </span>
                <dt className="text-xs font-bold text-plum">{t.title}</dt>
                <dd className="text-[11px] leading-5 text-muted">{t.desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* visual composition */}
        <div className="animate-fade-up relative mx-auto w-full max-w-md [animation-delay:200ms] lg:max-w-none">
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-[2.6rem] rounded-tl-[1rem] border border-gold/25"
              aria-hidden="true"
            />
            <div className="petal-radius relative aspect-[4/5] overflow-hidden shadow-lift">
              <Image
                src="/images/products/hydrangea-01.jpg"
                alt="دسته گل هورتانسیا و کالا از گل قشنگ در شیراز"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 44vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-plum/25 via-transparent to-transparent"
              />
            </div>

            {/* floating card */}
            <div className="animate-float absolute -bottom-8 -start-4 w-40 overflow-hidden rounded-2xl border border-white/60 bg-ivory/90 p-2 shadow-lift backdrop-blur md:-start-10 md:w-48">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/images/products/pastel-vase-01.jpg"
                  alt="دسته گل پاستلی"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
              <p className="px-1 py-2 text-center text-[11px] font-bold text-plum">
                تازه‌های این هفته گلستان
              </p>
            </div>

            {/* floating stat */}
            <div className="absolute -top-5 -end-2 flex items-center gap-2 rounded-full border border-white/60 bg-ivory/90 py-2 pe-4 ps-2 shadow-lift backdrop-blur md:-end-8">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-wine text-sm text-ivory">
                ♥
              </span>
              <span className="text-xs font-bold text-plum">
                بیش از <span className="text-wine">۱۲٬۰۰۰</span> دسته‌گل
                هدیه‌شده
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
