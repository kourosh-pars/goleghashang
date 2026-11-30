import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { CustomBuilder } from "@/components/storefront/custom-builder";
import { DataUnavailable, safeGet } from "@/components/data-unavailable";
import { getCustomBuilderCatalog, getStoreSettings } from "@/lib/queries";

export const metadata: Metadata = {
  title: "گل اختصاصی خودت را بساز",
  description:
    "دسته‌گل یا باکس گل دلخواهت را با انتخاب نوع گل، تعداد شاخه، سبک طراحی و رنگ‌بندی خودت بساز و برای عزیزت بفرست.",
};

const HIGHLIGHTS = [
  "قیمت شفاف و لحظه‌ای",
  "انتخاب نوع و تعداد گل",
  "توضیحات آزاد برای طراح",
];

export default async function CustomBuilderPage() {
  const [catalogRes, settingsRes] = await Promise.all([
    safeGet(() => getCustomBuilderCatalog()),
    safeGet(() => getStoreSettings()),
  ]);

  if (catalogRes.error) {
    return (
      <DataUnavailable
        message={catalogRes.error}
        hint="ساختار استودیوی گل‌آرایی هنوز در دیتابیس ایجاد نشده است؛ مهاجرت 00002_custom_builder.sql را اجرا کنید."
      />
    );
  }

  const catalog = catalogRes.data ?? { arrangements: [], flowers: [] };
  const settings = settingsRes.data ?? {
    new_product_days: 14,
    free_delivery_threshold: 3_000_000,
    delivery_fee: 120_000,
    announcement: "",
  };

  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-cream to-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full bg-rose/20 blur-3xl"
        />
        <div className="shell relative py-8 md:py-12">
          <Breadcrumbs
            items={[
              { label: "صفحه اصلی", href: "/" },
              { label: "گل اختصاصی" },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <span className="eyebrow">استودیوی گل‌آرایی</span>
            <h1 className="mt-3 text-2xl font-black leading-snug text-plum md:text-4xl">
              گل اختصاصی خودت را بساز
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted md:text-base md:leading-8">
              نوع چیدمان را انتخاب کن، گل‌های موردعلاقه‌ات را بشمار و سبک و
              رنگ‌بندی را تعیین کن. اگر ایده خاصی داری، توضیحاتت را بنویس تا
              طراح ما دقیقاً همان را برایت بسازد.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-rose/40 bg-white/70 px-3 py-1.5 text-[11px] font-bold text-charcoal/80"
                >
                  ✓ {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="shell py-8 md:py-12">
        <CustomBuilder
          arrangements={catalog.arrangements}
          flowers={catalog.flowers}
          deliveryFee={settings.delivery_fee}
          freeDeliveryThreshold={settings.free_delivery_threshold}
        />
      </div>
    </div>
  );
}
