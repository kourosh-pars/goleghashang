import Image from "next/image";
import Link from "next/link";
import { deleteFlowerSubscriptionPlanAction } from "@/actions/admin";
import { AdminLinkButton, AdminTable, EmptyRow, PageHeader, Toggle } from "@/components/admin/admin-ui";
import { createClient } from "@/lib/supabase/server";
import type { FlowerSubscriptionPlanRow } from "@/lib/types";
import { faNum, formatToman, resolveImageUrl } from "@/lib/utils";

export const metadata = {
  title: "اشتراک گل هفتگی | مدیریت",
  robots: { index: false, follow: false },
};

export default async function AdminSubscriptionsPage(
  props: PageProps<"/admin/subscriptions">,
) {
  const searchParams = await props.searchParams;
  const saved = searchParams.saved === "1";
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flower_subscription_plans")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) throw new Error(`اشتراک‌ها بارگذاری نشدند: ${error.message}`);
  const plans = (data ?? []) as FlowerSubscriptionPlanRow[];

  return (
    <div>
      <PageHeader
        title="اشتراک گل هفتگی"
        description={`${faNum(plans.length)} طرح ثبت شده · هر اشتراک شامل چهار تحویل هفتگی است`}
        action={<AdminLinkButton href="/admin/subscriptions/new">+ طرح جدید</AdminLinkButton>}
      />
      {saved ? (
        <p role="status" className="mb-5 rounded-2xl border border-sage/40 bg-sage/15 px-5 py-4 text-sm font-bold text-olive">
          طرح اشتراک ذخیره شد.
        </p>
      ) : null}
      <AdminTable headers={["طرح", "مبلغ چهار هفته", "وضعیت", "ترتیب", "عملیات"]}>
        {plans.length === 0 ? (
          <EmptyRow colSpan={5} text="هنوز طرح اشتراکی ثبت نشده است." />
        ) : plans.map((plan) => (
          <tr key={plan.id} className="transition-colors hover:bg-cream/50">
            <td className="px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-cream">
                  {plan.image_path ? <Image src={resolveImageUrl(plan.image_path)} alt="" fill sizes="48px" className="object-cover" /> : <span className="grid h-full place-items-center">🌷</span>}
                </span>
                <div>
                  <Link href={`/admin/subscriptions/${plan.id}`} className="text-xs font-bold text-charcoal hover:text-wine">{plan.title}</Link>
                  <p dir="ltr" className="mt-1 text-[10px] text-muted">/subscriptions/checkout/{plan.slug}</p>
                </div>
              </div>
            </td>
            <td className="px-4 py-3 text-xs font-bold text-charcoal">{formatToman(plan.price)}</td>
            <td className="px-4 py-3"><Toggle on={plan.is_published} label={plan.is_published ? "منتشر شده" : "پیش‌نویس"} /></td>
            <td className="px-4 py-3 text-xs text-muted">{faNum(plan.display_order)}</td>
            <td className="whitespace-nowrap px-4 py-3">
              <div className="flex items-center gap-2">
                <Link href={`/admin/subscriptions/${plan.id}`} className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-plum hover:bg-rose-soft">ویرایش</Link>
                <form action={deleteFlowerSubscriptionPlanAction}>
                  <input type="hidden" name="id" value={plan.id} />
                  <button type="submit" className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10">حذف</button>
                </form>
              </div>
            </td>
          </tr>
        ))}
      </AdminTable>
    </div>
  );
}
