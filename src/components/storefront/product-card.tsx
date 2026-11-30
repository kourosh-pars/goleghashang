import Image from "next/image";
import Link from "next/link";
import {
  QuickAddButton,
  WishlistButton,
  PriceRow,
} from "@/components/storefront/product-card-actions";
import { discountPercent, resolveImageUrl } from "@/lib/utils";
import type { ProductLabels, ProductWithMeta } from "@/lib/types";

function LabelChip({
  children,
  bg,
  fg,
}: {
  children: React.ReactNode;
  bg: string;
  fg: string;
}) {
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold leading-none shadow-card"
      style={{ backgroundColor: bg, color: fg }}
    >
      {children}
    </span>
  );
}

export function ProductCard({
  product,
  labels,
  eager = false,
}: {
  product: ProductWithMeta;
  labels?: ProductLabels;
  eager?: boolean;
}) {
  const image = product.images[0]?.storage_path;
  const alt = product.images[0]?.alt_text ?? product.title;
  const out = product.stock_quantity <= 0 || !product.is_available;
  const percent = discountPercent(product.price, product.sale_price);
  const manualTags = product.tags.filter((t) => t.type === "manual");
  const cat = product.categories[0];

  return (
    <article className="group relative flex flex-col">
      <div className="relative overflow-hidden rounded-[1.4rem] rounded-tl-[0.6rem] bg-cream shadow-card transition-shadow duration-500 group-hover:shadow-soft">
        <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5]">
          {image ? (
            <Image
              src={resolveImageUrl(image)}
              alt={alt}
              fill
              priority={eager}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${out ? "opacity-60 grayscale-[0.5]" : ""}`}
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-rose-soft/50 text-4xl">
              🌸
            </div>
          )}
        </Link>

        {/* labels */}
        <div className="absolute inset-x-3 top-3 flex flex-wrap items-center gap-1.5">
          {out ? (
            <LabelChip bg="#8B8580" fg="#fff">
              ناموجود
            </LabelChip>
          ) : (
            <>
              {labels?.isNew && (
                <LabelChip bg="#9BAA91" fg="#fff">
                  جدید
                </LabelChip>
              )}
              {labels?.isBestSeller && (
                <LabelChip bg="#C9A45C" fg="#32101F">
                  پرفروش
                </LabelChip>
              )}
              {manualTags.slice(0, 2).map((t) => (
                <LabelChip
                  key={t.id}
                  bg={`${t.color ?? "#542342"}26`}
                  fg={t.color ?? "#542342"}
                >
                  {t.title}
                </LabelChip>
              ))}
            </>
          )}
        </div>

        {/* discount */}
        {percent && !out ? (
          <span className="absolute bottom-3 start-3 rounded-full bg-danger px-2.5 py-1 text-[11px] font-bold text-white shadow-card">
            ٪{percent.toLocaleString("fa-IR")}
          </span>
        ) : null}

        <WishlistButton
          productId={product.id}
          title={product.title}
          className="absolute end-3 top-3"
        />

        {/* quick add — desktop hover */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <QuickAddButton product={product} className="w-full" />
        </div>
        {/* quick add — mobile always visible */}
        <div className="absolute bottom-3 end-3 md:hidden">
          <QuickAddButton
            product={product}
            withLabel={false}
            className="h-11 w-11 rounded-full px-0"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <Link href={`/products/${product.slug}`} className="block">
          <h3 className="line-clamp-1 text-sm font-bold text-charcoal transition-colors group-hover:text-wine md:text-[15px]">
            {product.title}
          </h3>
        </Link>
        {cat ? <p className="mt-1 text-xs text-muted">{cat.title}</p> : null}
        <div className="mt-2.5 flex items-end justify-between gap-2">
          <PriceRow price={product.price} salePrice={product.sale_price} />
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="flex flex-col">
      <div className="aspect-[4/5] animate-pulse rounded-[1.4rem] rounded-tl-[0.6rem] bg-sand" />
      <div className="mt-4 h-4 w-3/4 animate-pulse rounded-full bg-sand" />
      <div className="mt-2 h-3 w-1/3 animate-pulse rounded-full bg-sand/70" />
    </div>
  );
}
