import Image from "next/image";
import Link from "next/link";
import type { FlowerSubscriptionPlanRow } from "@/lib/types";
import { formatToman, resolveImageUrl } from "@/lib/utils";

export function SubscriptionPlans({
  plans,
}: {
  plans: FlowerSubscriptionPlanRow[];
}) {
  if (plans.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-white/70 px-6 py-14 text-center">
        <span className="text-3xl" aria-hidden="true">
          🌿
        </span>
        <p className="mt-4 text-sm font-bold text-plum">
          طرح‌های اشتراک به‌زودی معرفی می‌شوند
        </p>
        <p className="mt-2 text-xs leading-6 text-muted">
          برای هماهنگی ارسال گل هفتگی به فضای کارتان با ما تماس بگیرید.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-flex h-10 items-center rounded-full bg-plum px-5 text-xs font-bold text-ivory hover:bg-wine"
        >
          تماس با گل قشنگ
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {plans.map((plan) => (
        <article
          key={plan.id}
          className="group overflow-hidden rounded-[1.7rem] border border-line bg-white shadow-card transition-shadow hover:shadow-lift"
        >
          <div className="relative aspect-[16/16] overflow-hidden bg-cream">
            <Image
              src={resolveImageUrl(plan.image_path)}
              alt={plan.title}
              fill
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 90vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute start-4 top-4 rounded-full border border-white/60 bg-ivory/90 px-3 py-1.5 text-[11px] font-bold text-plum backdrop-blur">
              ۴ هفته · ۴ تحویل هفتگی
            </span>
          </div>
          <div className="p-6 md:p-7">
            <h2 className="text-xl font-black text-plum">{plan.title}</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted">
              {plan.description}
            </p>
            {plan.benefits.length > 0 ? (
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {plan.benefits.map((benefit, index) => (
                  <li
                    key={`${plan.id}-${index}`}
                    className="flex items-start gap-2.5 text-sm leading-6 text-charcoal/85"
                  >
                    <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage/20 text-xs font-black text-olive">
                      ✓
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-5">
              <div>
                <p className="text-[11px] font-medium text-muted">
                  مبلغ کامل چهار هفته
                </p>
                <p className="mt-1 text-lg font-black text-wine">
                  {formatToman(plan.price)}
                </p>
              </div>
              <Link
                href={`/subscriptions/checkout/${plan.slug}`}
                // href={`/contact`}
                className="inline-flex h-11 shrink-0 items-center rounded-full bg-plum px-5 text-xs font-bold text-ivory transition-colors hover:bg-wine"
              >
                انتخاب طرح
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
