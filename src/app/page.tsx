import { Hero } from "@/components/storefront/hero";
import { CategoriesSection } from "@/components/storefront/categories-section";
import { ProductShelf } from "@/components/storefront/product-shelf";
import { StorySection } from "@/components/storefront/story-section";
import { CustomBuilderCta } from "@/components/storefront/custom-builder-cta";
import { OccasionsSection } from "@/components/storefront/occasions-section";
import { Newsletter } from "@/components/storefront/newsletter";
import { SubscriptionCta } from "@/components/storefront/subscription-cta";
import { LocalSeoSection } from "@/components/storefront/local-seo-section";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import {
  fetchAllProducts,
  getBestSellerCounts,
  getCategories,
  getStoreSettings,
  getFlowerSubscriptionPlans,
  selectNewArrivals,
} from "@/lib/queries";
import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: {
    absolute: `${SITE.name} | گل‌فروشی آنلاین در شیراز؛ خرید و ارسال گل`,
  },
  description: SITE.description,
  path: "/",
  keywords: [
    "گل شیراز",
    "گل فروشی شیراز",
    "خرید گل در شیراز",
    "ارسال گل در شیراز",
    "گل اشتراکی",
  ],
  imageAlt: "گل قشنگ؛ گل‌فروشی آنلاین در شیراز",
});

export default async function HomePage() {
  const [productsRes, bestRes, categoriesRes, settingsRes, subscriptionsRes] =
    await Promise.all([
      safeGet(() => fetchAllProducts()),
      safeGet(() => getBestSellerCounts()),
      safeGet(() => getCategories()),
      safeGet(() => getStoreSettings()),
      safeGet(() => getFlowerSubscriptionPlans()),
    ]);

  if (productsRes.error) {
    return (
      <DataUnavailable
        message={productsRes.error}
        hint="برای راه‌اندازی، فایل‌های .env را از روی نمونه‌ها کپی کنید و استک داکر را اجرا کنید (راهنمای کامل در README)."
      />
    );
  }

  const products = productsRes.data ?? [];
  const bestSellers = bestRes.data ?? new Map<string, number>();
  const categories = categoriesRes.data ?? [];
  const settings = settingsRes.data ?? {
    new_product_days: 14,
    free_delivery_threshold: 3_000_000,
    delivery_fee: 120_000,
    announcement: "",
  };

  const bySales = (id: string) => bestSellers.get(id) ?? 0;
  const bestSellerProducts = [...products]
    .filter((p) =>
      p.best_seller_override === null
        ? bySales(p.id) > 0
        : p.best_seller_override,
    )
    .sort((a, b) => bySales(b.id) - bySales(a.id))
    .slice(0, 8);

  const newArrivals = selectNewArrivals(
    products,
    settings.new_product_days,
  ).slice(0, 8);

  const flowerCategories = categories.filter(
    (c) => c.group === "flowers" && c.image_path,
  );
  const occasions = categories.filter((c) => c.group === "occasions");

  return (
    <>
      <Hero />
      <SubscriptionCta plans={subscriptionsRes.data ?? []} />

      <CategoriesSection categories={flowerCategories} />
      <ProductShelf
        eyebrow="محبوب‌ترین‌ها"
        title="محبوب‌ترین گل‌ها"
        description="گل‌هایی که بیشتر از همه هدیه داده شده‌اند؛ انتخاب قلب‌ها."
        products={bestSellerProducts}
        bestSellerCounts={bestSellers}
        newProductDays={settings.new_product_days}
        href="/products?sort=best_selling"
      />
      <StorySection />
      <ProductShelf
        eyebrow="تازه رسیده‌ها"
        title="تازه‌های گلستان"
        description="دسته‌گل‌هایی که همین چند روز پیش از گلخانه رسیده‌اند."
        products={newArrivals}
        bestSellerCounts={bestSellers}
        newProductDays={settings.new_product_days}
        href="/products?sort=newest"
        tone="cream"
      />
      <LocalSeoSection categories={flowerCategories} />
      <CustomBuilderCta />
      <OccasionsSection occasions={occasions} />
      <Newsletter />
    </>
  );
}
