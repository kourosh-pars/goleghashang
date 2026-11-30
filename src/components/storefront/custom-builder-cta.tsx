import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { CUSTOM_DESIGN_PALETTES } from "@/lib/constants";

const STEPS = [
  {
    number: "۱",
    title: "چیدمان را انتخاب کن",
    text: "دسته‌گل سبک یا باکس ماندگار؛ با قیمت پایه مشخص.",
  },
  {
    number: "۲",
    title: "گل‌ها را خودت بچین",
    text: "نوع و تعداد هر شاخه را با یک کلیک کم و زیاد کن.",
  },
  {
    number: "۳",
    title: "طراحی‌ات را بگو",
    text: "سبک، رنگ‌بندی و هر توضیحی که برای طراح مهم است.",
  },
];

const SWATCHES = CUSTOM_DESIGN_PALETTES.flatMap((p) => p.colors).slice(0, 5);

/** Home-page band that introduces the custom flower builder. */
export function CustomBuilderCta() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ivory to-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 bottom-0 h-72 w-72 rounded-full bg-sage/20 blur-3xl"
      />
      <div className="shell relative py-14 md:py-20">
        <div className="grid items-stretch overflow-hidden rounded-[2rem] rounded-tl-[0.8rem] border border-line bg-white shadow-soft lg:grid-cols-[1.05fr_1fr]">
          <div className="order-2 p-7 md:p-10 lg:order-1">
            <SectionHeading
              eyebrow="استودیوی گل‌آرایی"
              title="گل اختصاصی خودت را بساز"
              description="وقتی هیچ دسته‌گلی دقیقاً همانی نیست که در ذهن داری، خودت طراحش باش. گل‌ها، تعداد و حس‌وحال چیدمان را انتخاب کن؛ ما فقط آن را با دقت می‌چینیم."
            />

            <ol className="mt-7 space-y-3.5">
              {STEPS.map((s) => (
                <li key={s.number} className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-soft text-xs font-black text-wine">
                    {s.number}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-plum">
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-6 text-muted">
                      {s.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/custom"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-plum px-7 text-sm font-bold text-ivory shadow-card transition-all hover:-translate-y-0.5 hover:bg-wine"
              >
                شروع طراحی
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-0.5"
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
              <span className="text-[11px] leading-5 text-muted">
                قیمت را قبل از ثبت سفارش می‌بینی — بدون هزینه پنهان.
              </span>
            </div>
          </div>

          <div className="relative order-1 min-h-[15rem] lg:order-2 lg:min-h-full">
            <Image
              src="/images/products/peony-table-01.jpg"
              alt="نمونه دسته‌گل اختصاصی گل قشنگ"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-plum/45 via-plum/5 to-transparent"
            />
            <div className="absolute bottom-4 start-4 end-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/50 bg-ivory/90 px-4 py-3 backdrop-blur">
              <span className="flex items-center gap-1.5">
                {SWATCHES.map((color) => (
                  <span
                    key={color}
                    className="h-4 w-4 rounded-full border border-white shadow-sm"
                    style={{ background: color }}
                  />
                ))}
              </span>
              <span className="text-[11px] font-bold text-plum">
                رنگ‌بندی، سبک و تعداد شاخه — همه با خودت
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
