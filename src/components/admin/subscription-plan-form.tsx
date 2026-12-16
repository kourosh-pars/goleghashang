"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import {
  saveFlowerSubscriptionPlanAction,
  type AdminActionState,
} from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/inputs";
import {
  fetchMediaList,
  uploadMediaFile,
  type UploadedMedia,
} from "@/lib/media-client";
import type { FlowerSubscriptionPlanRow } from "@/lib/types";
import { resolveImageUrl } from "@/lib/utils";

const initialState: AdminActionState = { error: null };

export function SubscriptionPlanForm({
  plan,
}: {
  plan?: FlowerSubscriptionPlanRow;
}) {
  const [state, formAction, pending] = useActionState(
    saveFlowerSubscriptionPlanAction,
    initialState,
  );
  const [imagePath, setImagePath] = useState(plan?.image_path ?? "");
  const [media, setMedia] = useState<UploadedMedia[]>([]);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [mediaError, setMediaError] = useState("");
  const uploadRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!mediaOpen) return;
    let cancelled = false;
    fetchMediaList()
      .then((files) => {
        if (!cancelled) setMedia(files);
      })
      .catch((error: unknown) => {
        if (!cancelled)
          setMediaError(
            error instanceof Error
              ? error.message
              : "بارگذاری رسانه‌ها ناموفق بود.",
          );
      });
    return () => {
      cancelled = true;
    };
  }, [mediaOpen]);

  async function uploadImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setMediaError("");
    try {
      const uploaded = await uploadMediaFile(file);
      setImagePath(uploaded.path);
      setMedia((files) => [uploaded, ...files]);
    } catch (error) {
      setMediaError(
        error instanceof Error ? error.message : "بارگذاری تصویر ناموفق بود.",
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <form action={formAction} className="space-y-6">
      {plan ? <input type="hidden" name="id" value={plan.id} /> : null}
      <input type="hidden" name="image_path" value={imagePath} />
      {state.error ? (
        <div
          role="alert"
          className="rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm font-medium text-danger"
        >
          {state.error}
        </div>
      ) : null}
      <section className="grid gap-6 rounded-2xl border border-line bg-white p-6 shadow-card lg:grid-cols-[1fr_19rem]">
        <div className="space-y-4">
          <div>
            <Label htmlFor="plan-title">نام طرح *</Label>
            <Input
              id="plan-title"
              name="title"
              required
              minLength={2}
              defaultValue={plan?.title ?? ""}
              placeholder="مثلاً: چیدمان سبز میز کار"
            />
          </div>
          <div>
            <Label htmlFor="plan-slug">نشانی طرح (اختیاری)</Label>
            <Input
              id="plan-slug"
              name="slug"
              dir="ltr"
              className="text-left"
              defaultValue={plan?.slug ?? ""}
              placeholder="office-green"
            />
          </div>
          <div>
            <Label htmlFor="plan-description">توضیحات طرح *</Label>
            <Textarea
              id="plan-description"
              name="description"
              required
              minLength={5}
              rows={5}
              defaultValue={plan?.description ?? ""}
              placeholder="چه نوع چیدمانی و تجربه‌ای در این طرح ارائه می‌شود؟"
            />
          </div>
          <div>
            <Label htmlFor="plan-benefits">موارد شامل طرح</Label>
            <Textarea
              id="plan-benefits"
              name="benefits"
              rows={6}
              defaultValue={plan?.benefits.join("\n") ?? ""}
              placeholder={
                "هر مورد را در یک خط بنویسید:\nتحویل هفتگی گل تازه\nهماهنگی با فضای دفتر"
              }
            />
            <p className="mt-1.5 text-[11px] text-muted">
              هر خط به‌صورت یک مورد جدا در فهرست طرح نمایش داده می‌شود.
            </p>
          </div>
        </div>

        <aside className="space-y-4">
          <div>
            <Label htmlFor="plan-price">مبلغ کامل چهار هفته (تومان) *</Label>
            <Input
              id="plan-price"
              name="price"
              type="number"
              min={1}
              step={1000}
              required
              defaultValue={plan?.price ?? ""}
              placeholder="مثلاً 12000000"
            />
            <p className="mt-1.5 text-[11px] text-muted">
              این مبلغ برای چهار تحویل هفتگی است.
            </p>
          </div>
          <div>
            <Label htmlFor="plan-order">ترتیب نمایش</Label>
            <Input
              id="plan-order"
              name="display_order"
              type="number"
              min={0}
              step={1}
              defaultValue={plan?.display_order ?? 0}
            />
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-cream">
            <div className="relative aspect-[4/3]">
              {imagePath ? (
                <Image
                  src={resolveImageUrl(imagePath)}
                  alt="تصویر طرح اشتراک"
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              ) : (
                <div
                  className="grid h-full place-items-center text-4xl"
                  aria-hidden="true"
                >
                  🌷
                </div>
              )}
            </div>
            <div className="space-y-2 p-3">
              <button
                type="button"
                onClick={() => {
                  setMediaError("");
                  setMediaOpen(true);
                }}
                className="w-full rounded-full border border-line bg-white px-4 py-2 text-xs font-bold text-plum hover:border-gold"
              >
                انتخاب یا بارگذاری تصویر
              </button>
              {imagePath ? (
                <button
                  type="button"
                  onClick={() => setImagePath("")}
                  className="w-full px-3 py-1 text-[11px] font-bold text-danger"
                >
                  حذف تصویر
                </button>
              ) : null}
            </div>
          </div>
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-xs font-bold text-charcoal">
            انتشار طرح در سایت
            <input
              type="checkbox"
              name="is_published"
              defaultChecked={plan?.is_published ?? true}
              className="h-4.5 w-4.5 accent-wine"
            />
          </label>
        </aside>
      </section>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending} className="h-12 px-10">
          {pending
            ? "در حال ذخیره…"
            : plan
              ? "ذخیره تغییرات"
              : "ایجاد طرح اشتراک"}
        </Button>
        <Link
          href="/admin/subscriptions"
          className="text-sm font-medium text-muted hover:text-plum"
        >
          انصراف
        </Link>
      </div>

      {mediaOpen ? (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-plum-deep/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="انتخاب تصویر طرح"
        >
          <div className="flex max-h-[80dvh] w-full max-w-3xl flex-col rounded-3xl bg-ivory shadow-lift">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 className="text-sm font-black text-plum">کتابخانه رسانه</h2>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => uploadRef.current?.click()}
                  disabled={uploading}
                  className="rounded-full bg-plum px-4 py-2 text-xs font-bold text-ivory hover:bg-wine disabled:opacity-60"
                >
                  {uploading ? "در حال بارگذاری…" : "آپلود تصویر"}
                </button>
                <input
                  ref={uploadRef}
                  type="file"
                  accept="image/*"
                  onChange={uploadImage}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => setMediaOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full bg-cream text-plum hover:bg-rose-soft"
                  aria-label="بستن"
                >
                  ✕
                </button>
              </div>
            </div>
            {mediaError ? (
              <p role="alert" className="px-6 pt-4 text-xs text-danger">
                {mediaError}
              </p>
            ) : null}
            <div className="flex-1 overflow-y-auto p-6">
              {media.length === 0 ? (
                <p className="py-16 text-center text-xs text-muted">
                  هنوز تصویری موجود نیست؛ از دکمه‌ی آپلود تصویر استفاده کنید.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5">
                  {media.map((file) => (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => {
                        setImagePath(file.path);
                        setMediaOpen(false);
                      }}
                      className="group relative aspect-[4/5] overflow-hidden rounded-xl border-2 border-transparent bg-cream hover:border-gold"
                    >
                      <Image
                        src={file.url}
                        alt={file.name}
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </form>
  );
}
