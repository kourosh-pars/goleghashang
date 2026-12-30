import Link from "next/link";
import { Logo } from "@/components/storefront/logo";
import { safeGet } from "@/components/data-unavailable";
import { getCategories } from "@/lib/queries";
import { SITE } from "@/lib/constants";

const QUICK_LINKS = [
  { title: "صفحه اصلی", href: "/" },
  { title: "همه محصولات", href: "/products" },
  { title: "گل شیراز", href: "/gol-shiraz" },
  { title: "گل اشتراکی هفتگی", href: "/subscriptions" },
  { title: "گل سفارشی", href: "/custom" },
  { title: "درباره ما", href: "/about" },
  { title: "تماس با ما", href: "/contact" },
  { title: "قشنگ جان", href: "/blog" },
  { title: "مشاوره رایگان", href: "/contact#consult" },
];

const TRUST_ITEMS = [
  "ضمانت تازگی گل",
  "ارسال سریع در شیراز",
  "پرداخت امن",
  "پشتیبانی ۷ روز هفته",
];

export async function Footer() {
  const { data: categories } = await safeGet(async () =>
    getCategories("flowers"),
  );

  const year = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    year: "numeric",
  }).format(new Date());

  return (
    <footer className="bg-plum-deep text-rose-soft/80">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* brand */}
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-7 text-rose-soft/70">
              گل قشنگ، بوتیک آنلاین گل و گیاه در شیراز است؛ جایی که هر دسته‌گل
              با عشق چیده می‌شود تا زیباترین لحظه‌های زندگی شما را گلباران کند.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                {
                  label: "اینستاگرام",
                  href: SITE.instagram,
                  icon: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.9.2 2.3.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.3.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.9-.4 2.3-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.3.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.9-.2-2.3-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.9.4-2.3.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.3-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.2.8-.4.4-.6.7-.8 1.2-.2.4-.3 1-.4 2.1-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.2.4.4.7.6 1.2.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.2-.8.4-.4.6-.7.8-1.2.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.2-.4-.4-.7-.6-1.2-.8-.4-.2-1-.3-2.1-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a5.4 5.4 0 1 1 0 10.8 5.4 5.4 0 0 1 0-10.8zm0 1.8a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2zm5.6-3.1a1.3 1.3 0 1 1 0 2.5 1.3 1.3 0 0 1 0-2.5z",
                },
                {
                  label: "واتس‌اپ",
                  href: SITE.whatsapp,
                  icon: "M12 2a10 10 0 0 0-8.7 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.5.5c-.2.2-.3.4-.1.7.2.3.9 1.5 2 2.4 1.4 1.2 2.5 1.6 2.9 1.7.3.2.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.2 1c.3.2.5.3.6.4.1.2.1.8-.2 1.4z",
                },
                {
                  label: "تلگرام",
                  href: SITE.telegram,
                  icon: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.7 6.8-1.6 7.6c-.1.5-.4.7-.9.4l-2.4-1.8-1.2 1.1c-.1.1-.2.2-.5.2l.2-2.5 4.5-4.1c.2-.2 0-.3-.3-.1l-5.6 3.5-2.4-.8c-.5-.2-.5-.5.1-.8l9.4-3.6c.4-.2.8.1.7.9z",
                },
              ].filter((s) => Boolean(s.href)).map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-rose/25 text-rose-soft/80 transition-all hover:border-gold hover:text-gold"
                >
                  <svg
                    aria-hidden="true"
                    className="h-4.5 w-4.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d={s.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* quick links */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-ivory">دسترسی سریع</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-rose-soft/70 transition-colors hover:text-gold"
                  >
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* categories */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-ivory">
              گل‌ها و دسته‌بندی‌ها در شیراز
            </h3>
            <ul className="space-y-2.5">
              {(categories ?? []).slice(0, 8).map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/category/${c.slug}`}
                    className="text-sm text-rose-soft/70 transition-colors hover:text-gold"
                  >
                    {c.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-ivory">تماس با ما</h3>
            <ul className="space-y-3.5 text-sm text-rose-soft/70">
              <li className="flex items-start gap-2.5">
                <svg
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.6" />
                </svg>
                {SITE.address}
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path
                    d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
                    strokeLinejoin="round"
                  />
                </svg>
                <span dir="ltr">{SITE.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                {/* <span dir="ltr">{SITE.email}</span> */}
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {TRUST_ITEMS.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-rose/20 px-3 py-1.5 text-[11px] text-rose-soft/70"
                >
                  ✓ {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-rose/10">
        <div className="shell flex flex-col items-center justify-between gap-3 py-5 text-[11px] text-rose-soft/50 md:flex-row">
          <p>© {year} گل قشنگ — تمامی حقوق محفوظ است.</p>
          {/* <p className="flex flex-wrap items-center justify-center gap-1.5">
            ساخته شده با <span className="text-rose">♥</span> و کمی گل ·
            <Link
              href="/developer"
              className="text-rose-soft/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              توسعه‌دهنده: {DEVELOPER.nameFa}
            </Link>
          </p> */}
        </div>
      </div>
    </footer>
  );
}
