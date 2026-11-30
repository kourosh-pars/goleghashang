import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { addOrderNoteAction, updateOrderStatusAction } from "@/actions/admin";
import { formatJalali, formatToman, resolveImageUrl, faNum } from "@/lib/utils";
import { ORDER_STATUSES, orderStatusColor, orderStatusLabel } from "@/lib/constants";
import type { OrderWithItems } from "@/lib/types";

export const metadata = {
  title: "جزئیات سفارش | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminOrderDetailPage(props: PageProps<"/admin/orders/[id]">) {
  const { id } = await props.params;
  const supabase = await createClient();
  const { data } = await supabase.from("orders").select("*, items:order_items(*)").eq("id", id).maybeSingle();
  if (!data) notFound();
  const order = data as OrderWithItems;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="flex flex-wrap items-center gap-3 text-xl font-black text-plum md:text-2xl">
            سفارش <span className="font-mono text-wine" dir="ltr">{order.order_number}</span>
          </h1>
          <p className="mt-1.5 text-xs text-muted">ثبت‌شده در {formatJalali(order.created_at)}</p>
        </div>
        <Link href="/admin/orders" className="text-xs font-bold text-muted hover:text-plum">
          ← بازگشت به سفارش‌ها
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          {/* items */}
          <section className="rounded-2xl border border-line bg-white p-6 shadow-card">
            <h2 className="mb-4 text-sm font-black text-plum">اقلام سفارش</h2>
            <ul className="space-y-4">
              {order.items.map((item) => (
                <li key={item.id} className="flex gap-4">
                  <span className="relative block h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-cream">
                    {item.product_image ? (
                      <Image src={resolveImageUrl(item.product_image)} alt={item.product_title} fill sizes="64px" className="object-cover" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-xl">🌸</span>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex flex-wrap items-center gap-2 text-xs font-bold text-charcoal">
                      {item.product_title}
                      {item.product_id === null ? (
                        <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-gold-deep">
                          سفارشی
                        </span>
                      ) : null}
                    </p>
                    {Object.keys(item.selected_options ?? {}).length > 0 ? (
                      item.product_id === null ? (
                        <ul className="mt-1.5 flex flex-wrap gap-1.5">
                          {Object.entries(item.selected_options).map(([k, v]) => (
                            <li
                              key={k}
                              className="rounded-full bg-cream px-2 py-0.5 text-[10px] text-charcoal/80"
                            >
                              <span className="font-bold">{k}:</span> {v}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-[11px] leading-5 text-muted">
                          {Object.entries(item.selected_options)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(" · ")}
                        </p>
                      )
                    ) : null}
                  </div>
                  <div className="text-end">
                    <p className="text-xs font-bold text-wine">{formatToman(item.unit_price)}</p>
                    <p className="mt-1 text-[11px] text-muted">× {faNum(item.quantity)}</p>
                    <p className="mt-1 text-xs font-black text-charcoal">{formatToman(item.unit_price * item.quantity)}</p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">جمع کالاها</dt>
                <dd className="font-bold text-charcoal">{formatToman(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">هزینه ارسال</dt>
                <dd className="font-bold text-charcoal">{order.delivery_fee === 0 ? "رایگان" : formatToman(order.delivery_fee)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3">
                <dt className="font-bold text-plum">مبلغ کل</dt>
                <dd className="text-lg font-black text-wine">{formatToman(order.total)}</dd>
              </div>
            </dl>
          </section>

          {/* delivery & messages */}
          <section className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <h2 className="mb-4 text-sm font-black text-plum">اطلاعات تحویل</h2>
              <dl className="space-y-3 text-xs">
                <InfoRow label="گیرنده" value={order.recipient_name || order.customer_name} />
                <InfoRow label="تلفن گیرنده" value={order.recipient_phone || order.customer_phone} ltr />
                <InfoRow label="آدرس" value={order.delivery_address} />
                <InfoRow label="تاریخ تحویل" value={order.delivery_date ? formatJalali(order.delivery_date) : "در هماهنگی"} />
                {order.delivery_time ? <InfoRow label="بازه زمانی" value={order.delivery_time} /> : null}
              </dl>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
                <h2 className="mb-3 text-sm font-black text-plum">پیام‌ها</h2>
                {order.gift_message ? (
                  <blockquote className="rounded-xl border border-gold/30 bg-cream p-4 text-xs leading-7 text-charcoal">
                    «{order.gift_message}»
                  </blockquote>
                ) : (
                  <p className="text-xs text-muted">پیام هدیه ندارد.</p>
                )}
                {order.notes ? (
                  <p className="mt-3 rounded-xl bg-sand/60 p-4 text-xs leading-7 text-charcoal">✏️ {order.notes}</p>
                ) : null}
              </div>

              <div className="rounded-2xl border border-line bg-white p-6 shadow-card">
                <h2 className="mb-3 text-sm font-black text-plum">یادداشت داخلی</h2>
                {order.internal_notes ? (
                  <pre className="whitespace-pre-wrap rounded-xl bg-cream p-4 font-sans text-xs leading-7 text-charcoal/80">{order.internal_notes}</pre>
                ) : (
                  <p className="text-xs text-muted">هنوز یادداشتی ثبت نشده است.</p>
                )}
                <form action={addOrderNoteAction} className="mt-3 space-y-2">
                  <input type="hidden" name="id" value={order.id} />
                  <textarea name="note" rows={2} placeholder="افزودن یادداشت…" className="w-full rounded-xl border border-line px-3 py-2.5 text-xs focus:border-gold focus:outline-none" />
                  <button type="submit" className="rounded-full bg-cream px-4 py-2 text-[11px] font-bold text-plum hover:bg-rose-soft">
                    ثبت یادداشت
                  </button>
                </form>
              </div>
            </div>
          </section>
        </div>

        {/* status column */}
        <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-6 shadow-card lg:sticky lg:top-24">
          <span className={`inline-block rounded-full border px-3 py-1.5 text-xs font-bold ${orderStatusColor(order.status)}`}>
            {orderStatusLabel(order.status)}
          </span>
          <h2 className="pt-2 text-sm font-black text-plum">تغییر وضعیت سفارش</h2>
          <div className="grid gap-2">
            {ORDER_STATUSES.map((s) => (
              <form key={s.value} action={updateOrderStatusAction}>
                <input type="hidden" name="id" value={order.id} />
                <input type="hidden" name="status" value={s.value} />
                <button
                  type="submit"
                  disabled={order.status === s.value}
                  className={`w-full rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors disabled:cursor-default ${
                    order.status === s.value
                      ? `${orderStatusColor(s.value)} cursor-default`
                      : "border-line text-charcoal/80 hover:border-plum/40 hover:text-plum"
                  }`}
                >
                  {s.label}
                </button>
              </form>
            ))}
          </div>

          <dl className="space-y-3 border-t border-line pt-4 text-xs">
            <InfoRow label="سفارش‌دهنده" value={order.customer_name} />
            <InfoRow label="تلفن سفارش‌دهنده" value={order.customer_phone} ltr />
          </dl>
        </aside>
      </div>
    </div>
  );
}

function InfoRow({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className={`mt-1 font-bold text-charcoal ${ltr ? "dir-ltr" : ""}`}>{value}</dd>
    </div>
  );
}
