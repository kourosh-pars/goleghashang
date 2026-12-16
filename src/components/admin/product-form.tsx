"use client";

import { useActionState, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { saveProductAction, type AdminActionState } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";
import { slugifyFa, resolveImageUrl } from "@/lib/utils";
import {
  fetchMediaList,
  uploadMediaFile,
  type UploadedMedia,
} from "@/lib/media-client";
import type { CategoryRow, TagRow, ProductWithMeta } from "@/lib/types";

interface FormImage {
  storage_path: string;
  alt_text: string;
}

interface FormOption {
  title: string;
  option_type: string;
  required: boolean;
  options: { label: string; price: number }[];
}

const initialState: AdminActionState = { error: null };

export function ProductForm({
  product,
  categories,
  tags,
}: {
  product: ProductWithMeta | null;
  categories: CategoryRow[];
  tags: TagRow[];
}) {
  const groupLabels = {
    flowers: "گل‌ها",
    occasions: "مناسبت‌ها",
    products: "محصولات",
  } as const;
  const [state, formAction, pending] = useActionState(
    saveProductAction,
    initialState,
  );

  const [title, setTitle] = useState(product?.title ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [shortDesc, setShortDesc] = useState(product?.short_description ?? "");
  const [desc, setDesc] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product ? String(product.price) : "");
  const [salePrice, setSalePrice] = useState(
    product?.sale_price ? String(product.sale_price) : "",
  );
  const [stock, setStock] = useState(
    product ? String(product.stock_quantity) : "10",
  );
  const [available, setAvailable] = useState(product?.is_available ?? true);
  const [featured, setFeatured] = useState(product?.is_featured ?? false);
  const [published, setPublished] = useState(product?.is_published ?? true);
  const [override, setOverride] = useState<"" | "true" | "false">(
    product?.best_seller_override === null
      ? ""
      : product?.best_seller_override
        ? "true"
        : "false",
  );
  const [images, setImages] = useState<FormImage[]>(
    product
      ? product.images.map((i) => ({
          storage_path: i.storage_path,
          alt_text: i.alt_text ?? "",
        }))
      : [],
  );
  const [categoryIds, setCategoryIds] = useState<string[]>(
    product?.categories.map((c) => c.id) ?? [],
  );
  const [tagIds, setTagIds] = useState<string[]>(
    product?.tags.map((t) => t.id) ?? [],
  );
  const [options, setOptions] = useState<FormOption[]>(
    product?.options.map((o) => ({
      title: o.title,
      option_type: o.option_type,
      required: o.required,
      options: o.options.map((v) => ({ ...v })),
    })) ?? [],
  );
  const [mediaOpen, setMediaOpen] = useState(false);
  const [pendingPath, setPendingPath] = useState("");

  // Auto-derive the slug from the title until the user edits it manually
  // (state adjustment during render — React-supported pattern).
  if (!slugTouched && slug !== slugifyFa(title)) {
    setSlug(slugifyFa(title));
  }

  const toggleId = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  const payload = useMemo(
    () => ({
      images,
      category_ids: categoryIds,
      tag_ids: tagIds,
      options: options.map((o) => ({
        ...o,
        options: o.options
          .map((v) => ({ label: v.label, price: Number(v.price) || 0 }))
          .filter((v) => v.label.trim().length > 0),
      })),
    }),
    [images, categoryIds, tagIds, options],
  );

  return (
    <form action={formAction} className="space-y-6">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}
      <input
        type="hidden"
        name="images"
        value={JSON.stringify(payload.images)}
      />
      <input
        type="hidden"
        name="category_ids"
        value={JSON.stringify(payload.category_ids)}
      />
      <input
        type="hidden"
        name="tag_ids"
        value={JSON.stringify(payload.tag_ids)}
      />
      <input
        type="hidden"
        name="options"
        value={JSON.stringify(payload.options)}
      />

      {state.error ? (
        <div className="rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm font-medium text-danger">
          {state.error}
        </div>
      ) : null}

      {/* basic info */}
      <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
        <h2 className="mb-5 text-sm font-black text-plum">اطلاعات پایه</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="title">عنوان محصول *</Label>
            <Input
              id="title"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="مثلاً: دسته گل رز هلندی"
            />
          </div>
          <div>
            <Label htmlFor="slug">نشانی (slug)</Label>
            <Input
              id="slug"
              name="slug"
              dir="ltr"
              className="text-left"
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugTouched(true);
              }}
              placeholder="dasteh-gol-roz"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="short_description">توضیح کوتاه</Label>
            <Input
              id="short_description"
              name="short_description"
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              placeholder="یک جمله کوتاه و جذاب برای کارت محصول"
            />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="description">توضیحات کامل</Label>
            <Textarea
              id="description"
              name="description"
              rows={6}
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="داستان محصول، جزئیات، نکات نگهداری… (پاراگراف‌ها را با خط خالی جدا کنید)"
            />
          </div>
        </div>
      </section>

      {/* pricing & stock */}
      <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
        <h2 className="mb-5 text-sm font-black text-plum">قیمت و موجودی</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="price">قیمت (تومان) *</Label>
            <Input
              id="price"
              name="price"
              type="number"
              min={0}
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="1850000"
            />
          </div>
          <div>
            <Label htmlFor="sale_price">قیمت با تخفیف (اختیاری)</Label>
            <Input
              id="sale_price"
              name="sale_price"
              type="number"
              min={0}
              value={salePrice}
              onChange={(e) => setSalePrice(e.target.value)}
              placeholder="1480000"
            />
          </div>
          <div>
            <Label htmlFor="stock_quantity">موجودی</Label>
            <Input
              id="stock_quantity"
              name="stock_quantity"
              type="number"
              min={0}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-5 grid gap-3 rounded-2xl bg-cream/70 p-4 text-sm sm:grid-cols-2">
          <label className="flex cursor-pointer items-center gap-2.5 font-medium text-charcoal">
            <input
              type="checkbox"
              name="is_available"
              checked={available}
              onChange={(e) => setAvailable(e.target.checked)}
              className="h-4 w-4 accent-wine"
            />
            قابل فروش
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 font-medium text-charcoal">
            <input
              type="checkbox"
              name="is_published"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="h-4 w-4 accent-wine"
            />
            منتشر شود
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 font-medium text-charcoal">
            <input
              type="checkbox"
              name="is_featured"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="h-4 w-4 accent-wine"
            />
            محصول ویژه
          </label>
          <div>
            <Label htmlFor="override">برچسب «پرفروش»</Label>
            <Select
              id="override"
              name="best_seller_override"
              value={override}
              onChange={(e) =>
                setOverride(e.target.value as "" | "true" | "false")
              }
            >
              <option value="">خودکار (بر اساس سفارش‌های واقعی)</option>
              <option value="true">همیشه نمایش بده</option>
              <option value="false">هرگز نمایش نده</option>
            </Select>
          </div>
        </div>
      </section>

      {/* images */}
      <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-sm font-black text-plum">تصاویر محصول</h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setMediaOpen(true)}
          >
            انتخاب از کتابخانه رسانه
          </Button>
        </div>
        {images.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line py-8 text-center text-xs text-muted">
            هنوز تصویری اضافه نشده است.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {images.map((img, i) => (
              <div key={i} className="group relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-cream">
                  {img.storage_path ? (
                    <Image
                      src={resolveImageUrl(img.storage_path)}
                      alt={img.alt_text || "تصویر محصول"}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="grid h-full place-items-center text-2xl">
                      🌸
                    </span>
                  )}
                  {i === 0 ? (
                    <span className="absolute top-2 start-2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-plum-deep">
                      اصلی
                    </span>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, x) => x !== i))}
                  className="absolute -top-2 -end-2 grid h-7 w-7 place-items-center rounded-full bg-danger text-xs text-white opacity-0 shadow-card transition-opacity group-hover:opacity-100"
                  aria-label="حذف تصویر"
                >
                  ✕
                </button>
                <input
                  value={img.alt_text}
                  onChange={(e) =>
                    setImages(
                      images.map((x, xi) =>
                        xi === i ? { ...x, alt_text: e.target.value } : x,
                      ),
                    )
                  }
                  placeholder="متن جایگزین"
                  className="mt-2 w-full rounded-lg border border-line bg-cream/50 px-2 py-1.5 text-[11px] focus:border-gold focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}
        <div className="mt-4 flex gap-2">
          <Input
            placeholder="آدرس تصویر (مثلاً /images/products/x.jpg یا media/…) — بعد از انتخاب از کتابخانه خودکار پر می‌شود"
            className="text-xs"
            value={pendingPath}
            onChange={(e) => setPendingPath(e.target.value)}
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (pendingPath.trim()) {
                setImages([
                  ...images,
                  { storage_path: pendingPath.trim(), alt_text: "" },
                ]);
                setPendingPath("");
              }
            }}
          >
            افزودن
          </Button>
        </div>
      </section>

      {/* categories & tags */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
          <h2 className="mb-4 text-sm font-black text-plum">دسته‌بندی‌ها</h2>
          <div className="space-y-4">
            {(Object.keys(groupLabels) as Array<keyof typeof groupLabels>).map(
              (group) => (
                <div key={group}>
                  <p className="mb-2 text-[11px] font-bold text-gold-deep">
                    {groupLabels[group]}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories
                      .filter((c) => c.group === group)
                      .map((c) => {
                        const on = categoryIds.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() =>
                              setCategoryIds(toggleId(categoryIds, c.id))
                            }
                            aria-pressed={on}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              on
                                ? "border-plum bg-plum text-ivory"
                                : "border-line bg-cream/50 text-charcoal hover:border-plum/40"
                            }`}
                          >
                            {c.title}
                          </button>
                        );
                      })}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
          <h2 className="mb-4 text-sm font-black text-plum">برچسب‌ها</h2>
          <p className="mb-3 text-[11px] leading-5 text-muted">
            برچسب‌های خودکار (جدید، پرفروش، تخفیف‌دار، ناموجود) به‌صورت خودکار
            اعمال می‌شوند؛ اینجا فقط برچسب‌های دستی را انتخاب کنید.
          </p>
          <div className="flex flex-wrap gap-2">
            {tags
              .filter((t) => t.type === "manual")
              .map((t) => {
                const on = tagIds.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTagIds(toggleId(tagIds, t.id))}
                    aria-pressed={on}
                    style={
                      on
                        ? {
                            backgroundColor: t.color ?? "#542342",
                            color: "#fff",
                            borderColor: "transparent",
                          }
                        : undefined
                    }
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      on
                        ? ""
                        : "border-line bg-cream/50 text-charcoal hover:border-plum/40"
                    }`}
                  >
                    {t.title}
                  </button>
                );
              })}
          </div>
        </div>
      </section>

      {/* options */}
      <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-black text-plum">گزینه‌های محصول</h2>
            <p className="mt-1 text-[11px] text-muted">
              مثل سایز دسته گل، گلدان، کادوپیچ یا کارت پیام
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setOptions([
                ...options,
                {
                  title: "",
                  option_type: "select",
                  required: false,
                  options: [{ label: "", price: 0 }],
                },
              ])
            }
          >
            + افزودن گزینه
          </Button>
        </div>

        {options.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line py-8 text-center text-xs text-muted">
            این محصول گزینه‌ای ندارد.
          </p>
        ) : (
          <div className="space-y-4">
            {options.map((opt, oi) => (
              <div
                key={oi}
                className="rounded-xl border border-line bg-cream/40 p-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Input
                    placeholder="عنوان گزینه (مثلاً سایز)"
                    value={opt.title}
                    onChange={(e) =>
                      setOptions(
                        options.map((x, xi) =>
                          xi === oi ? { ...x, title: e.target.value } : x,
                        ),
                      )
                    }
                    className="h-10 flex-1"
                  />
                  <Select
                    value={opt.option_type}
                    onChange={(e) =>
                      setOptions(
                        options.map((x, xi) =>
                          xi === oi ? { ...x, option_type: e.target.value } : x,
                        ),
                      )
                    }
                    className="h-10 w-36"
                    aria-label="نوع گزینه"
                  >
                    <option value="select">انتخابی</option>
                    <option value="radio">تک‌گزینه‌ای</option>
                    <option value="checkbox">چندگزینه‌ای</option>
                  </Select>
                  <label className="flex items-center gap-2 text-xs font-medium text-charcoal">
                    <input
                      type="checkbox"
                      checked={opt.required}
                      onChange={(e) =>
                        setOptions(
                          options.map((x, xi) =>
                            xi === oi
                              ? { ...x, required: e.target.checked }
                              : x,
                          ),
                        )
                      }
                      className="h-4 w-4 accent-wine"
                    />
                    اجباری
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setOptions(options.filter((_, xi) => xi !== oi))
                    }
                    className="grid h-9 w-9 place-items-center rounded-full text-danger transition-colors hover:bg-danger/10"
                    aria-label="حذف گزینه"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    >
                      <path
                        d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 13h8l1-13"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>

                <div className="mt-3 space-y-2">
                  {opt.options.map((v, vi) => (
                    <div key={vi} className="flex items-center gap-2">
                      <Input
                        placeholder="مقدار (مثلاً متوسط — ۲۰ شاخه)"
                        value={v.label}
                        onChange={(e) =>
                          setOptions(
                            options.map((x, xi) =>
                              xi === oi
                                ? {
                                    ...x,
                                    options: x.options.map((y, yi) =>
                                      yi === vi
                                        ? { ...y, label: e.target.value }
                                        : y,
                                    ),
                                  }
                                : x,
                            ),
                          )
                        }
                        className="h-10 flex-1"
                      />
                      <div className="relative w-36">
                        <Input
                          type="number"
                          min={0}
                          value={String(v.price)}
                          onChange={(e) =>
                            setOptions(
                              options.map((x, xi) =>
                                xi === oi
                                  ? {
                                      ...x,
                                      options: x.options.map((y, yi) =>
                                        yi === vi
                                          ? {
                                              ...y,
                                              price:
                                                Number(e.target.value) || 0,
                                            }
                                          : y,
                                      ),
                                    }
                                  : x,
                              ),
                            )
                          }
                          className="h-10 pe-10"
                          aria-label="افزایش قیمت"
                        />
                        <span className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 text-[10px] text-muted">
                          تومان
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setOptions(
                            options.map((x, xi) =>
                              xi === oi
                                ? {
                                    ...x,
                                    options: x.options.filter(
                                      (_, yi) => yi !== vi,
                                    ),
                                  }
                                : x,
                            ),
                          )
                        }
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-danger transition-colors hover:bg-danger/10"
                        aria-label="حذف مقدار"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setOptions(
                        options.map((x, xi) =>
                          xi === oi
                            ? {
                                ...x,
                                options: [
                                  ...x.options,
                                  { label: "", price: 0 },
                                ],
                              }
                            : x,
                        ),
                      )
                    }
                    className="text-xs font-bold text-gold-deep hover:text-wine"
                  >
                    + افزودن مقدار
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* actions */}
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending} className="h-12 px-10">
          {pending
            ? "در حال ذخیره…"
            : product
              ? "ذخیره تغییرات"
              : "ایجاد محصول"}
        </Button>
        <Link
          href="/admin/products"
          className="text-sm font-medium text-muted transition-colors hover:text-plum"
        >
          انصراف
        </Link>
      </div>

      {mediaOpen ? (
        <MediaPicker
          onClose={() => setMediaOpen(false)}
          onPick={(path) => {
            setImages([...images, { storage_path: path, alt_text: "" }]);
            setMediaOpen(false);
          }}
        />
      ) : null}
    </form>
  );
}

/** Modal media library picker with upload. */
function MediaPicker({
  onClose,
  onPick,
}: {
  onClose: () => void;
  onPick: (path: string) => void;
}) {
  const [files, setFiles] = useState<UploadedMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchMediaList()
      .then((list) => {
        if (!cancelled) setFiles(list);
      })
      .catch((err: unknown) => {
        if (!cancelled)
          setError(
            err instanceof Error
              ? err.message
              : "بارگذاری رسانه‌ها ناموفق بود.",
          );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const uploaded = await uploadMediaFile(file);
      setFiles((prev) => [uploaded, ...prev]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "بارگذاری تصویر ناموفق بود.",
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-plum-deep/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="کتابخانه رسانه"
    >
      <div className="flex max-h-[80dvh] w-full max-w-3xl flex-col rounded-3xl bg-ivory shadow-lift">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h3 className="text-sm font-black text-plum">کتابخانه رسانه</h3>
          <div className="flex items-center gap-3">
            <label className="cursor-pointer rounded-full bg-plum px-4 py-2 text-xs font-bold text-ivory transition-colors hover:bg-wine">
              {uploading ? "در حال بارگذاری…" : "آپلود تصویر"}
              <input
                type="file"
                accept="image/*"
                onChange={upload}
                className="hidden"
                disabled={uploading}
              />
            </label>
            <button
              type="button"
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-full bg-cream text-plum hover:bg-rose-soft"
              aria-label="بستن"
            >
              ✕
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {error ? (
            <p
              role="alert"
              className="mb-4 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-xs font-medium text-danger"
            >
              {error}
            </p>
          ) : null}
          {loading ? (
            <p className="py-16 text-center text-xs text-muted">
              در حال بارگذاری…
            </p>
          ) : files.length === 0 ? (
            <p className="py-16 text-center text-xs text-muted">
              هنوز فایلی آپلود نشده است.
            </p>
          ) : (
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5">
              {files.map((f) => (
                <button
                  key={f.path}
                  type="button"
                  onClick={() => onPick(f.path)}
                  className="group relative aspect-[4/5] overflow-hidden rounded-xl border-2 border-transparent bg-cream transition-all hover:border-gold"
                >
                  <Image
                    src={f.url}
                    alt={f.name}
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                  <span className="absolute inset-x-0 bottom-0 truncate bg-plum/70 px-2 py-1 text-[10px] text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                    انتخاب
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
