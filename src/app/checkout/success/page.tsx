import Link from "next/link";
import type { Metadata } from "next";
import { createAdminClient } from "@/lib/supabase/admin";
import { formatJalali, formatToman, faNum } from "@/lib/utils";
import { ClearCartOnMount } from "@/components/storefront/clear-cart-on-mount";
import type { OrderWithItems } from "@/lib/types";

export const metadata: Metadata = {
  title: "سفارش ثبت شد",
};

export default async function CheckoutSuccessPage(
  props: PageProps<"/checkout/success">,
) {
  const searchParams = await props.searchParams;
  const orderId =
    typeof searchParams.order === "string" ? searchParams.order : null;

  let order: OrderWithItems | null = null;
  if (orderId) {
    try {
      const admin = createAdminClient();
      const { data } = await admin
        .from("orders")
        .select("*, items:order_items(*)")
        .eq("id", orderId)
        .maybeSingle();
      order = (data as OrderWithItems) ?? null;
    } catch {
      order = null;
    }
  }

  return (
    <div className="bg-ivory">
      <ClearCartOnMount />
      <div className="shell py-16 md:py-24">
        <div className="mx-auto max-w-xl rounded-[2rem] rounded-tl-[0.8rem] border border-line bg-cream/60 p-8 text-center shadow-soft md:p-12">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-sage/20 text-4xl">
            💐
          </span>
          <h1 className="mt-6 text-2xl font-black text-plum md:text-3xl">
            سفارش شما ثبت شد
          </h1>
          <p className="mt-4 text-sm leading-8 text-muted">
            ممنون که گل قشنگ را انتخاب کردید. همکاران ما به‌زودی برای هماهنگی
            پرداخت و زمان تحویل با شما تماس می‌گیرند.
          </p>

          {order ? (
            <div className="mt-8 rounded-2xl border border-line bg-white p-5 text-start">
              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted">شماره سفارش</dt>
                  <dd
                    className="font-mono text-sm font-bold text-wine"
                    dir="ltr"
                  >
                    {order.order_number}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">مبلغ کل</dt>
                  <dd className="font-bold text-charcoal">
                    {formatToman(order.total)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">تاریخ ثبت</dt>
                  <dd className="font-medium text-charcoal">
                    {formatJalali(order.created_at)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted">تعداد اقلام</dt>
                  <dd className="font-medium text-charcoal">
                    {faNum(order.items.reduce((n, i) => n + i.quantity, 0))} عدد
                  </dd>
                </div>
              </dl>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex h-12 items-center rounded-full bg-plum px-7 text-sm font-bold text-ivory transition-colors hover:bg-wine"
            >
              ادامه خرید
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-12 items-center rounded-full border border-plum/25 px-7 text-sm font-bold text-plum transition-colors hover:border-plum"
            >
              تماس با ما
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
