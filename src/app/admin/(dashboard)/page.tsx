import Link from "next/link";
import { getAdminStats } from "@/lib/queries";
import { createClient } from "@/lib/supabase/server";
import { SalesChart } from "@/components/admin/chart";
import { AdminLinkButton, AdminTable, Money, PageHeader, StatCard, EmptyRow } from "@/components/admin/admin-ui";
import { formatToman, faNum, timeAgoFa } from "@/lib/utils";
import { orderStatusColor, orderStatusLabel } from "@/lib/constants";
import type { OrderWithItems, ProductRow } from "@/lib/types";

export default async function AdminOverviewPage() {
  const [stats, supabase] = await Promise.all([getAdminStats(), createClient()]);
  const { data: products } = await supabase.from("products").select("id, title, is_published, price, sale_price").order("created_at", { ascending: false });
  const { data: recentOrders } = await supabase
    .from("orders")
    .select("*, items:order_items(product_id)")
    .order("created_at", { ascending: false })
    .limit(6);

  const titleById = new Map(
    ((products ?? []) as Array<Pick<ProductRow, "id" | "title">>).map((p) => [p.id, p.title])
  );
  const topSellers = [...stats.bestSellers.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id, qty]) => ({ id, qty, title: titleById.get(id) ?? "محصول حذف‌شده" }));

  return (
    <div>
      <PageHeader
        title="نمای کلی فروشگاه"
        description="آخرین وضعیت گل قشنگ در یک نگاه"
        action={<AdminLinkButton href="/admin/products/new">+ افزودن محصول جدید</AdminLinkButton>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          label="محصولات"
          value={faNum(stats.totalProducts)}
          sub={`${faNum(stats.outOfStock)} ناموجود / منتشرنشده`}
          icon={<svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 4c1.6 3.9 5.9 4.8 8 12-6 1.8-8.1 2.9-8 8-.1-5.1-2.2-6.2-8-8 2.2-7.2 6.4-8.1 8-12z" strokeLinejoin="round" /></svg>}
        />
        <StatCard
          label="فروش کل"
          value={formatToman(stats.totalSales)}
          sub="بدون احتساب سفارش‌های لغو و در انتظار"
          icon={<svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 2v20M17 6.5c0-2-1.8-3.5-4-3.5h-1.5A3.5 3.5 0 0 0 8 6.5C8 9 13 8 13 11s-1.8 3.5-4 3.5H8M17 6.5h-2" strokeLinecap="round" /></svg>}
          tone="gold"
        />
        <StatCard
          label="سفارش‌ها"
          value={faNum(stats.totalOrders)}
          sub={`${faNum(stats.pendingOrders)} در انتظار پرداخت`}
          icon={<svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M4 6h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm2-3h12v3H6z" strokeLinejoin="round" /></svg>}
          tone="sage"
        />
        <StatCard
          label="سفارش اختصاصی"
          value={faNum(stats.customOrders)}
          sub="از استودیوی گل‌آرایی"
          icon={<svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3c1.2 2.6 3.2 3.6 6 4-2 2-3 4.3-3 7 0 1.4.3 2.7 1 4H8c.7-1.3 1-2.6 1-4 0-2.7-1-5-3-7 2.8-.4 4.8-1.4 6-4z" strokeLinejoin="round" /><path d="M12 18v3" strokeLinecap="round" /></svg>}
          tone="gold"
        />
        <StatCard
          label="مشتریان"
          value={faNum(stats.totalCustomers)}
          sub="مشتریان ثبت‌شده در سایت"
          icon={<svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0" strokeLinejoin="round" /></svg>}
          tone="danger"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <SalesChart data={stats.ordersByDay} />

        <div className="rounded-2xl border border-line bg-white p-5 shadow-card">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-black text-plum">پرفروش‌ترین محصولات</h2>
            <span className="text-[11px] text-muted">بر اساس سفارش‌های واقعی</span>
          </div>
          {topSellers.length === 0 ? (
            <p className="py-10 text-center text-xs text-muted">هنوز فروشی ثبت نشده است.</p>
          ) : (
            <ol className="space-y-3">
              {topSellers.map((p, i) => (
                <li key={p.id} className="flex items-center gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-rose-soft text-xs font-black text-wine">
                    {faNum(i + 1)}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-xs font-bold text-charcoal">{p.title}</span>
                  <span className="shrink-0 rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-bold text-gold-deep">
                    {faNum(p.qty)} فروش
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-black text-plum">آخرین سفارش‌ها</h2>
          <div className="flex items-center gap-4">
            <Link href="/admin/designs" className="text-xs font-bold text-gold-deep hover:text-wine">
              طراحی‌های اختصاصی
            </Link>
            <Link href="/admin/orders" className="text-xs font-bold text-gold-deep hover:text-wine">
              مشاهده همه
            </Link>
          </div>
        </div>
        <AdminTable headers={["شماره سفارش", "مشتری", "مبلغ", "وضعیت", "تاریخ", ""]}>
          {(recentOrders ?? []).length === 0 ? (
            <EmptyRow colSpan={6} text="هنوز سفارشی ثبت نشده است." />
          ) : (
            (recentOrders as OrderWithItems[]).map((o) => (
              <tr key={o.id} className="transition-colors hover:bg-cream/50">
                <td className="whitespace-nowrap px-4 py-3.5 font-mono text-xs font-bold text-wine" dir="ltr">
                  {o.order_number}
                </td>
                <td className="px-4 py-3.5">
                  <p className="text-xs font-medium text-charcoal">{o.customer_name}</p>
                  {o.items.some((i) => i.product_id === null) ? (
                    <span className="mt-1 inline-block rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-gold-deep">
                      سفارشی
                    </span>
                  ) : null}
                </td>
                <td className="px-4 py-3.5">
                  <Money value={o.total} />
                </td>
                <td className="px-4 py-3.5">
                  <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${orderStatusColor(o.status)}`}>
                    {orderStatusLabel(o.status)}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted">{timeAgoFa(o.created_at)}</td>
                <td className="px-4 py-3.5 text-end">
                  <Link href={`/admin/orders/${o.id}`} className="text-xs font-bold text-plum hover:text-wine">
                    جزئیات
                  </Link>
                </td>
              </tr>
            ))
          )}
        </AdminTable>
      </div>
    </div>
  );
}
