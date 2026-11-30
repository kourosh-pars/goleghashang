import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/admin/admin-ui";
import { Input, Label } from "@/components/ui/inputs";
import { updateSettingsAction } from "@/actions/admin";

export const metadata = {
  title: "تنظیمات | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage(props: PageProps<"/admin/settings">) {
  const searchParams = await props.searchParams;
  const saved = searchParams.saved === "1";

  const supabase = await createClient();
  const { data } = await supabase.from("store_settings").select("key, value");
  const map = Object.fromEntries((data ?? []).map((r: { key: string; value: string }) => [r.key, r.value]));

  return (
    <div>
      <PageHeader title="تنظیمات فروشگاه" description="مقادیر زیر در سراسر فروشگاه استفاده می‌شوند" />

      {saved ? (
        <div className="mb-6 rounded-2xl border border-sage/40 bg-sage/15 px-5 py-4 text-sm font-bold text-olive">
          ✓ تنظیمات با موفقیت ذخیره شد.
        </div>
      ) : null}

      <form action={updateSettingsAction} className="max-w-2xl space-y-6 rounded-2xl border border-line bg-white p-6 shadow-card">
        <div>
          <Label htmlFor="announcement">پیام نوار بالای سایت</Label>
          <Input id="announcement" name="announcement" defaultValue={map.announcement ?? ""} placeholder="مثلاً: ارسال رایگان برای سفارش‌های بالای ۳ میلیون تومان" />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <Label htmlFor="new_product_days">مدت برچسب «جدید» (روز)</Label>
            <Input id="new_product_days" name="new_product_days" type="number" min={1} defaultValue={map.new_product_days ?? "14"} />
            <p className="mt-1.5 text-[11px] text-muted">محصولات منتشرشده در این بازه، برچسب «جدید» می‌گیرند.</p>
          </div>
          <div>
            <Label htmlFor="free_delivery_threshold">آستانه ارسال رایگان (تومان)</Label>
            <Input id="free_delivery_threshold" name="free_delivery_threshold" type="number" min={0} defaultValue={map.free_delivery_threshold ?? "3000000"} />
          </div>
          <div>
            <Label htmlFor="delivery_fee">هزینه ارسال (تومان)</Label>
            <Input id="delivery_fee" name="delivery_fee" type="number" min={0} defaultValue={map.delivery_fee ?? "120000"} />
          </div>
        </div>

        <button type="submit" className="inline-flex h-11 items-center rounded-full bg-plum px-8 text-sm font-bold text-ivory transition-colors hover:bg-wine">
          ذخیره تنظیمات
        </button>
      </form>
    </div>
  );
}
