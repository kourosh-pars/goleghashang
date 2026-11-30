"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { faNum } from "@/lib/utils";
import type { CategoryRow } from "@/lib/types";

const SORTS = [
  { value: "newest", label: "جدیدترین" },
  { value: "best_selling", label: "پرفروش‌ترین" },
  { value: "cheapest", label: "ارزان‌ترین" },
  { value: "most_expensive", label: "گران‌ترین" },
  { value: "popular", label: "محبوب‌ترین" },
];

export function CatalogFilters({
  categories,
  occasions,
  current,
}: {
  categories: CategoryRow[];
  occasions: CategoryRow[];
  current: {
    category?: string;
    occasion?: string;
    minPrice?: string;
    maxPrice?: string;
    inStockOnly?: string;
    featured?: string;
    sort?: string;
    q?: string;
  };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [minPrice, setMinPrice] = useState(current.minPrice ?? "");
  const [maxPrice, setMaxPrice] = useState(current.maxPrice ?? "");
  const [open, setOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") params.delete(key);
    else params.set(key, value);
    params.delete("page");
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  const applyPrice = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (minPrice) params.set("minPrice", minPrice);
    else params.delete("minPrice");
    if (maxPrice) params.set("maxPrice", maxPrice);
    else params.delete("maxPrice");
    params.delete("page");
    router.replace(`/products?${params.toString()}`, { scroll: false });
  };

  const clearAll = () => router.replace("/products", { scroll: false });

  const activeFilters = [
    current.category,
    current.occasion,
    current.minPrice,
    current.maxPrice,
    current.inStockOnly,
    current.featured,
  ].filter(Boolean).length;

  const section = "border-b border-line/70 py-5";
  const heading =
    "mb-3 flex items-center justify-between text-sm font-bold text-plum";

  const sortValue = SORTS.some((s) => s.value === current.sort)
    ? (current.sort as string)
    : "newest";

  return (
    <>
      {/* top bar: search + sort + mobile filter toggle (spans the catalog grid) */}
      <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
        <form
          className="flex w-full min-w-0 items-center rounded-full border border-line bg-white px-4 focus-within:border-gold sm:w-auto sm:flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            const q =
              (
                formRef.current?.elements.namedItem(
                  "q",
                ) as HTMLInputElement | null
              )?.value ?? "";
            update("q", q.trim());
          }}
          ref={formRef}
        >
          <svg
            aria-hidden="true"
            className="h-4.5 w-4.5 shrink-0 text-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.2-3.2" strokeLinecap="round" />
          </svg>
          <input
            name="q"
            type="search"
            defaultValue={current.q ?? ""}
            placeholder="جستجو در گل‌ها…"
            className="h-11 w-full bg-transparent px-3 text-sm text-charcoal placeholder:text-muted/70 focus:outline-none"
          />
        </form>

        <div className="relative">
          <select
            aria-label="مرتب‌سازی"
            value={sortValue}
            onChange={(e) => update("sort", e.target.value)}
            className="h-11 cursor-pointer appearance-none rounded-full border border-line bg-white pe-9 ps-4 text-sm font-medium text-charcoal focus:border-gold focus:outline-none"
          >
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute end-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M4 6l4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="ms-auto inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-bold text-plum lg:hidden"
          aria-expanded={open}
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M4 6h16M7 12h10m-7 6h4" strokeLinecap="round" />
          </svg>
          فیلترها
          {activeFilters > 0 ? (
            <span className="grid h-5 w-5 place-items-center rounded-full bg-wine text-[10px] text-ivory">
              {faNum(activeFilters)}
            </span>
          ) : null}
        </button>
      </div>

      {/* filter panel */}
      <aside
        className={`${open ? "block" : "hidden"} lg:block`}
        aria-label="فیلتر محصولات"
      >
        <div className="rounded-3xl border border-line bg-cream/50 p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-extrabold text-plum">فیلترها</h2>
            {activeFilters > 0 ? (
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-bold text-danger hover:underline"
              >
                حذف همه
              </button>
            ) : null}
          </div>

          {current.category || current.occasion ? (
            <div className="mb-4">
              <p className={heading}>فیلترهای فعال</p>
              <div className="flex flex-wrap gap-2">
                {current.category?.split(",").map((slug) => {
                  const c = categories.find((x) => x.slug === slug);
                  if (!c) return null;
                  return (
                    <button
                      key={slug}
                      onClick={() => update("category", null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-rose-soft/60 px-3 py-1.5 text-xs font-bold text-wine hover:bg-rose-soft"
                    >
                      {c.title} ✕
                    </button>
                  );
                })}
                {current.occasion?.split(",").map((slug) => {
                  const c = occasions.find((x) => x.slug === slug);
                  if (!c) return null;
                  return (
                    <button
                      key={slug}
                      onClick={() => update("occasion", null)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-sage/20 px-3 py-1.5 text-xs font-bold text-olive hover:bg-sage/30"
                    >
                      {c.title} ✕
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className={section}>
            <p className={heading}>دسته‌بندی گل‌ها</p>
            <ul className="space-y-0.5">
              {categories.map((c) => (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm text-charcoal/85 transition-colors hover:bg-rose-soft/40">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="category"
                        className="h-4 w-4 accent-wine"
                        checked={current.category === c.slug}
                        onChange={() => update("category", c.slug)}
                      />
                      {c.title}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className={section}>
            <p className={heading}>مناسبت‌ها</p>
            <ul className="space-y-0.5">
              {occasions.map((c) => (
                <li key={c.id}>
                  <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm text-charcoal/85 transition-colors hover:bg-rose-soft/40">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="occasion"
                        className="h-4 w-4 accent-olive"
                        checked={current.occasion === c.slug}
                        onChange={() => update("occasion", c.slug)}
                      />
                      {c.title}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className={section}>
            <p className={heading}>محدوده قیمت (تومان)</p>
            <form onSubmit={applyPrice} className="flex items-center gap-2">
              <label className="sr-only" htmlFor="min-price">
                حداقل قیمت
              </label>
              <input
                id="min-price"
                type="number"
                min={0}
                step={50000}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="از"
                className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm focus:border-gold focus:outline-none"
              />
              <span className="text-muted">–</span>
              <label className="sr-only" htmlFor="max-price">
                حداکثر قیمت
              </label>
              <input
                id="max-price"
                type="number"
                min={0}
                step={50000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="تا"
                className="h-11 w-full rounded-xl border border-line bg-white px-3 text-sm focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-plum text-ivory transition-colors hover:bg-wine"
                aria-label="اعمال بازه قیمت"
              >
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
            </form>
          </div>

          <div className={`${section} !border-b-0 !pb-2`}>
            <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-charcoal/85">
              فقط کالاهای موجود
              <input
                type="checkbox"
                className="h-4.5 w-4.5 accent-wine"
                checked={current.inStockOnly === "1"}
                onChange={(e) =>
                  update("inStockOnly", e.target.checked ? "1" : null)
                }
              />
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-charcoal/85">
              محصولات ویژه
              <input
                type="checkbox"
                className="h-4.5 w-4.5 accent-wine"
                checked={current.featured === "1"}
                onChange={(e) =>
                  update("featured", e.target.checked ? "1" : null)
                }
              />
            </label>
          </div>
        </div>
      </aside>
    </>
  );
}
