import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "درباره ما | گل‌فروشی آنلاین در شیراز",
  description:
    "داستان گل قشنگ؛ از یک مغازه کوچک گل در شیراز تا بوتیک آنلاین گل و گیاه با ۱۰+ سال تجربه در طراحی دسته‌گل، باکس گل و گل اشتراکی در شیراز.",
  path: "/about",
  keywords: [
    "درباره گل قشنگ",
    "گل فروشی شیراز",
    "گل فروشی آنلاین شیراز",
    "گالری گل شیراز",
  ],
  imageAlt: "درباره گل قشنگ؛ گل‌فروشی آنلاین در شیراز",
});

const VALUES = [
  {
    icon: "🌿",
    title: "تازگی، همیشه",
    desc: "هر صبح از بهترین گلخانه‌ها خرید می‌کنیم؛ هیچ گلی بیش از یک روز در مغازه نمی‌ماند.",
  },
  {
    icon: "🎨",
    title: "طراحی هنری",
    desc: "هر دسته‌گل یک اثر است؛ گل‌چینان ما با سلیقه و ظرافت آن را می‌چینند.",
  },
  {
    icon: "🚚",
    title: "ارسال مطمئن",
    desc: "سفارش شما با بسته‌بندی استاندارد و در زمان مقرر به دست عزیزتان می‌رسد.",
  },
  {
    icon: "💝",
    title: "احساس، اولویت ما",
    desc: "ما می‌دانیم پشت هر سفارش یک رابطه و یک خاطره است.",
  },
];

const TIMELINE = [
  {
    year: "۱۳۹۲",
    title: "شروع کار",
    desc: "یک مغازه کوچک گل در شیراز",
  },
  {
    year: "۱۳۹۶",
    title: "گلخانه اختصاصی",
    desc: "تأمین مستقیم گل از گلخانه‌های خودمان",
  },
  {
    year: "۱۳۹۹",
    title: "فروش آنلاین",
    desc: "تولد سایت گل قشنگ و ارسال در سراسر شیراز",
  },
  {
    year: "۱۴۰۴",
    title: "بوتیک گل قشنگ",
    desc: "طراحی اختصاصی دسته‌گل برای بیش از ۱٬۲۰۰ سفارش در سال",
  },
];

export default function AboutPage() {
  const aboutUrl = absoluteUrl("/about");
  const aboutLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${aboutUrl}#webpage`,
    url: aboutUrl,
    name: "درباره گل قشنگ | گل‌فروشی آنلاین در شیراز",
    description:
      "داستان گل قشنگ؛ از یک مغازه کوچک گل در شیراز تا بوتیک آنلاین گل و گیاه.",
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": `${absoluteUrl("/")}#florist` },
    mainEntity: { "@id": `${absoluteUrl("/")}#florist` },
  };

  return (
    <div className="bg-ivory">
      <JsonLd
        data={[
          aboutLd,
          breadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "درباره ما", url: "/about" },
          ]),
        ]}
      />
      {/* hero */}
      <div className="border-b border-line bg-cream/70">
        <div className="shell grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2">
          <div>
            <Breadcrumbs
              items={[
                { label: "صفحه اصلی", href: "/" },
                { label: "درباره ما" },
              ]}
            />
            <span className="eyebrow mt-6">درباره ما</span>
            <h1 className="mt-3 text-3xl font-black leading-[1.4] text-plum md:text-4xl">
              ما گل می‌فروشیم،
              <br />
              اما <span className="text-wine">احساس</span> هدیه می‌دهیم
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-8 text-muted md:text-base md:leading-9">
              گل قشنگ از سال ۱۳۹۲ با یک ایده ساده شروع شد: گل‌هایی که هدیه
              می‌دهیم باید به اندازه احساسِ پشتشان زیبا باشند. امروز ما یک بوتیک
              آنلاین گل هستیم که هر روز صبح گل‌های تازه را انتخاب می‌کند و با
              دست‌های هنرمندش، لحظه‌های شما را گلباران می‌کند.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="petal-radius relative aspect-[4/5] overflow-hidden shadow-lift">
              <Image
                src="/images/products/roses-pink-01.jpg"
                alt="گل‌آرایی دسته‌گل رز صورتی در گل قشنگ شیراز"
                fill
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -start-6 rounded-2xl border-4 border-ivory bg-plum px-6 py-4 text-center shadow-lift">
              <p className="text-2xl font-black text-gold">۱۰+</p>
              <p className="mt-1 text-[11px] text-rose-soft">
                سال تجربه گل‌آرایی
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* values */}
      <div className="shell py-14 md:py-20">
        <h2 className="text-center text-2xl font-black text-plum md:text-3xl">
          چه چیزی ما را گل قشنگ می‌کند؟
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v) => (
            <div
              key={v.title}
              className="rounded-[1.4rem] rounded-tl-[0.6rem] border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-soft/60 text-2xl">
                {v.icon}
              </span>
              <h3 className="mt-4 text-base font-bold text-plum">{v.title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* timeline */}
      <div className="bg-gradient-to-b from-ivory to-rose-soft/30">
        <div className="shell py-14 md:py-20">
          <h2 className="text-center text-2xl font-black text-plum md:text-3xl">
            مسیر ما
          </h2>
          <div className="relative mx-auto mt-12 max-w-3xl">
            <div
              aria-hidden="true"
              className="absolute inset-y-0 start-4 w-px bg-gradient-to-b from-rose to-transparent md:start-1/2"
            />
            <ol className="space-y-10">
              {TIMELINE.map((t, i) => (
                <li
                  key={t.year}
                  className={`relative flex gap-6 ps-12 md:w-1/2 md:ps-0 ${i % 2 === 0 ? "md:pe-12 md:text-start" : "md:ms-auto md:ps-12"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute start-0 top-1 grid h-9 w-9 place-items-center rounded-full bg-wine text-[10px] font-bold text-ivory ring-4 ring-rose-soft/60 ${
                      i % 2 === 0
                        ? "md:start-auto md:end-[-18px]"
                        : "md:start-[-18px]"
                    }`}
                  >
                    ✦
                  </span>
                  <div className="rounded-2xl border border-line bg-white/90 p-5 shadow-card">
                    <p className="text-lg font-black text-gold-deep">
                      {t.year}
                    </p>
                    <h3 className="mt-1 text-sm font-bold text-plum">
                      {t.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-muted">
                      {t.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="shell py-14 md:py-20">
        <div className="rounded-[2rem] rounded-tl-[0.8rem] bg-plum px-6 py-12 text-center shadow-soft md:py-16">
          <h2 className="text-2xl font-black text-ivory md:text-3xl">
            بیایید با هم یک لحظه زیبا بسازیم
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-rose-soft/80">
            برای انتخاب گل، مشاوره رایگان بگیرید یا همین حالا محصولات را ببینید.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex h-12 items-center rounded-full bg-ivory px-8 text-sm font-bold text-plum transition-all hover:-translate-y-0.5"
            >
              مشاهده محصولات
            </Link>
            <Link
              href={`/contact#consult`}
              className="inline-flex h-12 items-center rounded-full bg-gold px-8 text-sm font-bold text-plum-deep transition-all hover:-translate-y-0.5"
            >
              مشاوره رایگان
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
