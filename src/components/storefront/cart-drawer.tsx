"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/components/providers";
import { QuantityStepper } from "@/components/storefront/product-card-actions";
import { lineKey } from "@/components/providers";
import { formatToman, resolveImageUrl } from "@/lib/utils";

export function CartDrawer() {
  const { lines, isOpen, closeCart, subtotal, count, updateQty, removeLine } =
    useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-plum-deep/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />
      {/* RTL: `end-0` is the left edge, so the drawer hides with `-translate-x-full`. */}
      <aside
        role="dialog"
        aria-modal={isOpen}
        aria-label="سبد خرید"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 end-0 z-[85] flex h-dvh w-[92%] max-w-md flex-col bg-ivory shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-plum">
            سبد خرید
            {count > 0 && (
              <span className="rounded-full bg-rose-soft px-2.5 py-0.5 text-xs font-bold text-wine">
                {count.toLocaleString("fa-IR")} کالا
              </span>
            )}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="بستن سبد خرید"
            className="grid h-10 w-10 place-items-center rounded-full bg-cream text-plum transition-colors hover:bg-rose-soft"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-rose-soft/60 text-4xl">
              🌸
            </span>
            <p className="text-sm font-bold text-plum">سبد خرید شما خالی است</p>
            <p className="text-xs leading-6 text-muted">
              از بین دسته‌گل‌های تازه ما، یکی را برای عزیزتان انتخاب کنید.
            </p>
            <Link
              href="/products"
              onClick={closeCart}
              className="mt-2 inline-flex h-11 items-center rounded-full bg-plum px-7 text-sm font-bold text-ivory transition-colors hover:bg-wine"
            >
              مشاهده محصولات
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line/70 overflow-y-auto px-5">
              {lines.map((line) => {
                const key = lineKey(line);
                const optionSummary = Object.values(line.options).join("، ");
                return (
                  <li key={key} className="flex gap-4 py-4">
                    <Link
                      href={`/products/${line.slug}`}
                      onClick={closeCart}
                      className="relative block h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-cream"
                    >
                      {line.image ? (
                        <Image
                          src={resolveImageUrl(line.image)}
                          alt={line.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      ) : null}
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${line.slug}`}
                          onClick={closeCart}
                          className="line-clamp-1 text-sm font-bold text-charcoal hover:text-wine"
                        >
                          {line.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeLine(key)}
                          aria-label={`حذف ${line.title}`}
                          className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                        >
                          <svg
                            aria-hidden="true"
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                          >
                            <path
                              d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13h8l1-13"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                      {optionSummary ? (
                        <p className="mt-1 line-clamp-1 text-[11px] text-muted">
                          {optionSummary}
                        </p>
                      ) : null}
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <QuantityStepper
                          value={line.quantity}
                          onChange={(v) => updateQty(key, v)}
                          className="h-9"
                        />
                        <span className="text-sm font-extrabold text-wine">
                          {formatToman(line.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <footer className="border-t border-line bg-cream/60 px-5 py-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-muted">جمع کل</span>
                <span className="text-lg font-extrabold text-plum">
                  {formatToman(subtotal)}
                </span>
              </div>
              <Link
                href="/cart"
                onClick={closeCart}
                className="flex h-12 w-full items-center justify-center rounded-full bg-plum text-sm font-bold text-ivory shadow-card transition-all hover:-translate-y-px hover:bg-wine"
              >
                مشاهده سبد و ادامه خرید
              </Link>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
