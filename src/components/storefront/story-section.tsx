import Image from "next/image";
import Link from "next/link";

/** Editorial brand-story section. */
export function StorySection() {
  return (
    <section className="overflow-hidden bg-plum text-ivory">
      <div className="shell grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
        {/* collage */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] rounded-tl-[0.7rem]">
            <Image
              src="/images/products/peony-table-01.jpg"
              alt="گل پئونی سفید با گل‌های وحشی"
              fill
              sizes="(max-width: 1024px) 90vw, 44vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -end-4 w-40 overflow-hidden rounded-2xl border-4 border-plum shadow-lift md:-end-10 md:w-52">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/products/hero-roses-pink.jpg"
                alt="رزهای صورتی تازه"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-6 -start-6 -z-0 h-28 w-28 rounded-full bg-wine/60 blur-2xl"
          />
        </div>

        {/* copy */}
        <div className="relative">
          <span className="eyebrow !text-gold">قصه ما</span>
          <h2 className="mt-4 text-2xl font-black leading-[1.4] md:text-4xl md:leading-[1.35]">
            از یک گلخانه کوچک،
            <br />
            تا قلب‌های بزرگ
          </h2>
          <p className="mt-6 text-sm leading-8 text-rose-soft/85 md:text-base md:leading-9">
            گل قشنگ از یک ایده ساده شروع شد: گل‌هایی که هدیه می‌دهیم باید به
            اندازه احساسِ پشتشان زیبا باشند. هر روز صبح، گل‌های تازه را از
            بهترین گلخانه‌های شیراز و فارس انتخاب می‌کنیم و با دست‌های هنرمند
            گل‌فروشانمان، دسته‌گل‌هایی می‌سازیم که حرف دل شما را می‌زنند.
          </p>
          <p className="mt-4 text-sm leading-8 text-rose-soft/85 md:text-base md:leading-9">
            ما فقط گل نمی‌فروشیم؛ ما لحظه‌ها را به خاطره تبدیل می‌کنیم — از
            قصردشت و عفیف‌آباد تا تمام نقاط شیراز، گل تازه را به دست
            عزیزانتان می‌رسانیم.
          </p>

          <div className="mt-8 flex flex-wrap gap-8 border-t border-rose/15 pt-8">
            {[
              ["٪۹۸", "رضایت مشتریان"],
              ["۱۰+", "سال تجربه گل‌آرایی"],
              ["۱٬۲۰۰+", "طراحی اختصاصی در سال"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-black text-gold md:text-3xl">
                  {num}
                </p>
                <p className="mt-1 text-xs text-rose-soft/70">{label}</p>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-gold transition-colors hover:text-ivory"
          >
            آشنایی بیشتر با گل قشنگ
            <svg
              aria-hidden="true"
              className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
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
        </div>
      </div>
    </section>
  );
}
