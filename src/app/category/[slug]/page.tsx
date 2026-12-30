import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { ProductCard } from "@/components/storefront/product-card";
import { Pagination } from "@/components/storefront/pagination";
import { JsonLd } from "@/components/seo/json-ld";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import {
  getBestSellerCounts,
  getCategories,
  getCategoryBySlug,
  getStoreSettings,
  listProducts,
  productLabels,
} from "@/lib/queries";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";
import { faNum, resolveImageUrl } from "@/lib/utils";
import type { CategoryRow } from "@/lib/types";

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const GROUP_LABELS: Record<CategoryRow["group"], string> = {
  flowers: "دسته‌بندی گل‌ها",
  occasions: "مناسبت‌ها",
  products: "محصولات",
};

function seoTitle(cat: CategoryRow): string {
  if (cat.group === "occasions") {
    return `گل ${cat.title} در شیراز | سفارش گل برای ${cat.title} با ارسال سریع`;
  }
  return `${cat.title} در شیراز | خرید ${cat.title} تازه با ارسال سریع`;
}

function seoDescription(cat: CategoryRow): string {
  const base = cat.description?.trim().replace(/[.。]+$/, "");
  const lead = base ? `${base}. ` : "";
  if (cat.group === "occasions") {
    return `${lead}سفارش آنلاین گل ${cat.title} در شیراز با گل‌های تازه روز، طراحی اختصاصی و ارسال سریع به دست گیرنده؛ گل قشنگ، گل‌فروشی آنلاین شیراز.`;
  }
  return `${lead}خرید آنلاین ${cat.title} در شیراز با گل‌های تازه روز، قیمت شفاف و ارسال سریع؛ گل قشنگ، گل‌فروشی آنلاین شیراز.`;
}

function introParagraphs(cat: CategoryRow): string[] {
  const desc = cat.description?.trim();
  const lead = desc ? `${desc}. ` : "";

  if (cat.group === "occasions") {
    return [
      `${lead}اگر به دنبال گل مناسب ${cat.title} در شیراز هستید، در گل قشنگ می‌توانید از میان دسته‌گل‌ها، باکس‌های گل و گیاهان آپارتمانی انتخاب کنید. هر سفارش با گل‌های تازه روز و سلیقه‌ی طراحان ما آماده می‌شود و می‌توانید کارت پیام اختصاصی هم برای گیرنده بگذارید.`,
      `سفارش‌های ثبت‌شده تا ساعت ۱۶ در بیشتر نقاط شیراز همان روز تحویل داده می‌شوند؛ از قصردشت و عفیف‌آباد و معالی‌آباد تا ستارخان و بلوار زند. برای انتخاب مطمئن‌تر می‌توانید با مشاوره رایگان گل قشنگ تماس بگیرید یا صفحه‌ی گل شیراز را ببینید.`,
    ];
  }
  if (cat.group === "products") {
    return [
      `${lead}خرید ${cat.title} در شیراز با گل قشنگ یعنی ترکیب گل‌های تازه، بسته‌بندی شیک و قیمت شفاف. محصولات این دسته برای هدیه دادن در تولد، سالگرد، تشکر و مناسبت‌های سازمانی انتخاب می‌شوند و هر کدام با دقت و سلیقه آماده‌سازی می‌شوند.`,
      `ارسال ${cat.title} در شیراز توسط گل قشنگ انجام می‌شود؛ سفارش خود را آنلاین ثبت کنید و اگر تا ساعت ۱۶ ثبت شود، در بیشتر نقاط شیراز همان روز به دست گیرنده می‌رسد.`,
    ];
  }
  return [
    `${lead}اگر به دنبال خرید ${cat.title} در شیراز هستید، در گل قشنگ می‌توانید میان طرح‌ها و رنگ‌بندی‌های مختلف انتخاب کنید. همه‌ی گل‌ها هر روز صبح از گلخانه انتخاب می‌شوند و دسته‌گل شما پس از ثبت سفارش، تازه و با سلیقه چیده می‌شود.`,
    `${cat.title} را می‌توانید برای تولد، سالگرد، عروسی، تشکر یا هدیه‌ای بی‌مناسبت سفارش دهید. ارسال گل در شیراز با گل قشنگ سریع است؛ کافی است سفارش را تا ساعت ۱۶ ثبت کنید تا در بیشتر نقاط شیراز همان روز تحویل شود.`,
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: cat } = await safeGet(() => getCategoryBySlug(slug));
  if (!cat) {
    return {
      title: "دسته‌بندی یافت نشد",
      robots: { index: false, follow: false },
    };
  }
  return buildMetadata({
    title: seoTitle(cat),
    description: seoDescription(cat),
    path: `/category/${cat.slug}`,
    keywords: [
      `${cat.title} شیراز`,
      `خرید ${cat.title} در شیراز`,
      `${cat.title} در شیراز`,
      `قیمت ${cat.title} شیراز`,
      `ارسال ${cat.title} شیراز`,
    ],
    image: cat.image_path ? resolveImageUrl(cat.image_path) : undefined,
    imageAlt: `${cat.title} در شیراز — گل قشنگ`,
  });
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);

  const [catRes, catalogRes, catsRes, bestRes, settingsRes] =
    await Promise.all([
      safeGet(() => getCategoryBySlug(slug)),
      safeGet(() => listProducts({ category: slug, page })),
      safeGet(() => getCategories()),
      safeGet(() => getBestSellerCounts()),
      safeGet(() => getStoreSettings()),
    ]);

  if (catalogRes.error) return <DataUnavailable message={catalogRes.error} />;
  const cat = catRes.data;
  if (!cat) notFound();

  const { items, total, pages } = catalogRes.data ?? {
    items: [],
    total: 0,
    pages: 1,
  };
  const bestCounts = bestRes.data ?? new Map<string, number>();
  const settings = settingsRes.data ?? {
    new_product_days: 14,
    free_delivery_threshold: 3_000_000,
    delivery_fee: 120_000,
    announcement: "",
  };
  const related = (catsRes.data ?? [])
    .filter((c) => c.id !== cat.id && c.group === cat.group)
    .slice(0, 10);

  const categoryUrl = absoluteUrl(`/category/${cat.slug}`);
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${categoryUrl}#webpage`,
    url: categoryUrl,
    name: seoTitle(cat),
    description: seoDescription(cat),
    inLanguage: "fa-IR",
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    about: { "@id": `${absoluteUrl("/")}#florist` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: total,
      itemListElement: items.map((p, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/products/${p.slug}`),
        name: p.title,
      })),
    },
  };

  const h1 =
    cat.group === "occasions"
      ? `گل ${cat.title} در شیراز`
      : `${cat.title} در شیراز`;

  return (
    <div className="bg-ivory">
      <JsonLd
        data={[
          collectionLd,
          breadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "محصولات", url: "/products" },
            { name: cat.title, url: `/category/${cat.slug}` },
          ]),
        ]}
      />

      <section className="border-b border-line bg-cream/70">
        <div className="shell py-8 md:py-12">
          <Breadcrumbs
            items={[
              { label: "صفحه اصلی", href: "/" },
              { label: "محصولات", href: "/products" },
              { label: cat.title },
            ]}
          />
          <span className="eyebrow mt-6">
            {GROUP_LABELS[cat.group]} · شیراز
          </span>
          <h1 className="mt-3 text-3xl font-black leading-[1.4] text-plum md:text-4xl">
            {h1}
          </h1>
          <div className="mt-4 max-w-3xl space-y-3 text-sm leading-8 text-muted md:text-[15px]">
            {introParagraphs(cat).map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-4 text-xs font-medium text-muted">
            {faNum(total)} محصول در این دسته‌بندی ·{" "}
            <Link href="/gol-shiraz" className="text-gold-deep hover:underline">
              راهنمای خرید گل در شیراز
            </Link>
          </p>
        </div>
      </section>

      <div className="shell py-10 md:py-14">
        {items.length === 0 ? (
          <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-cream/50 py-20 text-center">
            <span className="text-4xl">🥀</span>
            <p className="mt-4 text-sm font-bold text-plum">
              هنوز محصولی در این دسته‌بندی منتشر نشده است
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-11 items-center rounded-full bg-plum px-6 text-xs font-bold text-ivory hover:bg-wine"
            >
              مشاهده همه محصولات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard
                key={p.id}
                product={p}
                labels={productLabels(p, bestCounts, {
                  new_product_days: settings.new_product_days,
                })}
                eager={i < 4}
              />
            ))}
          </div>
        )}

        <Pagination
          page={Math.min(page, pages)}
          pages={pages}
          baseParams={new URLSearchParams()}
          basePath={`/category/${cat.slug}`}
        />

        {related.length > 0 ? (
          <div className="mt-14 border-t border-line pt-8">
            <h2 className="text-base font-black text-plum">
              دسته‌بندی‌های مرتبط در شیراز
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {related.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.slug}`}
                    className="inline-flex rounded-full border border-plum/15 bg-white px-4 py-2 text-xs font-bold text-charcoal/80 transition-colors hover:border-gold hover:text-wine"
                  >
                    {c.title} در شیراز
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
