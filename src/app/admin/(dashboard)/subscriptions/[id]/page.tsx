import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteFlowerSubscriptionPlanAction } from "@/actions/admin";
import { PageHeader } from "@/components/admin/admin-ui";
import { SubscriptionPlanForm } from "@/components/admin/subscription-plan-form";
import { createClient } from "@/lib/supabase/server";
import type { FlowerSubscriptionPlanRow } from "@/lib/types";

export const metadata = {
  title: "ویرایش طرح اشتراک | مدیریت",
  robots: { index: false, follow: false },
};

export default async function EditSubscriptionPlanPage(
  props: PageProps<"/admin/subscriptions/[id]">,
) {
  const { id } = await props.params;
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flower_subscription_plans")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(`طرح اشتراک بارگذاری نشد: ${error.message}`);
  if (!data) notFound();
  const plan = data as FlowerSubscriptionPlanRow;

  return (
    <div>
      <PageHeader
        title="ویرایش طرح اشتراک"
        description={plan.title}
        action={
          <div className="flex items-center gap-4">
            {plan.is_published ? (
              <Link href="/subscriptions" target="_blank" className="text-xs font-bold text-gold-deep hover:text-wine">
                مشاهده در سایت ↗
              </Link>
            ) : null}
            <form action={deleteFlowerSubscriptionPlanAction}>
              <input type="hidden" name="id" value={plan.id} />
              <button type="submit" className="inline-flex h-10 items-center rounded-full border border-danger/30 bg-white px-5 text-xs font-bold text-danger hover:bg-danger/10">
                حذف طرح
              </button>
            </form>
          </div>
        }
      />
      <SubscriptionPlanForm plan={plan} />
    </div>
  );
}
