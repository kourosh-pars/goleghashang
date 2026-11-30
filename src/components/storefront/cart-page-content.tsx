"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers";
import { QuantityStepper } from "@/components/storefront/product-card-actions";
import { lineKey } from "@/components/providers";
import { formatToman, resolveImageUrl } from "@/lib/utils";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";

export function CartPageContent() {
  const { lines, subtotal, count, updateQty, removeLine } = useCart();

  if (lines.length === 0) {
    return (
      <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-cream/50 py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-rose-soft/60 text-4xl">
          🌸
        </span>
        <p className="mt-5 text-base font-bold text-plum">
          سبد خرید شما خالی است
        </p>
        <p className="mt-2 text-sm text-muted">
          هنوز گلی برای هدیه دادن انتخاب نکرده‌اید.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-12 items-center rounded-full bg-plum px-8 text-sm font-bold text-ivory transition-colors hover:bg-wine"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
  const progress = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100),
  );
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      {/* lines */}
      <div className="space-y-4">
        {lines.map((line) => {
          const key = lineKey(line);
          const optionSummary = Object.values(line.options).join("، ");
          return (
            <div
              key={key}
              className="flex gap-4 rounded-2xl border border-line bg-white p-4 shadow-card md:gap-5 md:p-5"
            >
              <Link
                href={`/products/${line.slug}`}
                className="relative block h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-cream md:h-32 md:w-28"
              >
                {line.image ? (
                  <Image
                    src={resolveImageUrl(line.image)}
                    alt={line.title}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center text-3xl">
                    🌸
                  </span>
                )}
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/products/${line.slug}`}
                      className="text-sm font-bold text-charcoal hover:text-wine md:text-base"
                    >
                      {line.title}
                    </Link>
                    {optionSummary ? (
                      <p className="mt-1.5 text-xs leading-6 text-muted">
                        {optionSummary}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(key)}
                    aria-label={`حذف ${line.title}`}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                  >
                    <svg
                      aria-hidden="true"
                      className="h-4.5 w-4.5"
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

                <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                  <QuantityStepper
                    value={line.quantity}
                    onChange={(v) => updateQty(key, v)}
                  />
                  <div className="text-end">
                    <p className="text-sm font-extrabold text-wine">
                      {formatToman(line.lineTotal)}
                    </p>
                    {line.quantity > 1 ? (
                      <p className="mt-0.5 text-[10px] text-muted">
                        {formatToman(line.price)} هر عدد
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-gold-deep hover:text-wine"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M12 8H4m0 0 3.5-3.5M4 8l3.5 3.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          ادامه خرید
        </Link>
      </div>

      {/* summary */}
      <aside className="h-fit rounded-3xl border border-line bg-cream/60 p-6 lg:sticky lg:top-28">
        <h2 className="text-base font-extrabold text-plum">خلاصه سفارش</h2>

        <div className="mt-5 rounded-2xl bg-white p-4">
          <div className="flex items-center justify-between text-xs text-muted">
            <span>پیشرفت ارسال رایگان</span>
            <span>
              {remaining > 0
                ? `${formatToman(remaining)} مانده`
                : "✓ ارسال رایگان شد"}
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-sand">
            <div
              className="h-full rounded-full bg-gradient-to-l from-gold to-sage transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">تعداد کالا</dt>
            <dd className="font-bold text-charcoal">
              {count.toLocaleString("fa-IR")} عدد
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">جمع کالاها</dt>
            <dd className="font-bold text-charcoal">{formatToman(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">هزینه ارسال</dt>
            <dd
              className={`font-bold ${deliveryFee === 0 ? "text-olive" : "text-charcoal"}`}
            >
              {deliveryFee === 0 ? "رایگان" : formatToman(deliveryFee)}
            </dd>
          </div>
          <div className="flex justify-between border-t border-line pt-3">
            <dt className="font-bold text-plum">مبلغ قابل پرداخت</dt>
            <dd className="text-lg font-black text-wine">
              {formatToman(subtotal + deliveryFee)}
            </dd>
          </div>
        </dl>

        <Link
          href="/checkout"
          className="mt-6 flex h-13 w-full items-center justify-center rounded-full bg-plum text-sm font-bold text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-wine"
        >
          ادامه و تکمیل سفارش
        </Link>
        <p className="mt-3 text-center text-[11px] leading-5 text-muted">
          پرداخت به‌صورت آنلاین یا هنگام تحویل انجام می‌شود.
        </p>
      </aside>
    </div>
  );
}
