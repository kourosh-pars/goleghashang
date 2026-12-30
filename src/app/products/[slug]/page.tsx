import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { ProductGallery } from "@/components/storefront/product-gallery";
import { ProductPurchaseBox } from "@/components/storefront/product-purchase-box";
import { WishlistButton } from "@/components/storefront/product-card-actions";
import { ProductShelf } from "@/components/storefront/product-shelf";
import { JsonLd } from "@/components/seo/json-ld";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import {
  effectivePrice,
  formatJalali,
  formatToman,
  discountPercent,
  faNum,
  resolveImageUrl,
} from "@/lib/utils";
import {
  getBestSellerCounts,
  getProductBySlug,
  getRelatedProducts,
  getStoreSettings,
  productLabels,
} from "@/lib/queries";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: product } = await safeGet(() => getProductBySlug(slug));
  if (!product) {
    return {
      title: "محصول یافت نشد",
      robots: { index: false, follow: false },
    };
  }

  const firstImage = product.images[0]?.storage_path;
  const image = firstImage ? absoluteUrl(resolveImageUrl(firstImage)) : undefined;
  const rawDescription =
    product.short_description?.trim() || product.description?.trim() || "";
  const description = rawDescription
    ? `${rawDescription.slice(0, 130)} — خرید آنلاین و ارسال در شیراز از گل قشنگ.`
    : `${product.title} را از گل قشنگ، گل‌فروشی آنلاین شیراز، با گل تازه و ارسال سریع سفارش دهید.`;

  return buildMetadata({
    title: `${product.title} در شیراز | خرید و ارسال سریع`,
    description,
    path: `/products/${product.slug}`,
    keywords: [
      product.title,
      `خرید ${product.title} در شیراز`,
      `قیمت ${product.title}`,
      `ارسال ${product.title} در شیراز`,
      ...product.categories.map((c) => `${c.title} شیراز`),
    ],
    image,
    imageAlt: `${product.title} — گل قشنگ شیراز`,
  });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  const [productRes, bestRes, settingsRes] = await Promise.all([
    safeGet(() => getProductBySlug(slug)),
    safeGet(() => getBestSellerCounts()),
    safeGet(() => getStoreSettings()),
  ]);

  if (productRes.error) return <DataUnavailable message={productRes.error} />;

  const product = productRes.data;
  if (!product) notFound();

  const bestCounts = bestRes.data ?? new Map<string, number>();
  const settings = settingsRes.data ?? {
    new_product_days: 14,
    free_delivery_threshold: 3_000_000,
    delivery_fee: 120_000,
    announcement: "",
  };

  const labels = productLabels(product, bestCounts, settings);
  const percent = discountPercent(product.price, product.sale_price);
  const out = !product.is_available || product.stock_quantity <= 0;
  const cat =
    product.categories.find((c) => c.group === "flowers") ??
    product.categories[0];

  const { data: related } = await safeGet(() => getRelatedProducts(product, 4));

  const manualTags = product.tags.filter((t) => t.type === "manual");
  const productPath = `/products/${product.slug}`;
  const productUrl = absoluteUrl(productPath);
  const images = product.images
    .map((img) => resolveImageUrl(img.storage_path))
    .filter(Boolean)
    .map((src) => absoluteUrl(src));
  const description =
    product.short_description?.trim() ||
    product.description?.trim().slice(0, 300) ||
    `${product.title} از گل‌فروشی آنلاین گل قشنگ در شیراز`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.title,
    description,
    image: images.length > 0 ? images : undefined,
    sku: product.id,
    category: product.categories.map((c) => c.title),
    brand: { "@type": "Brand", name: "گل قشنگ" },
    url: productUrl,
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "IRR",
      price: String(effectivePrice(product) * 10),
      itemCondition: "https://schema.org/NewCondition",
      availability: out
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      seller: { "@id": `${absoluteUrl("/")}#florist` },
    },
  };

  return (
    <div className="bg-ivory">
      <JsonLd
        data={[
          jsonLd,
          breadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "محصولات", url: "/products" },
            ...(cat
              ? [{ name: cat.title, url: `/category/${cat.slug}` }]
              : []),
            { name: product.title, url: productPath },
          ]),
        ]}
      />

      <div className="shell py-8 md:py-10">
        <Breadcrumbs
          items={[
            { label: "صفحه اصلی", href: "/" },
            { label: "محصولات", href: "/products" },
            ...(cat
              ? [{ label: cat.title, href: `/category/${cat.slug}` }]
              : []),
            { label: product.title },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* info — right side in RTL */}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {labels.isNew && <Chip bg="#9BAA91">جدید</Chip>}
              {labels.isBestSeller && (
                <Chip bg="#C9A45C" fg="#32101F">
                  پرفروش
                </Chip>
              )}
              {manualTags.map((t) => (
                <Chip
                  key={t.id}
                  bg={`${t.color ?? "#542342"}1f`}
                  fg={t.color ?? "#542342"}
                >
                  {t.title}
                </Chip>
              ))}
            </div>

            <h1 className="mt-4 text-2xl font-black leading-[1.4] text-plum md:text-3xl">
              {product.title}
            </h1>

            {cat ? (
              <Link
                href={`/category/${cat.slug}`}
                className="mt-2 inline-block text-sm text-gold-deep hover:underline"
              >
                {cat.title}
              </Link>
            ) : null}

            <div className="mt-5 flex items-center gap-3">
              <span className="text-3xl font-black text-wine">
                {formatToman(effectivePrice(product))}
              </span>
              {percent ? (
                <>
                  <s className="text-sm font-medium text-muted">
                    {formatToman(product.price)}
                  </s>
                  <span className="rounded-full bg-danger/10 px-2.5 py-1 text-xs font-bold text-danger">
                    ٪{faNum(percent)} تخفیف
                  </span>
                </>
              ) : null}
            </div>

            {product.short_description ? (
              <p className="mt-5 text-sm leading-8 text-muted md:text-[15px]">
                {product.short_description}
              </p>
            ) : null}

            <div className="mt-5 flex items-center gap-2 text-xs font-medium">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 ${
                  out
                    ? "border-rose-200 bg-rose-100/60 text-danger"
                    : "border-sage/40 bg-sage/15 text-olive"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${out ? "bg-danger" : "bg-olive"}`}
                />
                {out ? "ناموجود" : "موجود در انبار"}
              </span>
              {!out && product.stock_quantity <= 5 ? (
                <span className="text-muted">
                  فقط {faNum(product.stock_quantity)} عدد باقی مانده
                </span>
              ) : null}
            </div>

            <div className="mt-6 flex items-center gap-3">
              <WishlistButton
                productId={product.id}
                title={product.title}
                className="h-12 w-12 shadow-soft"
              />
              <span className="text-xs text-muted">
                افزودن به علاقه‌مندی‌ها
              </span>
            </div>

            <div className="mt-7">
              <ProductPurchaseBox product={product} />
            </div>

            {/* delivery info */}
            <div className="mt-6 grid gap-3 rounded-3xl border border-line bg-cream/60 p-6 sm:grid-cols-2">
              {[
                {
                  icon: "🚚",
                  title: "ارسال سریع در شیراز",
                  desc: "تحویل همان‌روز برای سفارش‌های ثبت‌شده تا ساعت ۱۶",
                },
                {
                  icon: "🗓️",
                  title: "تحویل در تاریخ دلخواه",
                  desc: "سفارش را برای روز خاصی رزرو کنید",
                },
                {
                  icon: "📍",
                  title: "محدوده ارسال",
                  desc: "شیراز و حومه؛ ارسال شهرستان با هماهنگی",
                },
                {
                  icon: "💧",
                  title: "نکته مهم",
                  desc: "دسته‌گل را از نور مستقیم و گرما دور نگه دارید",
                },
              ].map((d) => (
                <div key={d.title} className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-lg shadow-card">
                    {d.icon}
                  </span>
                  <div>
                    <p className="text-xs font-bold text-plum">{d.title}</p>
                    <p className="mt-0.5 text-[11px] leading-5 text-muted">
                      {d.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* accordions */}
            <div className="mt-6 space-y-3">
              {[
                {
                  title: "توضیحات محصول",
                  body: (product.description ?? "")
                    .split("\n\n")
                    .map((p, i) => (
                      <p
                        key={i}
                        className="mb-3 text-sm leading-8 text-charcoal/80"
                      >
                        {p}
                      </p>
                    )),
                },
                {
                  title: "راهنمای نگهداری",
                  body: (
                    <ul className="list-inside space-y-2 text-sm leading-7 text-charcoal/80">
                      <li>• ساقه‌ها را هر دو روز به‌صورت مورب ببرید.</li>
                      <li>• آب گلدان را روزانه تعویض کنید.</li>
                      <li>
                        • گل را دور از نور مستقیم آفتاب، میوه و وسایل گرمایشی
                        نگه دارید.
                      </li>
                      <li>• گل‌های پژمرده را از دسته جدا کنید.</li>
                    </ul>
                  ),
                },
              ].map((s) => (
                <details
                  key={s.title}
                  className="group rounded-2xl border border-line bg-cream/60 open:shadow-card"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-bold text-plum">
                    {s.title}
                    <svg
                      aria-hidden="true"
                      className="h-4 w-4 text-muted transition-transform duration-300 group-open:rotate-180"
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
                  <div className="px-5 pb-5">{s.body}</div>
                </details>
              ))}
            </div>

            <p className="mt-4 text-[11px] text-muted">
              آخرین به‌روزرسانی: {formatJalali(product.updated_at)} · کد محصول:{" "}
              {product.id.slice(0, 8).toUpperCase()}
            </p>
          </div>

          {/* gallery — left side in RTL */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <ProductGallery images={product.images} title={product.title} />
          </div>
        </div>
      </div>

      {related && related.length > 0 ? (
        <ProductShelf
          eyebrow="پیشنهاد گل قشنگ"
          title="شاید این گل‌ها را هم دوست داشته باشید"
          products={related}
          bestSellerCounts={bestCounts}
          newProductDays={settings.new_product_days}
          href="/products"
          hrefLabel="همه محصولات"
          tone="cream"
        />
      ) : null}
    </div>
  );
}

function Chip({
  children,
  bg,
  fg = "#fff",
}: {
  children: React.ReactNode;
  bg: string;
  fg?: string;
}) {
  return (
    <span
      className="rounded-full px-2.5 py-1 text-[11px] font-bold leading-none shadow-card"
      style={{ backgroundColor: bg, color: fg }}
    >
      {children}
    </span>
  );
}
