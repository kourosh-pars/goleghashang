/** Central brand & store configuration used across the storefront and admin. */

export const SITE = {
  name: "گل قشنگ",
  latinName: "Goleghashang",
  tagline: "گل‌فروشی آنلاین در شیراز",
  description:
    "گل قشنگ؛ گل‌فروشی آنلاین در شیراز برای خرید دسته‌گل، باکس گل، گل ارکیده، گیاه آپارتمانی و گل اشتراکی هفتگی، با طراحی هنری، ضمانت تازگی و ارسال سریع در شیراز.",
  phone: "09177246355",
  mobile: "09177246355",
  email: "",
  address: "شیراز، خیابان قصردشت، تقاطع عفیف‌آباد",
  city: "شیراز",
  province: "فارس",
  country: "IR",
  postalCode: "",
  openingHours: "همه‌روزه، ۸ صبح تا ۱۱ شب",
  instagram: "",
  whatsapp: "",
  telegram: "",
} as const;

/**
 * Primary keyword clusters for Shiraz flower sales.
 * Keep this list focused on terms real customers search for; long-tail
 * variations live in page copy and category descriptions.
 */
export const SEO_KEYWORDS = [
  "گل شیراز",
  "شیراز گل",
  "گل فروشی شیراز",
  "خرید گل در شیراز",
  "ارسال گل در شیراز",
  "گل فروشی آنلاین شیراز",
  "دسته گل شیراز",
  "باکس گل شیراز",
  "گل ارکیده شیراز",
  "گل رز شیراز",
  "گل تولد شیراز",
  "گل عروسی شیراز",
  "گل اشتراکی",
  "اشتراک گل هفتگی",
  "گل اشتراکی دفتر کار",
  "گیاهان آپارتمانی شیراز",
  "قیمت گل در شیراز",
  "گل قشنگ",
] as const;

/** Well-known delivery areas in Shiraz, used on the local landing page. */
export const SHIRAZ_AREAS = [
  "قصردشت",
  "عفیف‌آباد",
  "معالی‌آباد",
  "ستارخان",
  "بلوار زند",
  "چهارراه",
  "ملاصدرا",
  "فلسطین",
  "بلوار رحمت",
  "فرهنگ‌شهر",
  "کوزه‌گری",
  "پودونک",
  "شهرک گلستان",
  "اکبرآباد",
  "ولی‌عصر",
  "حافظیه",
] as const;

/** Author credits, shown in the browser console and on the “not WordPress” pages. */
export const DEVELOPER = {
  name: "Ashkan Sadeghi",
  nameFa: "اشکان صادقی",
  organization: "Kourosh Pars",
  github: "https://github.com/Epic2077",
  email: "epic.2077.uni@gmail.com",
  portfolio: "https://portfolio-ashkan.vercel.app/",
} as const;

export const NAV_ITEMS = [
  { title: "صفحه اصلی", href: "/" },
  { title: "محصولات", href: "/products" },
  { title: "گل شیراز", href: "/gol-shiraz" },
  { title: "گل اشتراکی", href: "/subscriptions" },
  { title: "گل سفارشی", href: "/custom" },
  { title: "تماس با ما", href: "/contact" },
  { title: "درباره ما", href: "/about" },
  { title: "قشنگ جان", href: "/blog" },
] as const;

/** Dropdown groups for the products mega-menu. */
export const MEGA_MENU_GROUPS = [
  {
    key: "flowers",
    title: "دسته‌بندی گل‌ها",
    description: "بر اساس نوع گل و سلیقه شما",
  },
  {
    key: "occasions",
    title: "دسته‌بندی مناسبت‌ها",
    description: "برای هر لحظه، یک گل مناسب",
  },
  {
    key: "products",
    title: "دسته‌بندی محصولات",
    description: "باکس، سبد و هدیه‌های گل",
  },
] as const;

export const MEGA_MENU_SPECIAL = {
  title: "محصولات ویژه",
  href: "/products?featured=1",
  description: "گلچینی از خاص‌ترین و محبوب‌ترین گل‌های ما",
};

export const DELIVERY_FEE = 120_000;
export const FREE_DELIVERY_THRESHOLD = 3_000_000;

/** Automatic label settings — stored in DB, these are fallbacks. */
export const DEFAULT_STORE_SETTINGS = {
  new_product_days: 14,
  free_delivery_threshold: FREE_DELIVERY_THRESHOLD,
  delivery_fee: DELIVERY_FEE,
};

export const ORDER_STATUSES = [
  {
    value: "pending_payment",
    label: "در انتظار پرداخت",
    color: "bg-amber-100 text-amber-800 border-amber-200",
  },
  {
    value: "paid",
    label: "پرداخت شده",
    color: "bg-sky-100 text-sky-800 border-sky-200",
  },
  {
    value: "preparing",
    label: "در حال آماده‌سازی",
    color: "bg-violet-100 text-violet-800 border-violet-200",
  },
  {
    value: "shipped",
    label: "ارسال شده",
    color: "bg-sage/20 text-olive border-sage/40",
  },
  {
    value: "delivered",
    label: "تحویل داده شده",
    color: "bg-emerald-100 text-emerald-800 border-emerald-200",
  },
  {
    value: "cancelled",
    label: "لغو شده",
    color: "bg-rose-100 text-rose-800 border-rose-200",
  },
] as const;

export type OrderStatusValue = (typeof ORDER_STATUSES)[number]["value"];

export function orderStatusLabel(value: string): string {
  return ORDER_STATUSES.find((s) => s.value === value)?.label ?? value;
}

export function orderStatusColor(value: string): string {
  return (
    ORDER_STATUSES.find((s) => s.value === value)?.color ??
    "bg-gray-100 text-gray-800 border-gray-200"
  );
}

export const TAG_BUILTINS = [
  { slug: "new", title: "جدید", type: "automatic", defaultColor: "#9BAA91" },
  {
    slug: "best-seller",
    title: "پرفروش",
    type: "automatic",
    defaultColor: "#C9A45C",
  },
  { slug: "special", title: "ویژه", type: "manual", defaultColor: "#542342" },
  {
    slug: "discounted",
    title: "تخفیف‌دار",
    type: "automatic",
    defaultColor: "#B3545F",
  },
  {
    slug: "out-of-stock",
    title: "ناموجود",
    type: "automatic",
    defaultColor: "#8B8580",
  },
] as const;

export const OPTION_TYPES = [
  { value: "select", label: "انتخابی" },
  { value: "radio", label: "تک‌گزینه‌ای" },
  { value: "checkbox", label: "چندگزینه‌ای" },
] as const;

export const DELIVERY_TIMES = [
  "۹ تا ۱۲",
  "۱۲ تا ۱۵",
  "۱۵ تا ۱۸",
  "۱۸ تا ۲۱",
  "۲۱ تا ۲۳",
] as const;

export const BLOG_CATEGORIES = [
  { slug: "care", title: "نگهداری گل" },
  { slug: "occasions", title: "مناسبت‌ها" },
  { slug: "inspiration", title: "الهام و ایده" },
  { slug: "flowers", title: "دانستنی‌های گل" },
] as const;

/** Design styles offered by the custom flower builder. */
export const CUSTOM_DESIGN_STYLES = [
  {
    slug: "classic",
    title: "کلاسیک و رمانتیک",
    hint: "تقارن، رز و روبان ساتن",
  },
  {
    slug: "modern",
    title: "مدرن و مینیمال",
    hint: "خطوط ساده و شاخه‌های بلند",
  },
  {
    slug: "pastel",
    title: "پاستلی و لطیف",
    hint: "رنگ‌های ملایم و گل‌های پُر",
  },
  {
    slug: "luxury",
    title: "لوکس و باشکوه",
    hint: "گل‌های درشت و ترکیب فراوان",
  },
] as const;

/** Colour themes offered by the custom flower builder. */
export const CUSTOM_DESIGN_PALETTES = [
  {
    slug: "blush",
    title: "صورتی و کرم",
    colors: ["#E8B4C0", "#F2D9D2", "#FFF9F4"],
  },
  {
    slug: "crimson",
    title: "قرمز و شرابی",
    colors: ["#B3202F", "#542342", "#E8B4C0"],
  },
  {
    slug: "ivory",
    title: "سفید و سبز",
    colors: ["#F2ECE2", "#9BAA91", "#737D5B"],
  },
  {
    slug: "violet",
    title: "بنفش و یاسی",
    colors: ["#9B7FB5", "#D8A6B6", "#EBE3F0"],
  },
  {
    slug: "sunset",
    title: "نارنجی و هلویی",
    colors: ["#E58F5A", "#F3C4A6", "#F8E3CE"],
  },
  {
    slug: "mixed",
    title: "ترکیبی و رنگارنگ",
    colors: ["#D8A6B6", "#C9A45C", "#9BAA91", "#B3545F"],
  },
] as const;
