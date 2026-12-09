"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FlowerSubscriptionPlanRow } from "@/lib/types";
import { createFlowerSubscriptionOrderAction, type CheckoutState } from "@/actions/subscriptions";
import { Input, Label, Textarea } from "@/components/ui/inputs";
import { formatToman } from "@/lib/utils";

const initialState: CheckoutState = { error: null };

export function SubscriptionOrderForm({
  plan,
}: {
  plan: FlowerSubscriptionPlanRow;
}) {
  const [state, formAction, pending] = useActionState(
    createFlowerSubscriptionOrderAction,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="plan_id" value={plan.id} />
      {state.error ? (
        <p role="alert" className="rounded-xl bg-danger/10 px-4 py-3 text-sm text-danger">
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="subscription-name">نام و نام خانوادگی *</Label>
          <Input id="subscription-name" name="customer_name" required minLength={2} autoComplete="name" />
        </div>
        <div>
          <Label htmlFor="subscription-phone">شماره موبایل *</Label>
          <Input id="subscription-phone" name="customer_phone" required inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="subscription-organization">نام شرکت یا محل تحویل *</Label>
          <Input id="subscription-organization" name="organization" required minLength={2} placeholder="مثلاً: دفتر مرکزی..." />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="subscription-address">نشانی محل تحویل *</Label>
          <Textarea id="subscription-address" name="delivery_address" required minLength={5} rows={3} autoComplete="street-address" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="subscription-notes">توضیحات تکمیلی</Label>
          <Textarea id="subscription-notes" name="notes" rows={3} placeholder="زمان مناسب تحویل یا نکته‌ای درباره فضای کار..." />
        </div>
      </div>
      <div className="rounded-2xl bg-cream p-4">
        <div className="flex items-center justify-between gap-4 text-sm">
          <span className="font-bold text-plum">مبلغ کامل چهار هفته (۴ تحویل)</span>
          <span className="font-black text-wine">{formatToman(plan.price)}</span>
        </div>
        <p className="mt-2 text-[11px] leading-6 text-muted">
          این فرم درخواست اشتراک چهار هفته‌ای را ثبت می‌کند. درگاه پرداخت آنلاین فعال نیست؛ همکاران ما برای هماهنگی پرداخت با شما تماس می‌گیرند.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-12 items-center rounded-full bg-plum px-7 text-sm font-bold text-ivory transition-colors hover:bg-wine disabled:opacity-60"
        >
          {pending ? "در حال ثبت درخواست…" : "ثبت درخواست اشتراک"}
        </button>
        <Link href="/subscriptions" className="text-sm font-medium text-muted hover:text-plum">
          بازگشت به طرح‌ها
        </Link>
      </div>
    </form>
  );
}
