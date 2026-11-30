"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart, useWishlist, toast } from "@/components/providers";
import { effectivePrice, faNum, formatToman } from "@/lib/utils";
import type { ProductWithMeta } from "@/lib/types";

interface QuickAddProps {
  product: ProductWithMeta;
  className?: string;
  withLabel?: boolean;
}

/** Quick add-to-cart. Falls back to the product page when options are required. */
export function QuickAddButton({
  product,
  className,
  withLabel = true,
}: QuickAddProps) {
  const { addLine } = useCart();
  const [busy, setBusy] = useState(false);
  const hasRequiredOptions = product.options.some((o) => o.required);

  const handleAdd = () => {
    setBusy(true);
    const options: Record<string, string> = {};
    let unit = effectivePrice(product);
    for (const opt of product.options) {
      if (!opt.required && opt.options.length === 0) continue;
      const first = opt.options[0];
      if (opt.required && first) {
        options[opt.title] = first.label;
        unit += first.price;
      }
    }
    addLine({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      image: product.images[0]?.storage_path ?? null,
      price: unit,
      quantity: 1,
      options,
    });
    toast(`«${product.title}» به سبد اضافه شد`);
    window.setTimeout(() => setBusy(false), 400);
  };

  if (hasRequiredOptions) {
    return (
      <Link
        href={`/products/${product.slug}`}
        className={`inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ivory/95 px-5 text-sm font-bold text-plum shadow-soft backdrop-blur transition-all hover:bg-plum hover:text-ivory ${className ?? ""}`}
      >
        {withLabel ? (
          <span>انتخاب گزینه‌ها</span>
        ) : (
          <>
            <span className="sr-only">انتخاب گزینه‌ها</span>
            <svg
              aria-hidden="true"
              className="h-4.5 w-4.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
              <circle cx="9" cy="7" r="2" fill="currentColor" stroke="none" />
              <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
              <circle cx="8" cy="17" r="2" fill="currentColor" stroke="none" />
            </svg>
          </>
        )}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={handleAdd}
      disabled={busy || !product.is_available || product.stock_quantity <= 0}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ivory/95 px-5 text-sm font-bold text-plum shadow-soft backdrop-blur transition-all hover:bg-plum hover:text-ivory disabled:pointer-events-none disabled:opacity-60 ${className ?? ""}`}
      aria-label={`افزودن ${product.title} به سبد خرید`}
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="M12 5v14M5 12h14" strokeLinecap="round" />
      </svg>
      {withLabel && <span>افزودن به سبد</span>}
    </button>
  );
}

/** Heart toggle for the wishlist. */
export function WishlistButton({
  productId,
  title,
  className,
}: {
  productId: string;
  title: string;
  className?: string;
}) {
  const { has, toggle } = useWishlist();
  const active = has(productId);
  return (
    <button
      type="button"
      onClick={() => {
        toggle(productId);
        toast(
          active
            ? `«${title}» از علاقه‌مندی‌ها حذف شد`
            : `«${title}» به علاقه‌مندی‌ها اضافه شد`,
        );
      }}
      aria-label={active ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      aria-pressed={active}
      className={`grid h-10 w-10 place-items-center rounded-full bg-ivory/90 shadow-card backdrop-blur transition-all hover:scale-105 ${active ? "text-danger" : "text-plum/70 hover:text-danger"} ${className ?? ""}`}
    >
      <svg
        aria-hidden="true"
        className="h-4.5 w-4.5"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path
          d="M12 20.3S4.5 15.5 4.5 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 7.5 2.9c0 5.6-7.5 10.4-7.5 10.4z"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/** Quantity stepper with Persian digits. */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  className,
}: {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  className?: string;
}) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  return (
    <div
      className={`inline-flex h-11 items-center rounded-full border border-line bg-white ${className ?? ""}`}
      dir="ltr"
    >
      <button
        type="button"
        onClick={() => onChange(clamp(value + 1))}
        aria-label="افزایش تعداد"
        className="grid h-full w-10 place-items-center text-plum transition-colors hover:text-gold-deep"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
        </svg>
      </button>
      <span className="w-8 text-center text-sm font-bold text-plum">
        {faNum(value)}
      </span>
      <button
        type="button"
        onClick={() => onChange(clamp(value - 1))}
        aria-label="کاهش تعداد"
        className="grid h-full w-10 place-items-center text-plum transition-colors hover:text-gold-deep"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M5 12h14" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

/** Compact price row used in product cards. */
export function PriceRow({
  price,
  salePrice,
  className,
}: {
  price: number;
  salePrice: number | null;
  className?: string;
}) {
  const sale =
    salePrice && salePrice > 0 && salePrice < price ? salePrice : null;
  return (
    <span className={`flex items-baseline gap-2 ${className ?? ""}`}>
      <span className="text-base font-extrabold text-wine">
        {formatToman(sale ?? price)}
      </span>
      {sale ? (
        <s className="text-xs font-medium text-muted">{formatToman(price)}</s>
      ) : null}
    </span>
  );
}
