import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getFlowerSubscriptionPlanBySlug } from "@/lib/queries";
import { SubscriptionOrderForm } from "@/components/storefront/subscription-order-form";
import { formatToman, resolveImageUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "ثبت درخواست اشتراک گل هفتگی",
  robots: { index: false, follow: false },
};

export default async function SubscriptionCheckoutPage(
  props: PageProps<"/subscriptions/checkout/[slug]">,
) {
  const { slug } = await props.params;
  const plan = await getFlowerSubscriptionPlanBySlug(slug);
  if (!plan) notFound();

  return (
    <div className="bg-ivory">
      <div className="shell py-10 md:py-16">
        <Link href="/subscriptions" className="text-xs font-bold text-gold-deep hover:text-wine">
          ← بازگشت به طرح‌ها
        </Link>
        <div className="mx-auto mt-6 grid max-w-5xl overflow-hidden rounded-[2rem] border border-line bg-white shadow-soft lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-64 bg-cream lg:min-h-full">
            <Image
              src={resolveImageUrl(plan.image_path)}
              alt={plan.title}
              fill
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-ivory/90 p-4 backdrop-blur">
              <p className="text-xs font-bold text-muted">اشتراک چهار هفته‌ای · ۴ تحویل</p>
              <h1 className="mt-1 text-lg font-black text-plum">{plan.title}</h1>
              <p className="mt-2 text-sm font-black text-wine">{formatToman(plan.price)}</p>
            </div>
          </div>
          <div className="p-6 md:p-9">
            <p className="eyebrow">یک فضای کاری سرزنده‌تر</p>
            <h2 className="mt-2 text-2xl font-black text-plum">ثبت درخواست اشتراک</h2>
            <p className="mb-6 mt-2 text-xs leading-6 text-muted">
              گل‌ها هر هفته به نشانی شما می‌رسند. اطلاعات محل را وارد کنید تا برای شروع و پرداخت با شما هماهنگ کنیم.
            </p>
            <SubscriptionOrderForm plan={plan} />
          </div>
        </div>
      </div>
    </div>
  );
}
