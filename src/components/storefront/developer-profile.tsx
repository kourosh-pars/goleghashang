import Link from "next/link";
import { DEVELOPER } from "@/lib/constants";

const MAILTO = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
  "درخواست پروژه وب‌سایت",
)}`;

const SERVICES = [
  {
    icon: "🚀",
    title: "وب‌اپلیکیشن‌های مدرن",
    desc: "از ایده تا محصول؛ وب‌اپ‌های سریع و مقیاس‌پذیر با Next.js و React و تجربه کاربری روان.",
  },
  {
    icon: "🛍️",
    title: "فروشگاه اینترنتی",
    desc: "فروشگاه کامل با سبد خرید، ثبت سفارش، مدیریت محصولات و پنل ادمین — درست مثل همین سایت.",
  },
  {
    icon: "🗄️",
    title: "بک‌اند و دیتابیس",
    desc: "Supabase و PostgreSQL؛ احراز هویت، ذخیره‌سازی فایل و امنیت داده‌ها با قوانین RLS.",
  },
  {
    icon: "⚡",
    title: "لندینگ‌پیج و سایت شرکتی",
    desc: "صفحاتی سبک با بارگذاری سریع، نمایش عالی روی موبایل و پایه‌های درست سئو.",
  },
  {
    icon: "📊",
    title: "داشبورد و پنل مدیریت",
    desc: "ابزارهای داخلی برای مدیریت محصولات، سفارش‌ها، گزارش‌ها و محتوای سایت.",
  },
  {
    icon: "🔧",
    title: "بهبود و توسعه پروژه",
    desc: "رفع باگ، بازطراحی رابط کاربری، افزایش سرعت و افزودن قابلیت تازه به پروژه‌های موجود.",
  },
];

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "PostgreSQL",
  "Node.js",
  "Docker",
  "Git",
  "SEO",
  "REST / API",
];

const PROCESS = [
  {
    step: "۰۱",
    title: "گفتگو و برآورد",
    desc: "ایده‌ات را می‌شنوم، نیازها را دقیق مشخص می‌کنیم و شفاف می‌گویم چه چیزی، چقدر و در چه زمانی قابل انجام است.",
  },
  {
    step: "۰۲",
    title: "طراحی و توسعه",
    desc: "رابط کاربری موبایل‌فرست طراحی می‌شود و قدم‌به‌قدم توسعه می‌دهم؛ در طول مسیر از پیشرفت کار باخبر می‌شوی.",
  },
  {
    step: "۰۳",
    title: "تحویل و پشتیبانی",
    desc: "پروژه کامل و تمیز تحویل داده می‌شود و بعد از راه‌اندازی هم برای رفع مشکل و توسعه کنارت هستم.",
  },
];

const LIVE_PROJECT_FEATURES = [
  "فروشگاه آنلاین با سبد خرید و ثبت سفارش",
  "اشتراک گل هفتگی با پلن‌های متنوع",
  "سازنده گل سفارشی با محاسبه قیمت لحظه‌ای",
  "وبلاگ و مدیریت کامل محتوا",
  "پنل مدیریت سفارش‌ها، محصولات و کاربران",
  "طراحی کاملاً واکنش‌گرا و بهینه برای موبایل",
];

const HIGHLIGHTS = [
  "تحویل به‌موقع",
  "کد تمیز و قابل‌توسعه",
  "ارتباط شفاف و مستقیم",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DEVELOPER.name,
  alternateName: DEVELOPER.nameFa,
  email: `mailto:${DEVELOPER.email}`,
  url: DEVELOPER.portfolio,
  sameAs: [DEVELOPER.github, DEVELOPER.portfolio],
  worksFor: { "@type": "Organization", name: DEVELOPER.organization },
  jobTitle: "Full-Stack Web Developer",
};

/**
 * Personal landing page for the developer (/developer and /dev) —
 * introduces Ashkan Sadeghi, shows the live project, and invites contact for new work.
 */
export function DeveloperProfile() {
  return (
    <div className="relative overflow-hidden bg-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 -top-20 h-72 w-72 rounded-full bg-rose/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 top-[35rem] h-80 w-80 rounded-full bg-sage/20 blur-3xl"
      />

      {/* hero */}
      <section className="relative">
        <div className="shell grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/15 px-4 py-1.5 text-[11px] font-bold text-olive">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-olive/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-olive" />
              </span>
              پذیرای پروژه‌های جدید
            </span>

            <span className="eyebrow mt-6 block">توسعه‌دهنده فول‌استک</span>

            <h1 className="mt-3 text-[2rem] font-black leading-[1.4] text-plum md:text-[2.75rem] md:leading-[1.35]">
              ایده‌ات را به یک{" "}
              <span className="relative inline-block text-wine">
                محصول واقعی
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-1/2 w-3/4 -translate-x-1/2 text-gold"
                  viewBox="0 0 120 8"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 6C30 2 90 2 118 5"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>{" "}
              تبدیل می‌کنم
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-muted md:text-base md:leading-9">
              سلام! من{" "}
              <b className="font-extrabold text-plum">{DEVELOPER.nameFa}</b>{" "}
              هستم؛ توسعه‌دهنده وب با تمرکز روی{" "}
              <b className="font-bold text-plum">Next.js</b>،{" "}
              <b className="font-bold text-plum">React</b> و{" "}
              <b className="font-bold text-plum">Supabase</b>. سایت‌ها و
              وب‌اپ‌هایی می‌سازم که سریع بارگذاری می‌شوند، روی موبایل بی‌نقص
              دیده می‌شوند و نگهداری‌شان برای صاحب کسب‌وکار راحت است.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={MAILTO}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-plum px-7 text-sm font-bold text-ivory shadow-soft transition-all hover:-translate-y-0.5 hover:bg-wine"
              >
                شروع گفتگو درباره پروژه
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
              </a>
              <a
                href={DEVELOPER.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-plum/25 bg-white px-7 text-sm font-bold text-plum transition-colors hover:border-plum"
              >
                دیدن نمونه‌کارها
              </a>
            </div>

            <Link
              href="/wp-admin"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-wine underline-offset-4 hover:underline"
            >
              کنجکاوید همین سایت چطور ساخته شده؟ پشت صحنه را ببینید
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5 rotate-180"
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
            </Link>

            <ul className="mt-8 flex flex-wrap gap-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-[11px] font-bold text-charcoal/80"
                >
                  <span aria-hidden="true" className="text-gold-deep">
                    ✦
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* profile + code card */}
          <div className="min-w-0">
            <div className="rounded-[2rem] rounded-tl-[0.8rem] border border-line bg-white p-6 shadow-soft md:p-8">
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-plum text-2xl font-black text-gold shadow-card">
                  A
                </span>
                <div className="min-w-0">
                  <p className="text-lg font-black text-plum">
                    {DEVELOPER.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-muted">
                    {DEVELOPER.nameFa} · {DEVELOPER.organization}
                  </p>
                </div>
              </div>

              <div
                dir="ltr"
                className="mt-6 overflow-x-auto rounded-2xl bg-plum-deep p-5 font-mono text-[11px] leading-7 text-rose-soft/85 shadow-card md:text-xs"
              >
                <p>
                  <span className="text-gold">const</span> developer = {"{"}
                </p>
                <p className="ps-4">
                  name:{" "}
                  <span className="text-sage">&quot;Ashkan Sadeghi&quot;</span>
                  ,
                </p>
                <p className="ps-4">
                  role:{" "}
                  <span className="text-sage">
                    &quot;Full-Stack Developer&quot;
                  </span>
                  ,
                </p>
                <p className="ps-4">
                  stack: [
                  <span className="text-sage">&quot;Next.js&quot;</span>,{" "}
                  <span className="text-sage">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-sage">&quot;Supabase&quot;</span>],
                </p>
                <p className="ps-4">
                  focus:{" "}
                  <span className="text-sage">
                    &quot;fast · clean · scalable&quot;
                  </span>
                  ,
                </p>
                <p className="ps-4">
                  status:{" "}
                  <span className="text-gold">
                    &quot;open to projects&quot;
                  </span>
                  ,
                </p>
                <p>{"};"}</p>
              </div>

              <ul className="mt-6 grid gap-2.5 text-xs text-charcoal/85">
                <li className="flex min-w-0 items-center gap-2">
                  <span aria-hidden="true">✉️</span>
                  <span className="shrink-0 text-muted">ایمیل:</span>
                  <a
                    href={`mailto:${DEVELOPER.email}`}
                    dir="ltr"
                    className="min-w-0 break-all text-start font-bold text-wine underline-offset-4 hover:underline"
                  >
                    {DEVELOPER.email}
                  </a>
                </li>
                <li className="flex min-w-0 items-center gap-2">
                  <span aria-hidden="true">💻</span>
                  <span className="shrink-0 text-muted">GitHub:</span>
                  <a
                    href={DEVELOPER.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="min-w-0 break-all text-start font-bold text-wine underline-offset-4 hover:underline"
                  >
                    github.com/Epic2077
                  </a>
                </li>
                <li className="flex min-w-0 items-center gap-2">
                  <span aria-hidden="true">🌐</span>
                  <span className="shrink-0 text-muted">نمونه‌کارها:</span>
                  <a
                    href={DEVELOPER.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    className="min-w-0 break-all text-start font-bold text-wine underline-offset-4 hover:underline"
                  >
                    {DEVELOPER.portfolio}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* services */}
      <section className="relative">
        <div className="shell py-14 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">خدمات</span>
            <h2 className="mt-3 text-2xl font-black leading-snug text-plum md:text-3xl">
              چه کاری برایت انجام می‌دهم؟
            </h2>
            <p className="mt-4 text-sm leading-8 text-muted">
              از یک لندینگ‌پیج ساده تا یک فروشگاه کامل و پنل مدیریت اختصاصی؛
              همه‌چیز را از صفر، تمیز و با تمرکز روی نتیجه نهایی می‌سازم.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="rounded-[1.4rem] rounded-tl-[0.6rem] border border-line bg-white p-6 shadow-card transition-all hover:-translate-y-1 hover:border-rose/60 hover:shadow-soft"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-rose-soft/60 text-2xl">
                  {s.icon}
                </span>
                <h3 className="mt-4 text-base font-bold text-plum">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* live project */}
      <section className="relative">
        <div className="shell pb-14 md:pb-20">
          <div className="overflow-hidden rounded-[2rem] rounded-tl-[0.8rem] bg-plum px-6 py-10 text-ivory shadow-lift md:px-10 md:py-14">
            <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
              <div className="min-w-0">
                <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[11px] font-bold text-gold">
                  نمونه‌کار زنده
                </span>
                <h2 className="mt-5 text-2xl font-black leading-snug md:text-3xl">
                  همین فروشگاه گل قشنگ،
                  <br />
                  ساخته‌شده با Next.js و Supabase
                </h2>
                <p className="mt-4 text-sm leading-8 text-rose-soft/80">
                  اگر می‌خواهید کیفیت کار را از نزدیک ببینید، همین سایت بهترین
                  نمونه است: یک فروشگاه آنلاین واقعی با پرداخت، اشتراک، سازنده
                  محصول سفارشی، وبلاگ و پنل مدیریت — همه در یک پروژه.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/"
                    className="inline-flex h-11 items-center rounded-full bg-ivory px-6 text-sm font-bold text-plum transition-all hover:-translate-y-0.5"
                  >
                    مشاهده فروشگاه
                  </Link>
                  <Link
                    href="/wp-admin"
                    className="inline-flex h-11 items-center rounded-full border border-gold/50 px-6 text-sm font-bold text-gold transition-colors hover:bg-gold hover:text-plum-deep"
                  >
                    پشت صحنه فنی
                  </Link>
                </div>
              </div>

              <div className="min-w-0">
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {LIVE_PROJECT_FEATURES.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-6 text-rose-soft/85"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 text-gold"
                      >
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase"].map(
                    (t) => (
                      <span
                        key={t}
                        dir="ltr"
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-rose-soft/80"
                      >
                        {t}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* process + stack */}
      <section className="border-t border-line bg-cream/60">
        <div className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="min-w-0">
            <span className="eyebrow">روند همکاری</span>
            <h2 className="mt-3 text-2xl font-black text-plum md:text-3xl">
              از ایده تا تحویل، در سه قدم ساده
            </h2>
            <ol className="mt-8 space-y-4">
              {PROCESS.map((p) => (
                <li
                  key={p.step}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-soft/60 text-xs font-black text-wine">
                    {p.step}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-plum">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-6 text-muted">
                      {p.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-w-0">
            <div className="rounded-[1.8rem] rounded-tl-[0.7rem] border border-line bg-white p-6 shadow-card md:p-7 lg:sticky lg:top-28">
              <span className="eyebrow">تکنولوژی‌ها</span>
              <h2 className="mt-3 text-lg font-black text-plum">
                ابزارهایی که با آن‌ها کار می‌کنم
              </h2>
              <p className="mt-2 text-xs leading-6 text-muted">
                تکنولوژی را بر اساس نیاز پروژه انتخاب می‌کنم؛ نه بر اساس مد روز.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {STACK.map((t) => (
                  <li
                    key={t}
                    dir="ltr"
                    className="rounded-full border border-line bg-cream/70 px-3 py-1.5 font-mono text-[11px] font-bold text-charcoal/80"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* contact CTA */}
      <section className="relative">
        <div className="shell py-14 md:py-20">
          <div className="rounded-[2rem] rounded-tl-[0.8rem] border border-gold/40 bg-gradient-to-l from-cream to-white px-6 py-12 text-center shadow-card md:px-10 md:py-16">
            <span className="eyebrow">بیایید شروع کنیم</span>
            <h2 className="mt-3 text-2xl font-black leading-snug text-plum md:text-3xl">
              پروژه‌ات را برایم بفرست
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-muted">
              کافی است یک ایمیل بزنی و بگویی چه ایده‌ای در سر داری؛ حتی اگر
              جزئیاتش هنوز کامل نیست. با هم آن را تبدیل به یک برنامه روشن و
              قابل اجرا می‌کنیم.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={MAILTO}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-plum px-7 text-sm font-bold text-ivory shadow-card transition-all hover:-translate-y-0.5 hover:bg-wine"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                ارسال ایمیل
              </a>
              <a
                href={DEVELOPER.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-plum/25 bg-white px-7 text-sm font-bold text-plum transition-colors hover:border-plum"
              >
                نمونه‌کارها
              </a>
              <a
                href={DEVELOPER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-plum/25 bg-white px-7 text-sm font-bold text-plum transition-colors hover:border-plum"
              >
                GitHub
              </a>
            </div>

            <p className="mt-6 text-xs font-bold text-wine">
              <span className="text-muted">ایمیل مستقیم: </span>
              <a
                href={`mailto:${DEVELOPER.email}`}
                dir="ltr"
                className="break-all underline-offset-4 hover:underline"
              >
                {DEVELOPER.email}
              </a>
            </p>
          </div>

          <p className="mt-6 text-center text-[11px] leading-6 text-muted">
            {DEVELOPER.name} · {DEVELOPER.organization}
          </p>
        </div>
      </section>
    </div>
  );
}
