import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { ProductShelf } from "@/components/storefront/product-shelf";
import { JsonLd } from "@/components/seo/json-ld";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import {
  fetchAllProducts,
  getBestSellerCounts,
  getCategories,
  getFlowerSubscriptionPlans,
  getStoreSettings,
} from "@/lib/queries";
import {
  SITE_URL,
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  serviceSchema,
} from "@/lib/seo";
import { SHIRAZ_AREAS } from "@/lib/constants";
import { formatToman } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "گل شیراز | خرید و ارسال گل تازه در شیراز",
  description:
    "گل شیراز با گل قشنگ؛ خرید آنلاین دسته‌گل، باکس گل، ارکیده و گیاه آپارتمانی در شیراز با گل تازه روز، قیمت شفاف و ارسال سریع در قصردشت، معالی‌آباد، ستارخان و سایر نقاط شیراز.",
  path: "/gol-shiraz",
  keywords: [
    "گل شیراز",
    "شیراز گل",
    "خرید گل در شیراز",
    "گل فروشی شیراز",
    "ارسال گل در شیراز",
    "قیمت گل در شیراز",
    "گل فروشی آنلاین شیراز",
    "دسته گل شیراز",
    "باکس گل شیراز",
    "گل اشتراکی شیراز",
  ],
  imageAlt: "گل شیراز — خرید و ارسال گل تازه در شیراز",
});

const REASONS = [
  {
    title: "ارسال همان‌روز در شیراز",
    desc: "سفارش‌هایی که تا ساعت ۱۶ ثبت شوند، در بیشتر نقاط شیراز همان روز به دست گیرنده می‌رسند.",
  },
  {
    title: "گل تازه‌ی روز",
    desc: "گل‌ها هر روز صبح از گلخانه‌های فارس انتخاب و پس از ثبت سفارش، تازه چیده می‌شوند.",
  },
  {
    title: "طراحی اختصاصی",
    desc: "هر دسته‌گل با سلیقه چیده می‌شود؛ می‌توانید سایز، کادوپیچ و کارت پیام را خودتان انتخاب کنید.",
  },
  {
    title: "قیمت شفاف",
    desc: "قیمت هر محصول و گزینه‌هایش پیش از پرداخت مشخص است؛ بدون هزینه‌ی پنهان.",
  },
];

const STEPS = [
  {
    n: "۱",
    title: "انتخاب گل",
    desc: "از میان دسته‌گل‌ها، باکس‌های گل یا استودیوی گل اختصاصی، گل دلخواهتان را انتخاب کنید.",
  },
  {
    n: "۲",
    title: "ثبت سفارش",
    desc: "نام گیرنده، نشانی و زمان تحویل در شیراز را وارد کنید و پیام روی کارت را بنویسید.",
  },
  {
    n: "۳",
    title: "آماده‌سازی تازه",
    desc: "گل‌چینان ما سفارش شما را همان روز با گل‌های تازه می‌چینند و بسته‌بندی می‌کنند.",
  },
  {
    n: "۴",
    title: "تحویل در شیراز",
    desc: "پیک گل را در بازه‌ی زمانی انتخابی شما به نشانی گیرنده در شیراز تحویل می‌دهد.",
  },
];

const FAQS = [
  {
    q: "ارسال گل در شیراز چقدر طول می‌کشد؟",
    a: "سفارش‌هایی که تا ساعت ۱۶ ثبت شوند، معمولاً همان روز و بقیه سفارش‌ها روز بعد در شیراز تحویل داده می‌شوند. می‌توانید در مرحله‌ی سفارش، تاریخ و بازه‌ی زمانی دلخواه را انتخاب کنید.",
  },
  {
    q: "محدوده ارسال گل در شیراز کجاست؟",
    a: "ارسال در بیشتر نقاط شیراز انجام می‌شود؛ از قصردشت، عفیف‌آباد و معالی‌آباد تا ستارخان، بلوار زند، فرهنگ‌شهر، کوزه‌گری و شهرک گلستان. اگر محله‌ی شما در فهرست نیست، تماس بگیرید تا امکان ارسال را بررسی کنیم.",
  },
  {
    q: "قیمت گل در شیراز چگونه محاسبه می‌شود؟",
    a: "قیمت هر دسته‌گل یا باکس به نوع و تعداد گل، سایز، کادوپیچ و گزینه‌های اضافه بستگی دارد. قیمت همه‌ی محصولات پیش از پرداخت به‌صورت شفاف نمایش داده می‌شود و در استودیوی گل اختصاصی هم قیمت را لحظه‌ای می‌بینید.",
  },
  {
    q: "گل اشتراکی برای دفتر کار در شیراز دارید؟",
    a: "بله. طرح‌های گل اشتراکی گل قشنگ شامل چهار تحویل هفتگی در چهار هفته است؛ مناسب دفتر کار، لابی، کافه و سالن کسب‌وکار. برای دیدن طرح‌ها و قیمت‌ها صفحه‌ی گل اشتراکی را ببینید.",
  },
  {
    q: "اگر از تازگی یا کیفیت گل راضی نبودم چه؟",
    a: "تازگی گل تضمین ماست. اگر از کیفیت سفارش راضی نبودید، حداکثر تا ۲۴ ساعت پس از تحویل با ما تماس بگیرید تا گل جدید برایتان ارسال کنیم.",
  },
];

export default async function GolShirazPage() {
  const [productsRes, bestRes, catsRes, settingsRes, subsRes] =
    await Promise.all([
      safeGet(() => fetchAllProducts()),
      safeGet(() => getBestSellerCounts()),
      safeGet(() => getCategories()),
      safeGet(() => getStoreSettings()),
      safeGet(() => getFlowerSubscriptionPlans()),
    ]);

  if (productsRes.error) {
    return <DataUnavailable message={productsRes.error} />;
  }

  const products = productsRes.data ?? [];
  const bestCounts = bestRes.data ?? new Map<string, number>();
  const categories = catsRes.data ?? [];
  const settings = settingsRes.data ?? {
    new_product_days: 14,
    free_delivery_threshold: 3_000_000,
    delivery_fee: 120_000,
    announcement: "",
  };
  const plans = subsRes.data ?? [];

  const showcase = [...products]
    .sort((a, b) => {
      const featured = Number(b.is_featured) - Number(a.is_featured);
      if (featured !== 0) return featured;
      return (bestCounts.get(b.id) ?? 0) - (bestCounts.get(a.id) ?? 0);
    })
    .slice(0, 8);

  const keyCategories = categories
    .filter((c) => c.group === "flowers")
    .slice(0, 8);
  const occasions = categories
    .filter((c) => c.group === "occasions")
    .slice(0, 8);

  const pageUrl = absoluteUrl("/gol-shiraz");
  const pageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: "گل شیراز؛ خرید و ارسال گل تازه در شیراز",
    description:
      "راهنمای خرید گل در شیراز؛ دسته‌گل، باکس گل، ارکیده و گیاه آپارتمانی با ارسال سریع از گل قشنگ.",
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#florist` },
    publisher: { "@id": `${SITE_URL}/#florist` },
  };

  return (
    <div className="bg-ivory">
      <JsonLd
        data={[
          pageLd,
          serviceSchema({
            name: "خرید و ارسال گل در شیراز",
            description:
              "خرید آنلاین دسته‌گل، باکس گل، گل ارکیده و گیاه آپارتمانی با ارسال سریع در شیراز.",
            path: "/gol-shiraz",
            serviceType: "گل‌فروشی آنلاین و ارسال گل در شیراز",
          }),
          breadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "گل شیراز", url: "/gol-shiraz" },
          ]),
        ]}
      />

      <section className="relative overflow-hidden bg-plum text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-24 -top-28 h-96 w-96 rounded-full bg-wine blur-3xl"
        />
        <div className="shell relative py-10 md:py-16">
          <Breadcrumbs
            items={[
              { label: "صفحه اصلی", href: "/" },
              { label: "گل شیراز" },
            ]}
          />
          <div className="mt-7 grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <span className="eyebrow text-gold">گل شیراز</span>
              <h1 className="mt-4 max-w-3xl text-3xl font-black leading-[1.45] md:text-5xl">
                گل شیراز؛ خرید و ارسال
                <span className="text-rose-soft"> گل تازه در شیراز</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-rose-soft/85 md:text-base md:leading-9">
                دنبال یک گل‌فروشی آنلاین در شیراز هستید که گل تازه را سریع و
                با سلیقه به دست عزیزانتان برساند؟ گل قشنگ دسته‌گل، باکس گل،
                ارکیده و گیاه آپارتمانی را با گل‌های تازه‌ی روز آماده می‌کند و
                در بیشتر نقاط شیراز همان روز تحویل می‌دهد.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#flowers"
                  className="inline-flex h-12 items-center rounded-full bg-gold px-7 text-sm font-black text-plum transition-colors hover:bg-ivory"
                >
                  دیدن گل‌های شیراز
                </a>
                <Link
                  href="/contact#consult"
                  className="inline-flex h-12 items-center rounded-full border border-white/25 px-7 text-sm font-bold text-ivory transition-colors hover:bg-white/10"
                >
                  مشاوره رایگان
                </Link>
              </div>
            </div>
            <ul className="grid gap-3 rounded-3xl border border-white/15 bg-white/5 p-5 text-sm">
              {[
                "ارسال همان‌روز برای سفارش‌های ثبت‌شده تا ساعت ۱۶",
                "گل تازه از گلخانه‌های شیراز و فارس",
                "ضمانت تازگی و امکان کارت پیام اختصاصی",
                "پرداخت آنلاین امن و قیمت شفاف",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 text-gold" aria-hidden="true">
                    ✿
                  </span>
                  <span className="leading-7 text-rose-soft/90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* reasons */}
      <section className="shell py-14 md:py-20">
        <div className="max-w-2xl">
          <span className="eyebrow">چرا گل قشنگ؟</span>
          <h2 className="mt-3 text-2xl font-black leading-[1.5] text-plum md:text-3xl">
            چرا برای خرید گل در شیراز، گل قشنگ را انتخاب کنیم؟
          </h2>
          <p className="mt-4 text-sm leading-8 text-muted md:text-base">
            ما یک گل‌فروشی آنلاین محلی در شیراز هستیم؛ گل‌ها را خودمان انتخاب
            می‌کنیم، دسته‌گل‌ها را خودمان می‌چینیم و تحویل را در شیراز مدیریت
            می‌کنیم. همین باعث می‌شود تازگی و زمان‌بندی سفارش شما قابل‌اعتماد
            باشد.
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((r) => (
            <div
              key={r.title}
              className="rounded-[1.4rem] rounded-tl-[0.6rem] border border-line bg-white p-6 shadow-card"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-rose-soft/60 text-xl text-wine">
                ✿
              </span>
              <h3 className="mt-4 text-base font-bold text-plum">{r.title}</h3>
              <p className="mt-2 text-xs leading-6 text-muted">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* products */}
      <div id="flowers" className="scroll-mt-24">
        {showcase.length > 0 ? (
          <ProductShelf
            eyebrow="پرفروش‌های شیراز"
            title="گل‌های محبوب برای هدیه در شیراز"
            description="منتخبی از دسته‌گل‌ها و باکس‌های گل که بیشترین سفارش را در شیراز دارند."
            products={showcase}
            bestSellerCounts={bestCounts}
            newProductDays={settings.new_product_days}
            href="/products"
            hrefLabel="همه محصولات"
            tone="cream"
          />
        ) : null}
      </div>

      {/* categories & occasions */}
      {keyCategories.length > 0 || occasions.length > 0 ? (
        <section className="shell py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-2">
            {keyCategories.length > 0 ? (
              <div>
                <h2 className="text-xl font-black text-plum md:text-2xl">
                  دسته‌بندی گل‌ها در شیراز
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted">
                  برای هر سلیقه و بودجه‌ای، گلی هست؛ روی دسته‌بندی موردنظرتان
                  بزنید تا محصولات مخصوص شیراز را ببینید.
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-2.5">
                  {keyCategories.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/category/${c.slug}`}
                        className="flex items-center justify-between gap-2 rounded-xl border border-line bg-white px-4 py-3 text-xs font-bold text-charcoal/85 transition-colors hover:border-gold hover:text-wine"
                      >
                        <span>{c.title} در شیراز</span>
                        <span aria-hidden="true" className="text-gold-deep">
                          ←
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {occasions.length > 0 ? (
              <div>
                <h2 className="text-xl font-black text-plum md:text-2xl">
                  گل مناسبتی برای هر لحظه
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted">
                  تولد، سالگرد، عروسی، روز مادر یا تشکر؛ مناسبت را انتخاب کنید
                  تا پیشنهادهای مناسب همان مناسبت را ببینید.
                </p>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {occasions.map((o) => (
                    <li key={o.id}>
                      <Link
                        href={`/category/${o.slug}`}
                        className="inline-flex rounded-full border border-plum/15 bg-cream/70 px-4 py-2 text-xs font-bold text-charcoal/85 transition-colors hover:border-gold hover:text-wine"
                      >
                        گل {o.title} در شیراز
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl border border-gold/30 bg-cream p-5">
                  <h3 className="text-sm font-black text-plum">
                    گل اختصاصی خودت را بساز
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-muted">
                    اگر ایده‌ی خاصی برای دسته‌گل یا باکس گل داری، در استودیوی
                    گل قشنگ نوع و تعداد گل، سبک، رنگ‌بندی و توضیحات را خودت
                    تعیین کن و قیمت را لحظه‌ای ببین.
                  </p>
                  <Link
                    href="/custom"
                    className="mt-4 inline-flex h-10 items-center rounded-full bg-plum px-5 text-xs font-bold text-ivory hover:bg-wine"
                  >
                    ساخت گل اختصاصی
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* delivery areas + steps */}
      <section className="bg-gradient-to-b from-ivory to-rose-soft/30">
        <div className="shell py-14 md:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="eyebrow">محدوده ارسال</span>
              <h2 className="mt-3 text-2xl font-black leading-[1.5] text-plum md:text-3xl">
                ارسال گل در شیراز، از قصردشت تا معالی‌آباد
              </h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                پیک گل قشنگ در بیشتر محله‌های شیراز فعال است. اگر نمی‌دانید
                محله‌ی شما در محدوده‌ی ارسال هست یا نه، کافی است تماس بگیرید؛
                برای مناطق اطراف شیراز هم با هماهنگی امکان ارسال داریم.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {SHIRAZ_AREAS.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-plum/15 bg-ivory px-3 py-1.5 text-[11px] font-medium text-charcoal/80"
                  >
                    {area}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-6 text-muted">
                هزینه‌ی ارسال و آستانه‌ی ارسال رایگان در صفحه‌ی تسویه حساب
                به‌صورت شفاف نمایش داده می‌شود.
              </p>
            </div>
            <div>
              <span className="eyebrow">فرآیند سفارش</span>
              <h2 className="mt-3 text-2xl font-black leading-[1.5] text-plum md:text-3xl">
                سفارش گل در شیراز در چهار قدم
              </h2>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {STEPS.map((s) => (
                  <li
                    key={s.n}
                    className="rounded-2xl border border-line bg-white p-5 shadow-card"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-plum text-xs font-black text-ivory">
                      {s.n}
                    </span>
                    <h3 className="mt-3 text-sm font-bold text-plum">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-muted">
                      {s.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* subscription cross-sell */}
      <section className="shell py-14 md:py-20">
        <div className="grid items-center gap-6 rounded-[2rem] rounded-tl-[0.8rem] bg-plum p-7 text-ivory md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div>
            <span className="eyebrow text-gold">گل اشتراکی در شیراز</span>
            <h2 className="mt-3 text-2xl font-black leading-[1.5] md:text-3xl">
              دفتر کارتان در شیراز هر هفته گل تازه می‌خواهد؟
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-8 text-rose-soft/85">
              با گل اشتراکی گل قشنگ، چهار هفته پشت‌سرهم هر هفته یک دسته‌گل تازه
              برای دفتر کار، لابی، کافه یا خانه‌تان دریافت می‌کنید. پرداخت
              دوره‌ای یک‌جا انجام می‌شود و زمان تحویل را با شما هماهنگ می‌کنیم.
            </p>
            {plans.length > 0 ? (
              <p className="mt-4 text-xs text-rose-soft/75">
                شروع قیمت از{" "}
                <span className="font-black text-gold">
                  {formatToman(Math.min(...plans.map((p) => p.price)))}
                </span>{" "}
                برای چهار هفته
              </p>
            ) : null}
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/subscriptions"
              className="inline-flex h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-black text-plum transition-colors hover:bg-ivory"
            >
              دیدن طرح‌های گل اشتراکی
            </Link>
            <Link
              href="/contact#consult"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 px-6 text-sm font-bold text-ivory transition-colors hover:bg-white/10"
            >
              مشاوره برای کسب‌وکار
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="shell pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-black text-plum md:text-3xl">
            سؤالات پرتکرار خرید گل در شیراز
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
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex h-12 items-center rounded-full bg-plum px-8 text-sm font-bold text-ivory transition-colors hover:bg-wine"
            >
              مشاهده همه گل‌ها و هدایا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
