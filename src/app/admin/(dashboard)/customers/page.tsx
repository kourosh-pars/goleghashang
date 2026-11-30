import { createClient } from "@/lib/supabase/server";
import { AdminTable, EmptyRow, PageHeader } from "@/components/admin/admin-ui";
import { formatJalali, faNum } from "@/lib/utils";
import type { CustomerRow, OrderRow } from "@/lib/types";

export const metadata = {
  title: "مشتریان | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminCustomersPage() {
  const supabase = await createClient();
  const { data: customers } = await supabase.from("customers").select("*").order("created_at", { ascending: false });
  const { data: orders } = await supabase.from("orders").select("customer_id, total, status, created_at").order("created_at", { ascending: false });

  const byCustomer = new Map<string, OrderRow[]>();
  for (const o of (orders ?? []) as OrderRow[]) {
    if (!o.customer_id) continue;
    const list = byCustomer.get(o.customer_id) ?? [];
    list.push(o);
    byCustomer.set(o.customer_id, list);
  }

  return (
    <div>
      <PageHeader title="مشتریان" description={`${faNum(customers?.length ?? 0)} مشتری ثبت‌شده`} />

      <AdminTable headers={["نام", "شماره تماس", "ایمیل", "سفارش‌ها", "جمع خرید", "تاریخ عضویت"]}>
        {(customers ?? []).length === 0 ? (
          <EmptyRow colSpan={6} text="مشتری‌ای ثبت نشده است." />
        ) : (
          (customers as CustomerRow[]).map((c) => {
            const list = byCustomer.get(c.id) ?? [];
            const valid = list.filter((o) => o.status !== "cancelled" && o.status !== "pending_payment");
            return (
              <tr key={c.id} className="transition-colors hover:bg-cream/50">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-rose-soft text-sm font-bold text-wine">
                      {c.name.slice(0, 1)}
                    </span>
                    <span className="text-xs font-bold text-charcoal">{c.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-xs text-charcoal" dir="ltr">{c.phone}</td>
                <td className="px-4 py-3.5 text-xs text-muted" dir="ltr">{c.email ?? "—"}</td>
                <td className="px-4 py-3.5 text-xs font-bold text-charcoal">{faNum(list.length)}</td>
                <td className="px-4 py-3.5 text-xs font-bold text-wine">
                  {faNum(valid.reduce((s, o) => s + o.total, 0).toLocaleString("fa-IR"))} تومان
                </td>
                <td className="px-4 py-3.5 text-xs text-muted">{formatJalali(c.created_at)}</td>
              </tr>
            );
          })
        )}
      </AdminTable>
    </div>
  );
}
