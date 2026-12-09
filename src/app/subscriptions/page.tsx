import type { Metadata } from "next";
import { getFlowerSubscriptionPlans } from "@/lib/queries";
import { SubscriptionPlans } from "@/components/storefront/subscription-plans";

export const metadata: Metadata = {
  title: "اشتراک گل هفتگی برای دفتر کار",
  description:
    "چهار دسته‌گل تازه در چهار هفته برای دفتر، لابی و فضای کار شما.",
};

export default async function SubscriptionsPage() {
  const plans = await getFlowerSubscriptionPlans();

  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden bg-plum text-ivory">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -start-20 -top-32 h-96 w-96 rounded-full bg-wine blur-3xl"
        />
        <div className="shell relative py-14 md:py-20">
          <p className="eyebrow text-gold">گل قشنگ برای فضاهای کاری</p>
          <div className="mt-4 grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <h1 className="max-w-3xl text-3xl font-black leading-[1.5] md:text-5xl">
                گل تازه، هر هفته
                <span className="block text-rose-soft">برای چهار هفته</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-rose-soft/80 md:text-base">
                یک گوشه‌ی دفتر، میز پذیرش یا فضای مشترک را با گل‌های هفتگی زنده
                نگه دارید. طرح مناسب محل کارتان را انتخاب کنید؛ طی چهار هفته،
                هر هفته یک دسته‌گل دریافت می‌کنید و مبلغ کل دوره را یک‌جا
                می‌پردازید.
              </p>
            </div>
            <div
              className="grid grid-cols-4 gap-2 rounded-2xl border border-white/15 bg-white/5 p-3"
              aria-label="چهار تحویل هفتگی"
            >
              {Array.from({ length: 4 }, (_, week) => (
                <div
                  key={week}
                  className="flex min-w-14 flex-col items-center gap-2 rounded-xl bg-white/5 px-2 py-3"
                >
                  <span className="text-[10px] font-bold text-rose-soft/70">
                    هفته‌ی {["اول", "دوم", "سوم", "چهارم"][week]}
                  </span>
                  <span className="text-sm text-gold" aria-hidden="true">
                    ✿
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-[11px] leading-6 text-rose-soft/65">
            قیمت هر طرح، مبلغ کامل چهار تحویل هفتگی است. پس از ثبت درخواست، برای
            هماهنگی پرداخت و زمان شروع با شما تماس می‌گیریم.
          </p>
        </div>
      </section>

      <section className="shell py-12 md:py-16">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">انتخاب شما</p>
            <h2 className="mt-2 text-2xl font-black text-plum md:text-3xl">
              طرح‌های اشتراک
            </h2>
          </div>
          <p className="text-xs font-medium text-muted">
            هر طرح شامل چهار دسته‌گل و چهار تحویل هفتگی است.
          </p>
        </div>
        <SubscriptionPlans plans={plans} />
      </section>
    </div>
  );
}
