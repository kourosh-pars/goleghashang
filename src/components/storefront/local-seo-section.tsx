import Link from "next/link";
import { SHIRAZ_AREAS } from "@/lib/constants";
import type { CategoryRow } from "@/lib/types";

const FEATURES = [
  {
    title: "ارسال همان‌روز در شیراز",
    desc: "سفارش‌های ثبت‌شده تا ساعت ۱۶، در بیشتر نقاط شیراز همان روز تحویل داده می‌شوند.",
  },
  {
    title: "گل تازه از گلخانه‌های فارس",
    desc: "هر روز صبح گل‌ها از گلخانه انتخاب و در همان روز دسته‌بندی می‌شوند.",
  },
  {
    title: "گل اشتراکی برای فضای کار",
    desc: "برای دفتر کار، لابی، کافه یا خانه؛ هر هفته یک دسته‌گل تازه در چهار هفته.",
  },
];

/**
 * Home-page local SEO block: targets «گل شیراز», «گل فروشی شیراز» and
 * «خرید گل در شیراز», and passes contextual internal links to the local
 * landing page and category hubs.
 */
export function LocalSeoSection({
  categories,
}: {
  categories: CategoryRow[];
}) {
  const topCategories = categories.slice(0, 8);

  return (
    <section className="bg-ivory">
      <div className="shell py-14 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <span className="eyebrow">گل شیراز</span>
            <h2 className="mt-3 text-2xl font-black leading-[1.5] text-plum md:text-3xl">
              گل‌فروشی آنلاین در شیراز؛
              <span className="text-wine"> از قصردشت تا معالی‌آباد</span>
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-8 text-muted md:text-[15px]">
              <p>
                گل قشنگ یک گل‌فروشی آنلاین در شیراز است؛ جایی که هر دسته‌گل با
                سلیقه چیده می‌شود و پیش از تحویل، تازگی‌اش بررسی می‌شود. اگر
                به دنبال خرید گل در شیراز هستید، می‌توانید از میان دسته‌گل‌های
                هنری، باکس‌های گل، ارکیده، گیاهان آپارتمانی و گل‌های مناسبتی
                انتخاب کنید.
              </p>
              <p>
                سفارش‌های ثبت‌شده تا ساعت ۱۶ همان روز در بیشتر نقاط شیراز
                تحویل داده می‌شوند؛ از قصردشت و عفیف‌آباد و معالی‌آباد تا
                ستارخان، بلوار زند و فرهنگ‌شهر. برای دفاتر کار و فضاهای تجاری
                هم <strong className="font-bold text-charcoal">گل اشتراکی هفتگی</strong>{" "}
                داریم تا هر هفته بدون دغدغه، گل تازه در محل کارتان باشد.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/gol-shiraz"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-plum px-6 text-sm font-bold text-ivory transition-colors hover:bg-wine"
              >
                گل شیراز را ببینید
              </Link>
              <Link
                href="/subscriptions"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-plum/20 px-6 text-sm font-bold text-plum transition-colors hover:border-plum hover:bg-rose-soft/30"
              >
                گل اشتراکی برای دفتر کار
              </Link>
            </div>

            <dl className="mt-9 grid gap-5 sm:grid-cols-3">
              {FEATURES.map((f) => (
                <div
                  key={f.title}
                  className="rounded-2xl border border-line bg-white p-4 shadow-card"
                >
                  <dt className="text-sm font-bold text-plum">{f.title}</dt>
                  <dd className="mt-1.5 text-xs leading-6 text-muted">
                    {f.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[1.8rem] rounded-tl-[0.8rem] border border-line bg-cream/70 p-6 md:p-8">
            <h3 className="text-sm font-black text-plum">
              محدوده ارسال گل در شیراز
            </h3>
            <p className="mt-2 text-xs leading-6 text-muted">
              اگر محله‌تان در این فهرست نیست، تماس بگیرید تا امکان ارسال را برای
              شما بررسی کنیم.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SHIRAZ_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-plum/15 bg-ivory px-3 py-1.5 text-[11px] font-medium text-charcoal/80"
                >
                  {area}
                </li>
              ))}
            </ul>

            {topCategories.length > 0 ? (
              <>
                <h3 className="mt-8 text-sm font-black text-plum">
                  دسته‌بندی‌های محبوب گل شیراز
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-2">
                  {topCategories.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/category/${c.slug}`}
                        className="flex items-center justify-between gap-2 rounded-xl bg-ivory px-3 py-2.5 text-xs font-bold text-charcoal/85 transition-colors hover:bg-rose-soft/50 hover:text-plum"
                      >
                        <span>
                          {c.title} در شیراز
                        </span>
                        <span aria-hidden="true" className="text-gold-deep">
                          ←
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
