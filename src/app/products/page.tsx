import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { CatalogFilters } from "@/components/storefront/catalog-filters";
import { ProductCard } from "@/components/storefront/product-card";
import { Pagination } from "@/components/storefront/pagination";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import {
  getBestSellerCounts,
  getCategories,
  getStoreSettings,
  listProducts,
  productLabels,
} from "@/lib/queries";
import type { Metadata } from "next";
import { faNum } from "@/lib/utils";

export const metadata: Metadata = {
  title: "محصولات",
  description:
    "دسته‌گل، باکس گل، گل ارکیده و گیاهان آپارتمانی گل قشنگ؛ تازه و با ارسال سریع.",
};

export default async function ProductsPage(props: PageProps<"/products">) {
  const searchParams = await props.searchParams;

  const filters = {
    q: typeof searchParams.q === "string" ? searchParams.q : undefined,
    category:
      typeof searchParams.category === "string"
        ? searchParams.category
        : undefined,
    occasion:
      typeof searchParams.occasion === "string"
        ? searchParams.occasion
        : undefined,
    minPrice: searchParams.minPrice ? Number(searchParams.minPrice) : undefined,
    maxPrice: searchParams.maxPrice ? Number(searchParams.maxPrice) : undefined,
    inStockOnly: searchParams.inStockOnly === "1",
    featured: searchParams.featured === "1",
    sort: (typeof searchParams.sort === "string"
      ? searchParams.sort
      : "newest") as never,
    page: searchParams.page ? Number(searchParams.page) : 1,
  };

  const [catalog, cats, best, settings] = await Promise.all([
    safeGet(() => listProducts(filters)),
    safeGet(() => getCategories()),
    safeGet(() => getBestSellerCounts()),
    safeGet(() => getStoreSettings()),
  ]);

  if (catalog.error) {
    return <DataUnavailable message={catalog.error} />;
  }

  const { items, total, pages } = catalog.data ?? {
    items: [],
    total: 0,
    pages: 1,
  };
  const categories = (cats.data ?? []).filter((c) => c.group === "flowers");
  const occasions = (cats.data ?? []).filter((c) => c.group === "occasions");
  const bestCounts = best.data ?? new Map<string, number>();
  const settingsData = settings.data ?? {
    new_product_days: 14,
    free_delivery_threshold: 3_000_000,
    delivery_fee: 120_000,
    announcement: "",
  };

  return (
    <div className="bg-ivory">
      <div className="shell py-8 md:py-10">
        <Breadcrumbs
          items={[{ label: "صفحه اصلی", href: "/" }, { label: "محصولات" }]}
        />

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-plum md:text-3xl">
              همه محصولات
            </h1>
            <p className="mt-2 text-sm text-muted">
              {faNum(total)} دسته‌گل و هدیه برای شما پیدا شد
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_1fr]">
          <CatalogFilters
            categories={categories}
            occasions={occasions}
            current={{
              category: filters.category,
              occasion: filters.occasion,
              minPrice: searchParams.minPrice as string | undefined,
              maxPrice: searchParams.maxPrice as string | undefined,
              inStockOnly: searchParams.inStockOnly as string | undefined,
              featured: searchParams.featured as string | undefined,
              sort: filters.sort as string | undefined,
              q: filters.q,
            }}
          />

          <div>
            {items.length === 0 ? (
              <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-cream/50 py-20 text-center">
                <span className="text-4xl">🥀</span>
                <p className="mt-4 text-sm font-bold text-plum">
                  گلی با این مشخصات پیدا نکردیم
                </p>
                <p className="mt-1.5 text-xs text-muted">
                  فیلترها را تغییر دهید یا همه محصولات را ببینید.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5">
                {items.map((p, i) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    labels={productLabels(p, bestCounts, {
                      new_product_days: settingsData.new_product_days,
                    })}
                    eager={i < 4}
                  />
                ))}
              </div>
            )}

            <Pagination
              page={Math.min(Math.max(1, filters.page ?? 1), pages)}
              pages={pages}
              baseParams={
                new URLSearchParams(
                  Object.entries(searchParams)
                    .filter(([, v]) => typeof v === "string")
                    .map(([k, v]) => [k, v as string]),
                )
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
