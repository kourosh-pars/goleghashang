"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { useCart } from "@/components/providers";
import { createOrderAction, type CheckoutState } from "@/actions/orders";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";
import { formatToman, resolveImageUrl } from "@/lib/utils";
import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  DELIVERY_TIMES,
} from "@/lib/constants";

const initialState: CheckoutState = { error: null };

export function CheckoutContent() {
  const { lines, subtotal } = useCart();
  const [state, formAction, pending] = useActionState(
    createOrderAction,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);
  const payloadRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (payloadRef.current && formRef.current) {
      payloadRef.current.value = JSON.stringify({
        items: lines.map(({ productId, quantity, options }) => ({
          productId,
          quantity,
          options,
        })),
      });
    }
  }, [lines]);

  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;

  if (lines.length === 0) {
    return (
      <div className="grid place-items-center rounded-3xl border border-dashed border-line bg-cream/50 py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-rose-soft/60 text-4xl">
          🌸
        </span>
        <p className="mt-5 text-base font-bold text-plum">
          سبد خرید شما خالی است
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-12 items-center rounded-full bg-plum px-8 text-sm font-bold text-ivory"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      ref={formRef}
      className="grid gap-8 lg:grid-cols-[1fr_22rem]"
    >
      <input ref={payloadRef} type="hidden" name="payload" value="" />

      <div className="space-y-6">
        {state.error ? (
          <div className="rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm font-medium text-danger">
            {state.error}
          </div>
        ) : null}

        {/* customer info */}
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-plum">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-rose-soft text-xs font-black text-wine">
              ۱
            </span>
            اطلاعات سفارش‌دهنده
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="customerName">نام و نام خانوادگی *</Label>
              <Input
                id="customerName"
                name="customerName"
                required
                placeholder="مثلاً: سارا محمدی"
              />
            </div>
            <div>
              <Label htmlFor="customerPhone">شماره موبایل *</Label>
              <Input
                id="customerPhone"
                name="customerPhone"
                required
                inputMode="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              />
            </div>
          </div>
        </section>

        {/* delivery info */}
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-plum">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-rose-soft text-xs font-black text-wine">
              ۲
            </span>
            اطلاعات تحویل
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="deliveryAddress">آدرس تحویل *</Label>
              <Textarea
                id="deliveryAddress"
                name="deliveryAddress"
                required
                rows={3}
                placeholder="شهر، خیابان، کوچه، پلاک و واحد"
              />
            </div>
            <div>
              <Label htmlFor="deliveryDate">تاریخ تحویل</Label>
              <Input id="deliveryDate" name="deliveryDate" type="date" />
            </div>
            <div>
              <Label htmlFor="deliveryTime">بازه زمانی</Label>
              <Select id="deliveryTime" name="deliveryTime" defaultValue="">
                <option value="">انتخاب کنید</option>
                {DELIVERY_TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </section>

        {/* gift info */}
        <section className="rounded-3xl border border-line bg-white p-6 shadow-card">
          <h2 className="flex items-center gap-2 text-base font-extrabold text-plum">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-rose-soft text-xs font-black text-wine">
              ۳
            </span>
            گیرنده هدیه و پیام
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="recipientName">نام گیرنده هدیه</Label>
              <Input
                id="recipientName"
                name="recipientName"
                placeholder="اگر هدیه است، بنویسید"
              />
            </div>
            <div>
              <Label htmlFor="recipientPhone">شماره تماس گیرنده</Label>
              <Input
                id="recipientPhone"
                name="recipientPhone"
                inputMode="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="giftMessage">پیام هدیه</Label>
              <Textarea
                id="giftMessage"
                name="giftMessage"
                rows={2}
                placeholder="پیام شما روی کارت دست‌ساز نوشته می‌شود…"
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="notes">توضیحات سفارش</Label>
              <Textarea
                id="notes"
                name="notes"
                rows={2}
                placeholder="نکته‌ای برای تیم گل قشنگ دارید؟"
              />
            </div>
          </div>
        </section>
      </div>

      {/* order summary */}
      <aside className="h-fit rounded-3xl border border-line bg-cream/60 p-6 lg:sticky lg:top-28">
        <h2 className="text-base font-extrabold text-plum">سفارش شما</h2>
        <ul className="mt-4 max-h-72 space-y-3 overflow-y-auto pe-1">
          {lines.map((line) => (
            <li
              key={line.productId + JSON.stringify(line.options)}
              className="flex items-center gap-3"
            >
              <span className="relative block h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-white">
                {line.image ? (
                  <Image
                    src={resolveImageUrl(line.image)}
                    alt={line.title}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                ) : null}
              </span>
              <span className="flex-1">
                <span className="block truncate text-xs font-bold text-charcoal">
                  {line.title}
                </span>
                <span className="mt-0.5 block text-[10px] text-muted">
                  {line.quantity.toLocaleString("fa-IR")} ×{" "}
                  {formatToman(line.price)}
                </span>
              </span>
              <span className="text-xs font-bold text-wine">
                {formatToman(line.lineTotal)}
              </span>
            </li>
          ))}
        </ul>

        <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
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
            <dt className="font-bold text-plum">مبلغ نهایی</dt>
            <dd className="text-lg font-black text-wine">
              {formatToman(subtotal + deliveryFee)}
            </dd>
          </div>
        </dl>

        <button
          type="submit"
          disabled={pending}
          className="mt-6 flex h-13 w-full items-center justify-center rounded-full bg-plum text-sm font-bold text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-wine disabled:opacity-60"
        >
          {pending ? "در حال ثبت سفارش…" : "ثبت نهایی سفارش"}
        </button>
        <p className="mt-3 text-center text-[11px] leading-5 text-muted">
          با ثبت سفارش، همکاران ما برای هماهنگی پرداخت و تحویل با شما تماس
          می‌گیرند.
        </p>
      </aside>
    </form>
  );
}
