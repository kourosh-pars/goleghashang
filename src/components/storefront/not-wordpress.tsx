import Link from "next/link";
import { DEVELOPER } from "@/lib/constants";

const FEATURES = [
  {
    icon: "⚡",
    title: "سریع",
    text: "رندری سمت سرور با Next.js؛ بدون ده‌ها افزونه که سایت را کند کنند.",
  },
  {
    icon: "🛡️",
    title: "امن",
    text: "بدون پنل وردپرس و فایل wp-config؛ مدیریت با Supabase Auth و قوانین RLS.",
  },
  {
    icon: "☁️",
    title: "پایدار",
    text: "Next.js + Supabase؛ مقیاس‌پذیر، به‌روز و بدون دردسر آپدیت افزونه‌ها.",
  },
];

/**
 * Fun landing page for the classic WordPress probe URLs
 * (/wp-admin, /wp-login, /wp-config) — explains the real stack and credits the author.
 */
export function NotWordPressPage({ path }: { path: string }) {
  return (
    <div className="relative overflow-hidden bg-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 -top-20 h-72 w-72 rounded-full bg-rose/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 bottom-0 h-80 w-80 rounded-full bg-sage/20 blur-3xl"
      />

      <div className="shell relative py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-[2rem] rounded-tl-[0.8rem] border border-line bg-white p-7 shadow-soft md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span
                className="rounded-full border border-line bg-cream px-3 py-1.5 font-mono text-[11px] font-bold text-charcoal/80"
                dir="ltr"
              >
                {path}
              </span>
              <div className="relative grid h-16 w-16 place-items-center rounded-2xl bg-plum text-2xl font-black text-gold shadow-card">
                W
                <span className="absolute inset-0 grid place-items-center">
                  <span className="h-1.5 w-20 -rotate-45 rounded-full bg-danger shadow" />
                </span>
              </div>
            </div>

            <h1 className="mt-6 text-2xl font-black leading-snug text-plum md:text-4xl">
              نه بابا! اینجا وردپرس نیست 😄
            </h1>
            <p className="mt-4 text-sm leading-8 text-muted md:text-base md:leading-9">
              این سایت با <b className="text-plum">Next.js</b> و{" "}
              <b className="text-plum">Supabase</b> ساخته شده؛ سریع، پایدار و
              امن. نه خبری از پنل وردپرس هست، نه <code>wp-config.php</code> و نه
              صف افزونه‌های عجیب. اگر دنبال <code>/wp-admin</code> آمده‌اید،
              خوشحالیم که کنجکاوید — اما اینجا مسیر اشتباهی است!
            </p>

            <div
              className="mt-6 overflow-x-auto rounded-2xl bg-plum-deep p-5 font-mono text-[11px] leading-7 text-rose-soft/85 shadow-card md:text-xs"
              dir="ltr"
            >
              <p>
                <span className="text-gold">$</span> wp core version
              </p>
              <p className="text-rose-soft/50">
                bash: wp: command not found
              </p>
              <p className="mt-1">
                <span className="text-gold">$</span> cat wp-config.php
              </p>
              <p className="text-rose-soft/50">
                cat: wp-config.php: No such file or directory
              </p>
              <p className="mt-1">
                <span className="text-gold">$</span> npm run build && supabase
                status
              </p>
              <p className="text-sage">
                ✓ Built with Next.js + Supabase — not WordPress 😉
              </p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-line bg-cream/50 p-4"
                >
                  <span className="text-xl">{feature.icon}</span>
                  <p className="mt-2 text-sm font-extrabold text-plum">
                    {feature.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-6 text-muted">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* author credits */}
          <div className="mt-5 rounded-[1.6rem] border border-gold/40 bg-gradient-to-l from-cream to-white p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-plum text-lg font-black text-gold shadow-card">
                  A
                </span>
                <div>
                  <p className="text-[11px] font-bold text-gold-deep">
                    پشت این سایت
                  </p>
                  <p className="mt-0.5 text-base font-black text-plum">
                    {DEVELOPER.name}
                    <span className="ms-2 text-xs font-medium text-muted">
                      · {DEVELOPER.organization}
                    </span>
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-sage/20 px-3 py-1.5 text-[11px] font-bold text-olive">
                Next.js · Supabase
              </span>
            </div>

            <ul className="mt-5 grid gap-2.5 text-xs text-charcoal/85">
              <li className="flex items-center gap-2">
                <span aria-hidden="true">🏢</span>
                <span className="text-muted">سازمان:</span>
                <span className="font-bold">{DEVELOPER.organization}</span>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">💻</span>
                <span className="text-muted">GitHub:</span>
                <a
                  href={DEVELOPER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-wine underline-offset-4 hover:underline"
                  dir="ltr"
                >
                  {DEVELOPER.github}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">✉️</span>
                <span className="text-muted">ایمیل:</span>
                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="font-bold text-wine underline-offset-4 hover:underline"
                  dir="ltr"
                >
                  {DEVELOPER.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span aria-hidden="true">🌐</span>
                <span className="text-muted">نمونه‌کارها:</span>
                <a
                  href={DEVELOPER.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-wine underline-offset-4 hover:underline"
                  dir="ltr"
                >
                  {DEVELOPER.portfolio}
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center rounded-full bg-plum px-6 text-sm font-bold text-ivory shadow-card transition-all hover:-translate-y-px hover:bg-wine"
            >
              برو به فروشگاه
            </Link>
            <Link
              href="/products"
              className="inline-flex h-11 items-center rounded-full border border-plum/25 bg-white px-6 text-sm font-bold text-plum transition-colors hover:border-plum"
            >
              دیدن محصولات
            </Link>
            <Link
              href="/custom"
              className="inline-flex h-11 items-center rounded-full bg-rose-soft px-6 text-sm font-bold text-wine transition-colors hover:bg-rose/60"
            >
              گل اختصاصی خودت را بساز
            </Link>
          </div>

          <p className="mt-5 text-center text-[11px] leading-6 text-muted">
            این صفحه فقط برای کنجکاوها و اسکنرهای خودکار است؛ هیچ اطلاعاتی از
            فروشگاه یا پنل مدیریت اینجا در دسترس نیست.
          </p>
        </div>
      </div>
    </div>
  );
}
