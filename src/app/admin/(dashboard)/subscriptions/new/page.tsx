import { PageHeader } from "@/components/admin/admin-ui";
import { SubscriptionPlanForm } from "@/components/admin/subscription-plan-form";

export const metadata = {
  title: "طرح اشتراک جدید | مدیریت",
  robots: { index: false, follow: false },
};

export default function NewSubscriptionPlanPage() {
  return (
    <div>
      <PageHeader
        title="افزودن طرح اشتراک"
        description="طرحی شامل چهار تحویل هفتگی تعریف کنید."
      />
      <SubscriptionPlanForm />
    </div>
  );
}
