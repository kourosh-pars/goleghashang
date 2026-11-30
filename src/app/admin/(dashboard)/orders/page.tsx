import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { AdminTable, EmptyRow, Money, PageHeader } from "@/components/admin/admin-ui";
import { formatJalaliShort, faNum } from "@/lib/utils";
import { ORDER_STATUSES, orderStatusColor, orderStatusLabel } from "@/lib/constants";
import type { OrderRow } from "@/lib/types";

export const metadata = {
  title: "سفارش‌ها | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminOrdersPage(props: PageProps<"/admin/orders">) {
  const searchParams = await props.searchParams;
  const status = typeof searchParams.status === "string" ? searchParams.status : "";
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const customOnly = searchParams.custom === "1";

  const supabase = await createClient();
  let query = supabase
    .from("orders")
    .select("*, items:order_items(quantity, product_id)")
    .order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  if (q) query = query.or(`order_number.ilike.%${q}%,customer_name.ilike.%${q}%,customer_phone.ilike.%${q}%`);

  const { data: orders } = await query;

  const rows = ((orders ?? []) as (OrderRow & {
    items: { quantity: number; product_id: string | null }[];
  })[]).filter(
    (o) => !customOnly || o.items.some((i) => i.product_id === null),
  );

  return (
    <div>
      <PageHeader title="مدیریت سفارش‌ها" description={`${faNum(rows.length)} سفارش${customOnly ? " اختصاصی" : ""}`} />

      <form className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center rounded-full border border-line bg-white px-4 focus-within:border-gold">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="جستجو با شماره سفارش، نام یا تلفن مشتری…"
            className="h-11 w-full bg-transparent text-sm focus:outline-none"
          />
          {customOnly ? <input type="hidden" name="custom" value="1" /> : null}
        </div>
        <label className="flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-xs font-bold text-charcoal">
          <input
            type="checkbox"
            name="custom"
            value="1"
            defaultChecked={customOnly}
            className="h-4 w-4 accent-wine"
          />
          فقط سفارش‌های اختصاصی
        </label>
        <div className="flex flex-wrap gap-2">
          <StatusFilter current={status} value="" label="همه" />
          {ORDER_STATUSES.map((s) => (
            <StatusFilter key={s.value} current={status} value={s.value} label={s.label} />
          ))}
        </div>
        <button type="submit" className="h-11 rounded-full bg-plum px-6 text-xs font-bold text-ivory hover:bg-wine">
          اعمال فیلتر
        </button>
      </form>

      <AdminTable headers={["شماره سفارش", "مشتری", "نوع", "اقلام", "مبلغ", "تحویل", "وضعیت", "تاریخ", ""]}>
        {rows.length === 0 ? (
          <EmptyRow colSpan={9} text="سفارشی یافت نشد." />
        ) : (
          rows.map((o) => {
            const isCustom = o.items.some((i) => i.product_id === null);
            return (
              <tr key={o.id} className="transition-colors hover:bg-cream/50">
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-wine" dir="ltr">
                  {o.order_number}
                </td>
                <td className="px-4 py-3.5">
                  <p className="text-xs font-bold text-charcoal">{o.customer_name}</p>
                  <p className="mt-0.5 text-[10px] text-muted" dir="ltr">{o.customer_phone}</p>
                </td>
                <td className="px-4 py-3.5">
                  {isCustom ? (
                    <span className="rounded-full bg-gold/20 px-2.5 py-1 text-[10px] font-bold text-gold-deep">
                      سفارشی
                    </span>
                  ) : (
                    <span className="text-[11px] text-muted">عادی</span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-xs font-bold text-charcoal">
                  {faNum(o.items.reduce((n, i) => n + i.quantity, 0))} عدد
                </td>
                <td className="px-4 py-3.5"><Money value={o.total} /></td>
                <td className="px-4 py-3.5 text-xs text-muted">
                  {o.delivery_date ? formatJalaliShort(o.delivery_date) : "—"}
                  {o.delivery_time ? <span className="block text-[10px]">{o.delivery_time}</span> : null}
                </td>
                <td className="px-4 py-3.5">
                  <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${orderStatusColor(o.status)}`}>
                    {orderStatusLabel(o.status)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted">{formatJalaliShort(o.created_at)}</td>
                <td className="px-4 py-3.5 text-end">
                  <Link href={`/admin/orders/${o.id}`} className="text-xs font-bold text-plum hover:text-wine">
                    جزئیات
                  </Link>
                </td>
              </tr>
            );
          })
        )}
      </AdminTable>
    </div>
  );
}

function StatusFilter({ current, value, label }: { current: string; value: string; label: string }) {
  const active = current === value;
  return (
    <label className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${active ? "border-plum bg-plum text-ivory" : "border-line bg-white text-charcoal hover:border-plum/40"}`}>
      <input type="radio" name="status" value={value} defaultChecked={active} className="sr-only" />
      {label}
    </label>
  );
}
