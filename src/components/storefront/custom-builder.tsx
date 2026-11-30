"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useMemo, useRef, useState } from "react";
import {
  createCustomOrderAction,
  type CustomOrderState,
} from "@/actions/custom-builder";
import {
  CUSTOM_DESIGN_PALETTES,
  CUSTOM_DESIGN_STYLES,
  DELIVERY_TIMES,
} from "@/lib/constants";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";
import { faNum, formatToman, resolveImageUrl } from "@/lib/utils";
import type { CustomArrangementRow, CustomFlowerRow } from "@/lib/types";

const STEPS = ["چیدمان", "گل‌ها", "طراحی", "اطلاعات"] as const;

const initialState: CustomOrderState = { error: null };

interface CustomBuilderProps {
  arrangements: CustomArrangementRow[];
  flowers: CustomFlowerRow[];
  deliveryFee: number;
  freeDeliveryThreshold: number;
}

export function CustomBuilder({
  arrangements,
  flowers,
  deliveryFee,
  freeDeliveryThreshold,
}: CustomBuilderProps) {
  const [step, setStep] = useState(0);
  const [arrangementId, setArrangementId] = useState(
    arrangements[0]?.id ?? "",
  );
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [styleTitle, setStyleTitle] = useState<string>(
    CUSTOM_DESIGN_STYLES[0].title,
  );
  const [paletteTitle, setPaletteTitle] = useState<string>(
    CUSTOM_DESIGN_PALETTES[0].title,
  );
  const [description, setDescription] = useState("");
  const [state, formAction, pending] = useActionState(
    createCustomOrderAction,
    initialState,
  );
  const topRef = useRef<HTMLDivElement>(null);

  const arrangement =
    arrangements.find((a) => a.id === arrangementId) ?? arrangements[0] ?? null;
  const maxStems = arrangement?.max_stems ?? 0;

  const selectedFlowers = useMemo(
    () =>
      flowers
        .map((f) => ({ ...f, quantity: quantities[f.id] ?? 0 }))
        .filter((f) => f.quantity > 0),
    [flowers, quantities],
  );
  const stems = selectedFlowers.reduce((n, f) => n + f.quantity, 0);
  const flowersTotal = selectedFlowers.reduce(
    (n, f) => n + f.price_per_stem * f.quantity,
    0,
  );
  const subtotal = (arrangement?.base_price ?? 0) + flowersTotal;
  const shipping =
    subtotal > 0 && subtotal < freeDeliveryThreshold ? deliveryFee : 0;

  const payload = JSON.stringify({
    arrangementId,
    flowers: selectedFlowers.map((f) => ({
      flowerId: f.id,
      quantity: f.quantity,
    })),
    style: styleTitle,
    palette: paletteTitle,
    description,
  });

  const goTo = (next: number) => {
    setStep(Math.min(STEPS.length - 1, Math.max(0, next)));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const canContinue = step === 0 ? Boolean(arrangement) : step === 1 ? stems > 0 : true;

  const chooseArrangement = (next: CustomArrangementRow) => {
    setArrangementId(next.id);
    // Keep the design valid if the new arrangement holds fewer stems.
    setQuantities((prev) => {
      let remaining = next.max_stems;
      const clamped: Record<string, number> = {};
      for (const flower of flowers) {
        const qty = Math.min(prev[flower.id] ?? 0, remaining);
        if (qty > 0) clamped[flower.id] = qty;
        remaining -= qty;
      }
      return clamped;
    });
  };

  const setFlowerQty = (flower: CustomFlowerRow, next: number) => {
    setQuantities((prev) => {
      const others = Object.entries(prev).reduce(
        (sum, [id, qty]) => (id === flower.id ? sum : sum + qty),
        0,
      );
      const cap = Math.max(0, Math.min(flower.max_stems, maxStems - others));
      return {
        ...prev,
        [flower.id]: Math.min(cap, Math.max(0, Math.round(next))),
      };
    });
  };

  if (!arrangement) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-cream/50 px-6 py-16 text-center">
        <span className="text-4xl">🌷</span>
        <p className="mt-4 text-sm font-bold text-plum">
          طراحی اختصاصی فعلاً در دسترس نیست
        </p>
        <p className="mt-1.5 text-xs text-muted">
          به‌زودی می‌توانید گل دلخواه خودتان را بسازید.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex h-11 items-center rounded-full bg-plum px-6 text-sm font-bold text-ivory"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-0">
      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div ref={topRef} className="scroll-mt-28">
          {/* progress */}
          <ol className="grid grid-cols-4 gap-2">
            {STEPS.map((label, i) => {
              const active = i === step;
              const done = i < step;
              return (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    disabled={i > step}
                    aria-current={active ? "step" : undefined}
                    className={`flex w-full flex-col items-center gap-1.5 rounded-2xl border px-1 py-2.5 transition-colors ${
                      active
                        ? "border-plum bg-plum/5"
                        : done
                          ? "border-sage/50 bg-sage/10 hover:border-sage"
                          : "border-line bg-white/60"
                    } ${i > step ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <span
                      className={`grid h-7 w-7 place-items-center rounded-full text-xs font-black ${
                        active
                          ? "bg-plum text-ivory"
                          : done
                            ? "bg-sage text-plum"
                            : "bg-cream text-muted"
                      }`}
                    >
                      {done ? "✓" : faNum(i + 1)}
                    </span>
                    <span
                      className={`text-[10px] font-bold sm:text-xs ${active ? "text-plum" : "text-muted"}`}
                    >
                      {label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-6">
            {step === 0 ? (
              <section aria-labelledby="step-arrangement">
                <StepTitle
                  id="step-arrangement"
                  number={1}
                  title="چیدمانت را انتخاب کن"
                  hint="دسته‌گل کلاسیک یا باکس ماندگار؟"
                />
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {arrangements.map((a, index) => {
                    const active = a.id === arrangementId;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => chooseArrangement(a)}
                        aria-pressed={active}
                        className={`group overflow-hidden rounded-2xl border text-start transition-all ${
                          active
                            ? "border-plum bg-plum/[0.03] shadow-card"
                            : "border-line bg-white hover:-translate-y-0.5 hover:border-rose hover:shadow-card"
                        }`}
                      >
                        <span className="relative block aspect-[4/3] w-full overflow-hidden bg-cream">
                          {a.image_path ? (
                            <Image
                              src={resolveImageUrl(a.image_path)}
                              alt={a.title}
                              fill
                              sizes="(min-width: 640px) 40vw, 90vw"
                              loading={index === 0 ? "eager" : "lazy"}
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          ) : null}
                          <span
                            className={`absolute end-3 top-3 grid h-6 w-6 place-items-center rounded-full border-2 border-white text-[11px] font-black text-ivory ${
                              active ? "bg-plum" : "bg-plum/20"
                            }`}
                          >
                            {active ? "✓" : ""}
                          </span>
                        </span>
                        <span className="block p-4">
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-sm font-extrabold text-plum">
                              {a.title}
                            </span>
                            <span className="shrink-0 rounded-full bg-rose-soft px-2 py-0.5 text-[10px] font-bold text-wine">
                              تا {faNum(a.max_stems)} شاخه
                            </span>
                          </span>
                          {a.description ? (
                            <span className="mt-1.5 block text-xs leading-6 text-muted">
                              {a.description}
                            </span>
                          ) : null}
                          <span className="mt-2 block text-xs font-bold text-wine">
                            پایه {formatToman(a.base_price)}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ) : null}

            {step === 1 ? (
              <section aria-labelledby="step-flowers">
                <StepTitle
                  id="step-flowers"
                  number={2}
                  title="گل‌هایت را بچین"
                  hint={`تا ${faNum(maxStems)} شاخه جا دارد؛ تعداد هر گل را انتخاب کن.`}
                />
                <p className="mt-3 flex items-center gap-2 rounded-xl bg-cream/70 px-4 py-2.5 text-xs text-charcoal/80">
                  <span className="text-gold-deep">✦</span>
                  انتخاب‌شده: {faNum(stems)} از {faNum(maxStems)} شاخه
                  {stems > 0
                    ? ` · ${formatToman(flowersTotal)} گل`
                    : " · هنوز گلی انتخاب نکردی"}
                </p>
                <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
                  {flowers.map((f) => {
                    const qty = quantities[f.id] ?? 0;
                    const atCap = stems >= maxStems;
                    return (
                      <li
                        key={f.id}
                        className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-colors ${
                          qty > 0
                            ? "border-rose shadow-card"
                            : "border-line hover:border-rose/60"
                        }`}
                      >
                        <span className="relative block aspect-square w-full overflow-hidden bg-cream">
                          {f.image_path ? (
                            <Image
                              src={resolveImageUrl(f.image_path)}
                              alt={f.title}
                              fill
                              sizes="(min-width: 768px) 180px, 45vw"
                              className="object-cover"
                            />
                          ) : (
                            <span className="grid h-full w-full place-items-center text-3xl">
                              🌸
                            </span>
                          )}
                          {f.color_hex ? (
                            <span
                              aria-hidden="true"
                              className="absolute end-2 top-2 h-4 w-4 rounded-full border-2 border-white shadow"
                              style={{ background: f.color_hex }}
                            />
                          ) : null}
                          {qty > 0 ? (
                            <span className="absolute start-2 top-2 rounded-full bg-plum px-2 py-0.5 text-[10px] font-bold text-ivory">
                              {faNum(qty)} شاخه
                            </span>
                          ) : null}
                        </span>
                        <span className="flex flex-1 flex-col gap-2 p-3">
                          <span className="text-xs font-bold text-charcoal">
                            {f.title}
                          </span>
                          <span className="text-[11px] text-muted">
                            {formatToman(f.price_per_stem)} / شاخه
                          </span>
                          <span className="mt-auto flex items-center justify-between gap-2 pt-1">
                            <button
                              type="button"
                              onClick={() => setFlowerQty(f, qty - 1)}
                              disabled={qty === 0}
                              aria-label={`کاهش ${f.title}`}
                              className="grid h-8 w-8 place-items-center rounded-full border border-line text-plum transition-colors hover:border-plum disabled:opacity-40"
                            >
                              −
                            </button>
                            <span className="min-w-6 text-center text-sm font-black text-plum">
                              {faNum(qty)}
                            </span>
                            <button
                              type="button"
                              onClick={() => setFlowerQty(f, qty + 1)}
                              disabled={atCap || qty >= f.max_stems}
                              aria-label={`افزایش ${f.title}`}
                              className="grid h-8 w-8 place-items-center rounded-full bg-plum text-ivory transition-colors hover:bg-wine disabled:bg-line disabled:text-muted"
                            >
                              +
                            </button>
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
                {flowers.length === 0 ? (
                  <p className="mt-4 rounded-2xl border border-dashed border-line bg-white/60 px-4 py-8 text-center text-xs text-muted">
                    فعلاً گلی برای انتخاب موجود نیست. لطفاً بعداً دوباره سر
                    بزنید.
                  </p>
                ) : null}
              </section>
            ) : null}

            {step === 2 ? (
              <section aria-labelledby="step-design">
                <StepTitle
                  id="step-design"
                  number={3}
                  title="طراحیت را شکل بده"
                  hint="سبک و رنگ‌بندی را انتخاب کن و اگر نکته‌ای داری بنویس."
                />

                <div className="mt-5">
                  <p className="mb-2 text-sm font-bold text-plum">سبک طراحی</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {CUSTOM_DESIGN_STYLES.map((s) => {
                      const active = s.title === styleTitle;
                      return (
                        <button
                          key={s.slug}
                          type="button"
                          onClick={() => setStyleTitle(s.title)}
                          aria-pressed={active}
                          className={`rounded-2xl border px-4 py-3 text-start transition-all ${
                            active
                              ? "border-plum bg-plum/5 shadow-card"
                              : "border-line bg-white hover:border-rose"
                          }`}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-plum">
                              {s.title}
                            </span>
                            {active ? (
                              <span className="text-xs font-black text-wine">
                                ✓
                              </span>
                            ) : null}
                          </span>
                          <span className="mt-1 block text-[11px] leading-5 text-muted">
                            {s.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mb-2 text-sm font-bold text-plum">رنگ‌بندی</p>
                  <div className="flex flex-wrap gap-2">
                    {CUSTOM_DESIGN_PALETTES.map((p) => {
                      const active = p.title === paletteTitle;
                      return (
                        <button
                          key={p.slug}
                          type="button"
                          onClick={() => setPaletteTitle(p.title)}
                          aria-pressed={active}
                          className={`flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold transition-all ${
                            active
                              ? "border-plum bg-plum/5 text-plum"
                              : "border-line bg-white text-charcoal/80 hover:border-rose"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="flex items-center gap-0.5"
                          >
                            {p.colors.map((color) => (
                              <span
                                key={color}
                                className="h-3.5 w-3.5 rounded-full border border-white shadow-sm"
                                style={{ background: color }}
                              />
                            ))}
                          </span>
                          {p.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <Label htmlFor="design-description">
                    توضیحات طراحی{" "}
                    <span className="font-normal text-muted">(اختیاری)</span>
                  </Label>
                  <Textarea
                    id="design-description"
                    rows={4}
                    maxLength={600}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="مثلاً: برای تولد مادرم می‌خواهم ترکیبی از رز صورتی و سفید باشد، گل قرمز دوست ندارم…"
                  />
                  <p className="mt-1.5 text-[11px] text-muted">
                    {faNum(description.length)} از ۶۰۰ حرف
                  </p>
                </div>
              </section>
            ) : null}

            {step === 3 ? (
              <section aria-labelledby="step-details">
                <StepTitle
                  id="step-details"
                  number={4}
                  title="اطلاعات سفارش"
                  hint="تا با شما برای هماهنگی تحویل تماس بگیریم."
                />
                <form action={formAction} className="mt-4 space-y-5">
                  <input type="hidden" name="payload" value={payload} />

                  {state.error ? (
                    <div
                      role="alert"
                      className="rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm font-medium text-danger"
                    >
                      {state.error}
                    </div>
                  ) : null}

                  <fieldset className="rounded-2xl border border-line bg-white p-5 shadow-card">
                    <legend className="px-2 text-xs font-bold text-gold-deep">
                      سفارش‌دهنده
                    </legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="customerName">نام و نام خانوادگی *</Label>
                        <Input
                          id="customerName"
                          name="customerName"
                          required
                          autoComplete="name"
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
                          autoComplete="tel"
                          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        />
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className="rounded-2xl border border-line bg-white p-5 shadow-card">
                    <legend className="px-2 text-xs font-bold text-gold-deep">
                      تحویل
                    </legend>
                    <div className="grid gap-4 sm:grid-cols-2">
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
                        <Select
                          id="deliveryTime"
                          name="deliveryTime"
                          defaultValue=""
                        >
                          <option value="">انتخاب کنید</option>
                          {DELIVERY_TIMES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </Select>
                      </div>
                    </div>
                  </fieldset>

                  <fieldset className="rounded-2xl border border-line bg-white p-5 shadow-card">
                    <legend className="px-2 text-xs font-bold text-gold-deep">
                      گیرنده هدیه
                    </legend>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <Label htmlFor="recipientName">نام گیرنده</Label>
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
                        <Label htmlFor="giftMessage">پیام کارت هدیه</Label>
                        <Textarea
                          id="giftMessage"
                          name="giftMessage"
                          rows={2}
                          placeholder="پیام شما روی کارت دست‌ساز نوشته می‌شود…"
                        />
                      </div>
                    </div>
                  </fieldset>

                  <button
                    type="submit"
                    disabled={pending}
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-plum text-sm font-bold text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-wine disabled:cursor-wait disabled:opacity-60"
                  >
                    {pending ? (
                      "در حال ثبت سفارش…"
                    ) : (
                      <>
                        ثبت سفارش اختصاصی · {formatToman(subtotal + shipping)}
                      </>
                    )}
                  </button>
                  <p className="text-center text-[11px] leading-5 text-muted">
                    با ثبت سفارش، همکاران ما برای هماهنگی پرداخت و تحویل با شما
                    تماس می‌گیرند.
                  </p>
                </form>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => goTo(2)}
                    className="text-xs font-bold text-muted transition-colors hover:text-plum"
                  >
                    ← بازگشت به طراحی
                  </button>
                </div>
              </section>
            ) : null}
          </div>

          {step < 3 ? (
            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 0}
                className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm font-bold text-charcoal/80 transition-colors hover:border-plum hover:text-plum disabled:opacity-40"
              >
                مرحله قبل
              </button>
              <button
                type="button"
                onClick={() => goTo(step + 1)}
                disabled={!canContinue}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-plum px-7 text-sm font-bold text-ivory shadow-card transition-all hover:-translate-y-px hover:bg-wine disabled:pointer-events-none disabled:opacity-50"
              >
                ادامه
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 rotate-180"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M6 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          ) : null}

          {step === 1 && stems === 0 ? (
            <p className="mt-3 text-xs text-muted">
              برای ادامه، حداقل یک شاخه گل انتخاب کن.
            </p>
          ) : null}
        </div>

        <aside className="hidden h-fit rounded-3xl border border-line bg-cream/60 p-5 lg:sticky lg:top-28 lg:block">
          <Summary
            arrangement={arrangement}
            selectedFlowers={selectedFlowers}
            stems={stems}
            styleTitle={styleTitle}
            paletteTitle={paletteTitle}
            subtotal={subtotal}
            shipping={shipping}
            deliveryFee={deliveryFee}
            freeDeliveryThreshold={freeDeliveryThreshold}
          />
        </aside>
      </div>

      {/* mobile live price */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 backdrop-blur lg:hidden">
        <div className="shell flex items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] text-muted">
              {arrangement.title} · {faNum(stems)} شاخه
            </p>
            <p className="text-sm font-black text-wine">{formatToman(subtotal)}</p>
          </div>
          <span className="shrink-0 rounded-full bg-rose-soft px-3 py-1.5 text-[11px] font-bold text-wine">
            مرحله {faNum(step + 1)} از ۴
          </span>
        </div>
      </div>
    </div>
  );
}

function StepTitle({
  id,
  number,
  title,
  hint,
}: {
  id: string;
  number: number;
  title: string;
  hint: string;
}) {
  return (
    <div>
      <h2 id={id} className="flex items-center gap-2 text-lg font-extrabold text-plum">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-rose-soft text-xs font-black text-wine">
          {faNum(number)}
        </span>
        {title}
      </h2>
      <p className="mt-2 text-xs leading-6 text-muted">{hint}</p>
    </div>
  );
}

function Summary({
  arrangement,
  selectedFlowers,
  stems,
  styleTitle,
  paletteTitle,
  subtotal,
  shipping,
  deliveryFee,
  freeDeliveryThreshold,
}: {
  arrangement: CustomArrangementRow;
  selectedFlowers: (CustomFlowerRow & { quantity: number })[];
  stems: number;
  styleTitle: string;
  paletteTitle: string;
  subtotal: number;
  shipping: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
}) {
  return (
    <>
      <h2 className="text-sm font-extrabold text-plum">خلاصه طراحی تو</h2>
      <div className="mt-4 flex items-center gap-3">
        <span className="relative block h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-white">
          {arrangement.image_path ? (
            <Image
              src={resolveImageUrl(arrangement.image_path)}
              alt={arrangement.title}
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : null}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-charcoal">
            {arrangement.title}
          </p>
          <p className="mt-0.5 text-[11px] text-muted">
            {faNum(stems)} شاخه · {faNum(selectedFlowers.length)} نوع گل
          </p>
        </div>
      </div>

      {selectedFlowers.length > 0 ? (
        <ul className="mt-4 space-y-2 border-t border-line pt-4">
          {selectedFlowers.map((f) => (
            <li
              key={f.id}
              className="flex items-center justify-between gap-2 text-[11px]"
            >
              <span className="flex min-w-0 items-center gap-1.5 text-charcoal/85">
                {f.color_hex ? (
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ background: f.color_hex }}
                  />
                ) : null}
                <span className="truncate">{f.title}</span>
              </span>
              <span className="shrink-0 text-muted">
                {faNum(f.quantity)} × {formatToman(f.price_per_stem)}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-line bg-white/60 px-3 py-4 text-center text-[11px] text-muted">
          هنوز گلی انتخاب نکردی
        </p>
      )}

      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-[11px]">
        <div className="flex justify-between gap-2">
          <dt className="text-muted">طرح</dt>
          <dd className="font-bold text-charcoal">{styleTitle}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-muted">رنگ‌بندی</dt>
          <dd className="font-bold text-charcoal">{paletteTitle}</dd>
        </div>
      </dl>

      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-xs">
        <div className="flex justify-between">
          <dt className="text-muted">پایه چیدمان</dt>
          <dd className="font-bold text-charcoal">
            {formatToman(arrangement.base_price)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">گل‌ها</dt>
          <dd className="font-bold text-charcoal">
            {formatToman(subtotal - arrangement.base_price)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">ارسال</dt>
          <dd className={`font-bold ${shipping === 0 ? "text-olive" : "text-charcoal"}`}>
            {subtotal === 0
              ? "—"
              : shipping === 0
                ? "رایگان"
                : formatToman(shipping)}
          </dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3">
          <dt className="font-bold text-plum">مجموع</dt>
          <dd className="text-base font-black text-wine">
            {formatToman(subtotal + shipping)}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-[10px] leading-5 text-muted">
        {shipping === 0 && subtotal > 0
          ? "ارسال این سفارش رایگان است."
          : `هزینه ارسال ${formatToman(deliveryFee)}؛ برای سفارش‌های بالای ${formatToman(
              freeDeliveryThreshold,
            )} ارسال رایگان می‌شود.`}
      </p>
    </>
  );
}
