import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const faDigits = "۰۱۲۳۴۵۶۷۸۹";

/** Convert latin digits inside a string/number to Persian digits. */
export function faNum(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => faDigits[Number(d)]);
}

const priceFormatter = new Intl.NumberFormat("fa-IR");

/** Format a price in Toman with Persian digits and separators. */
export function formatPrice(amount: number): string {
  return priceFormatter.format(Math.round(amount));
}

/** Full price string: ۱٬۲۵۰٬۰۰۰ تومان */
export function formatToman(amount: number): string {
  return `${formatPrice(amount)} تومان`;
}

const jalaliFormatter = new Intl.DateTimeFormat("fa-IR", {
  calendar: "persian",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const jalaliShortFormatter = new Intl.DateTimeFormat("fa-IR", {
  calendar: "persian",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Format a date using the Persian (Jalali) calendar. */
export function formatJalali(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return jalaliFormatter.format(d);
}

export function formatJalaliShort(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return jalaliShortFormatter.format(d);
}

/**
 * Slugify a Persian/Latin title: keeps Persian letters, Latin alphanumerics
 * and digits, replaces spaces with dashes.
 */
export function slugifyFa(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Compute the percent discount between price and sale price. */
export function discountPercent(
  price: number,
  salePrice: number | null,
): number | null {
  if (!salePrice || salePrice <= 0 || salePrice >= price) return null;
  return Math.round(((price - salePrice) / price) * 100);
}

/** Effective (currently payable) price. */
export function effectivePrice(product: {
  price: number;
  sale_price: number | null;
}): number {
  const sale = product.sale_price ?? 0;
  return sale > 0 && sale < product.price ? sale : product.price;
}

/** Resolve an image reference (storage path or full URL) to a renderable URL. */
export function resolveImageUrl(
  path: string | null | undefined,
  supabaseUrl?: string,
): string {
  if (!path) return "/images/placeholder.svg";
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("/")
  )
    return path;
  const base = (
    supabaseUrl ??
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    ""
  ).replace(/\/+$/, "");
  return `${base}/storage/v1/object/public/${path}`;
}

export function isNewProduct(
  createdAt: string,
  freshnessDays: number,
): boolean {
  const age = Date.now() - new Date(createdAt).getTime();
  return age >= 0 && age < freshnessDays * 24 * 60 * 60 * 1000;
}

export function timeAgoFa(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "هم‌اکنون";
  if (mins < 60) return faNum(`${mins} دقیقه پیش`);
  const hours = Math.floor(mins / 60);
  if (hours < 24) return faNum(`${hours} ساعت پیش`);
  const days = Math.floor(hours / 24);
  if (days < 30) return faNum(`${days} روز پیش`);
  return formatJalaliShort(d);
}
