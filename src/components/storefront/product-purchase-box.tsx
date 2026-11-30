"use client";

import { useMemo, useState } from "react";
import { useCart, toast } from "@/components/providers";
import { QuantityStepper } from "@/components/storefront/product-card-actions";
import { effectivePrice, faNum, formatToman } from "@/lib/utils";
import type { ProductOptionRow, ProductWithMeta } from "@/lib/types";

interface Selection {
  labels: string[];
  price: number;
}

/** Full purchase box: options + quantity + add-to-cart (with live price). */
export function ProductPurchaseBox({ product }: { product: ProductWithMeta }) {
  const { addLine, openCart } = useCart();
  const [qty, setQty] = useState(1);
  const [selections, setSelections] = useState<Record<string, Selection>>(
    () => {
      const initial: Record<string, Selection> = {};
      for (const opt of product.options) {
        if (opt.required && opt.options[0]) {
          initial[opt.id] = {
            labels: [opt.options[0].label],
            price: opt.options[0].price,
          };
        }
      }
      return initial;
    },
  );
  const [message, setMessage] = useState("");

  const unitPrice = useMemo(() => {
    let price = effectivePrice(product);
    for (const sel of Object.values(selections)) price += sel.price;
    return price;
  }, [product, selections]);

  const out = !product.is_available || product.stock_quantity <= 0;

  const choose = (
    opt: ProductOptionRow,
    value: { label: string; price: number },
  ) => {
    setSelections((prev) => {
      const next = { ...prev };
      if (opt.option_type === "checkbox") {
        const current = next[opt.id];
        const labels = current?.labels ?? [];
        const has = labels.includes(value.label);
        next[opt.id] = {
          labels: has
            ? labels.filter((l) => l !== value.label)
            : [...labels, value.label],
          price: (current?.price ?? 0) + (has ? -value.price : value.price),
        };
        if (next[opt.id].labels.length === 0) delete next[opt.id];
      } else {
        next[opt.id] = { labels: [value.label], price: value.price };
      }
      return next;
    });
    setMessage("");
  };

  const handleAdd = () => {
    const missing = product.options.filter(
      (o) => o.required && !selections[o.id],
    );
    if (missing.length > 0) {
      setMessage(`لطفاً «${missing[0].title}» را انتخاب کنید.`);
      return;
    }
    const options: Record<string, string> = {};
    for (const opt of product.options) {
      const sel = selections[opt.id];
      if (sel && sel.labels.length > 0)
        options[opt.title] = sel.labels.join(" + ");
    }
    addLine({
      productId: product.id,
      title: product.title,
      slug: product.slug,
      image: product.images[0]?.storage_path ?? null,
      price: unitPrice,
      quantity: qty,
      options,
    });
    toast(`«${product.title}» به سبد اضافه شد`);
    openCart();
  };

  return (
    <div className="rounded-3xl border border-line bg-cream/60 p-6">
      {/* options */}
      {product.options.map((opt) => (
        <fieldset key={opt.id} className="mb-5 last:mb-0">
          <legend className="mb-3 flex items-center gap-2 text-sm font-bold text-plum">
            {opt.title}
            {opt.required ? (
              <span className="text-xs font-medium text-danger">*</span>
            ) : null}
          </legend>
          <div className="flex flex-wrap gap-2">
            {opt.options.map((v) => {
              const selected =
                opt.option_type === "checkbox"
                  ? (selections[opt.id]?.labels ?? []).includes(v.label)
                  : selections[opt.id]?.labels[0] === v.label;
              return (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => choose(opt, v)}
                  aria-pressed={selected}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    selected
                      ? "border-plum bg-plum text-ivory shadow-card"
                      : "border-line bg-white text-charcoal/85 hover:border-plum/40"
                  }`}
                >
                  {v.label}
                  {v.price > 0 ? (
                    <span
                      className={selected ? "text-rose-soft" : "text-gold-deep"}
                    >
                      {" "}
                      (+{formatToman(v.price)})
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      {message ? (
        <p className="mb-3 text-xs font-medium text-danger">{message}</p>
      ) : null}

      {/* price + qty + add */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <div>
          <p className="text-xs text-muted">قیمت نهایی</p>
          <p className="mt-1 text-2xl font-black text-wine">
            {formatToman(unitPrice * qty)}
          </p>
          {qty > 1 ? (
            <p className="mt-0.5 text-[11px] text-muted">{faNum(qty)} عدد</p>
          ) : null}
        </div>
        <QuantityStepper
          value={qty}
          onChange={setQty}
          max={Math.min(99, Math.max(1, product.stock_quantity))}
        />
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="button"
          onClick={handleAdd}
          disabled={out}
          className="flex h-13 flex-1 items-center justify-center gap-2 rounded-full bg-plum text-sm font-bold text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-wine disabled:pointer-events-none disabled:opacity-50"
        >
          <svg
            aria-hidden="true"
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M6.3 8h11.4l-1 12H7.3l-1-12Z" strokeLinejoin="round" />
            <path d="M9 10V6.5a3 3 0 0 1 6 0V10" strokeLinecap="round" />
          </svg>
          {out ? "ناموجود" : "افزودن به سبد خرید"}
        </button>
      </div>
    </div>
  );
}
