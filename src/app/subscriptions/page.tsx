import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { SubscriptionPlans } from "@/components/storefront/subscription-plans";
import { JsonLd } from "@/components/seo/json-ld";
import { safeGet } from "@/components/data-unavailable";
import { getFlowerSubscriptionPlans } from "@/lib/queries";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  serviceSchema,
} from "@/lib/seo";
import { formatToman } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "گل اشتراکی در شیراز | اشتراک گل هفتگی برای دفتر کار و خانه",
  description:
    "گل اشتراکی گل قشنگ در شیراز؛ چهار هفته، هر هفته یک دسته‌گل تازه برای دفتر کار، لابی، کافه یا خانه. طرح‌های اشتراک گل هفتگی را ببینید و سفارش دهید.",
  path: "/subscriptions",
  keywords: [
    "گل اشتراکی",
    "گل اشتراکی شیراز",
    "اشتراک گل هفتگی",
    "اشتراک گل هفتگی دفتر کار",
    "گل اشتراکی دفتر کار",
    "گل ماهانه شیراز",
    "گل هفتگی برای شرکت",
  ],
  imageAlt: "گل اشتراکی هفتگی گل قشنگ در شیراز",
});

const BENEFITS = [
  {
    title: "چهار تحویل در چهار هفته",
    desc: "هر هفته یک دسته‌گل تازه و متفاوت؛ بدون نیاز به سفارش دوباره یا پیگیری.",
  },
  {
    title: "مناسب دفتر کار و کسب‌وکار",
    desc: "میز پذیرش، لابی، اتاق جلسه یا کافه‌تان را همیشه سرزنده و خوش‌آیند نگه می‌دارد.",
  },
  {
    title: "طراحی‌شده برای شیراز",
    desc: "گل‌ها از گلخانه‌های شیراز و فارس انتخاب و تحویل در شیراز هماهنگ می‌شود.",
  },
  {
    title: "پرداخت یک‌جای دوره",
    desc: "یک بار پرداخت برای کل دوره چهار هفته‌ای؛ بدون هزینه‌ی پنهان.",
  },
];

const FAQS = [
  {
    q: "گل اشتراکی چیست؟",
    a: "گل اشتراکی یک طرح اشتراک دوره‌ای است که در آن هر هفته یک دسته‌گل تازه دریافت می‌کنید. طرح‌های گل قشنگ چهار هفته‌ای هستند و شامل چهار تحویل هفتگی می‌شوند؛ مناسب دفتر کار، لابی، کافه یا خانه.",
  },
  {
    q: "گل اشتراکی هفتگی برای دفتر کار در شیراز چطور ثبت می‌شود؟",
    a: "یکی از طرح‌ها را انتخاب کنید و درخواست خود را ثبت کنید. سپس برای هماهنگی زمان شروع، نشانی و پرداخت با شما تماس می‌گیریم. ارسال در شیراز انجام می‌شود.",
  },
  {
    q: "در هر تحویل چه گلی دریافت می‌کنم؟",
    a: "هر هفته یک دسته‌گل تازه و متفاوت بر اساس طرح انتخابی آماده می‌شود. اگر سلیقه یا رنگ‌بندی خاصی دارید، در توضیحات درخواست بنویسید تا در چیدمان‌ها در نظر گرفته شود.",
  },
  {
    q: "امکان شروع اشتراک از هفته‌ی دیگر یا تاریخ مشخص هست؟",
    a: "بله؛ زمان شروع را با شما هماهنگ می‌کنیم تا اشتراک از تاریخی که مدنظرتان است آغاز شود.",
  },
];

export default async function SubscriptionsPage() {
  const { data } = await safeGet(() => getFlowerSubscriptionPlans());
  const plans = data ?? [];
  const minPrice = plans.length > 0 ? Math.min(...plans.map((p) => p.price)) : null;

  const serviceLd = serviceSchema({
    name: "گل اشتراکی هفتگی در شیراز",
    description:
      "اشتراک گل هفتگی چهار هفته‌ای برای دفتر کار، لابی، کافه و خانه در شیراز؛ هر هفته یک دسته‌گل تازه.",
    path: "/subscriptions",
    serviceType: "اشتراک گل هفتگی",
    offers: plans.map((plan) => ({
      name: plan.title,
      priceToman: plan.price,
      url: "/subscriptions",
    })),
  });

  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl("/subscriptions")}#webpage`,
    url: absoluteUrl("/subscriptions"),
    name: "گل اشتراکی در شیراز | اشتراک گل هفتگی برای دفتر کار و خانه",
    description:
      "طرح‌های گل اشتراکی هفتگی چهار هفته‌ای برای دفتر کار، لابی، کافه و خانه در شیراز.",
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": `${absoluteUrl("/")}#florist` },
    mainEntity: { "@id": `${absoluteUrl("/subscriptions")}#service` },
  };

  return (
    <div className="bg-ivory">
      <JsonLd
        data={[
          serviceLd,
          pageLd,
          breadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "گل اشتراکی", url: "/subscriptions" },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-plum text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-20 -top-32 h-96 w-96 rounded-full bg-wine blur-3xl"
        />
        <div className="shell relative py-12 md:py-20">
          <Breadcrumbs
            items={[
              { label: "صفحه اصلی", href: "/" },
              { label: "گل اشتراکی" },
            ]}
          />
          <p className="eyebrow mt-8 text-gold">گل اشتراکی هفتگی در شیراز</p>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h1 className="max-w-3xl text-3xl font-black leading-[1.5] md:text-5xl">
                گل اشتراکی؛ گل تازه، هر هفته
                <span className="block text-rose-soft">برای چهار هفته</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-rose-soft/80 md:text-base">
                یک گوشه‌ی دفتر، میز پذیرش، کافه یا فضای خانه‌تان را با گل‌های
                هفتگی زنده نگه دارید. طرح مناسب محل کارتان را انتخاب کنید؛ طی
                چهار هفته، هر هفته یک دسته‌گل تازه در شیراز دریافت می‌کنید و
                مبلغ کل دوره را یک‌جا می‌پردازید.
              </p>
              {minPrice !== null ? (
                <p className="mt-4 text-xs text-rose-soft/75">
                  قیمت طرح‌ها از{" "}
                  <span className="font-black text-gold">
                    {formatToman(minPrice)}
                  </span>{" "}
                  برای چهار هفته
                </p>
              ) : null}
            </div>
            <div
              className="grid grid-cols-4 gap-2 rounded-2xl border border-white/15 bg-white/5 p-3"
              aria-label="چهار تحویل هفتگی"
            >
              {Array.from({ length: 4 }, (_, week) => (
                <div
                  key={week}
                  className="flex min-w-14 flex-col items-center gap-2 rounded-xl bg-white/5 px-2 py-3"
                >
                  <span className="text-[10px] font-bold text-rose-soft/70">
                    هفته‌ی {["اول", "دوم", "سوم", "چهارم"][week]}
                  </span>
                  <span className="text-sm text-gold" aria-hidden="true">
                    ✿
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-[11px] leading-6 text-rose-soft/65">
            قیمت هر طرح، مبلغ کامل چهار تحویل هفتگی است. پس از ثبت درخواست، برای
            هماهنگی پرداخت و زمان شروع با شما تماس می‌گیریم.
          </p>
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">انتخاب شما</p>
            <h2 className="mt-2 text-2xl font-black text-plum md:text-3xl">
              طرح‌های گل اشتراکی
            </h2>
          </div>
          <p className="text-xs font-medium text-muted">
            هر طرح شامل چهار دسته‌گل و چهار تحویل هفتگی است.
          </p>
        </div>
        <SubscriptionPlans plans={plans} />
      </section>

      <section className="bg-cream/60">
        <div className="shell py-14 md:py-20">
          <div className="max-w-2xl">
            <span className="eyebrow">چرا گل اشتراکی؟</span>
            <h2 className="mt-3 text-2xl font-black leading-[1.5] text-plum md:text-3xl">
              اشتراک گل هفتگی؛ ساده‌ترین راه برای داشتن فضایی سرزنده
            </h2>
            <p className="mt-4 text-sm leading-8 text-muted md:text-base">
              برای تیم‌ها و کسب‌وکارهایی که هر هفته به گل تازه نیاز دارند، سفارش
              دوباره و هماهنگی مکرر وقت‌گیر است. با گل اشتراکی گل قشنگ، یک بار
              طرح را انتخاب می‌کنید و چهار هفته‌ی پیاپی گل تازه در محل حاضر
              است؛ چه دفتر کار باشد، چه کافه، لابی هتل یا خانه.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div
                key={b.title}
                className="rounded-[1.4rem] rounded-tl-[0.6rem] border border-line bg-white p-6 shadow-card"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-rose-soft/60 text-xl text-wine">
                  ✿
                </span>
                <h3 className="mt-4 text-base font-bold text-plum">
                  {b.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-black text-plum md:text-3xl">
            سؤالات پرتکرار درباره گل اشتراکی
          </h2>
          <div className="mt-8 space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-line bg-white shadow-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-bold text-plum">
                  {f.q}
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <p className="px-6 pb-5 text-sm leading-8 text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-sm leading-8 text-muted">
            دنبال گل مناسبتی یا دسته‌گل هدیه هستید؟{" "}
            <Link
              href="/gol-shiraz"
              className="font-bold text-gold-deep hover:underline"
            >
              راهنمای خرید گل در شیراز
            </Link>{" "}
            و{" "}
            <Link
              href="/products"
              className="font-bold text-gold-deep hover:underline"
            >
              همه‌ی گل‌ها و هدایا
            </Link>{" "}
            را ببینید یا برای{" "}
            <Link
              href="/contact#consult"
              className="font-bold text-gold-deep hover:underline"
            >
              مشاوره رایگان
            </Link>{" "}
            تماس بگیرید.
          </p>
        </div>
      </section>
    </div>
  );
}
