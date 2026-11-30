import { createClient } from "@/lib/supabase/server";
import { AdminTable, EmptyRow, PageHeader } from "@/components/admin/admin-ui";
import { deleteTagAction, saveTagAction } from "@/actions/admin";
import { Input, Label, Select } from "@/components/ui/inputs";
import { faNum } from "@/lib/utils";
import type { TagRow } from "@/lib/types";

export const metadata = {
  title: "برچسب‌ها | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminTagsPage() {
  const supabase = await createClient();
  const { data: tags } = await supabase.from("tags").select("*").order("display_order");

  return (
    <div>
      <PageHeader
        title="مدیریت برچسب‌ها"
        description="برچسب‌های خودکار به‌صورت خودکار اعمال می‌شوند؛ بقیه را خودتان مدیریت کنید"
      />

      <form action={saveTagAction} className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-6 shadow-card md:grid-cols-5">
        <div>
          <Label htmlFor="tag-title">عنوان برچسب *</Label>
          <Input id="tag-title" name="title" required placeholder="مثلاً: هدیه سازمانی" />
        </div>
        <div>
          <Label htmlFor="tag-slug">نشانی (slug)</Label>
          <Input id="tag-slug" name="slug" dir="ltr" className="text-left" placeholder="organizational-gift" />
        </div>
        <div>
          <Label htmlFor="tag-color">رنگ</Label>
          <Input id="tag-color" name="color" type="color" defaultValue="#542342" className="h-11 cursor-pointer p-1.5" />
        </div>
        <div>
          <Label htmlFor="tag-type">نوع</Label>
          <Select id="tag-type" name="type" defaultValue="manual">
            <option value="manual">دستی</option>
            <option value="automatic">خودکار</option>
          </Select>
        </div>
        <div className="flex items-end">
          <button type="submit" className="h-11 w-full rounded-full bg-plum text-xs font-bold text-ivory hover:bg-wine">
            + افزودن برچسب
          </button>
        </div>
      </form>

      <AdminTable headers={["برچسب", "نوع", "رنگ", "ترتیب", "عملیات"]}>
        {(tags ?? []).length === 0 ? (
          <EmptyRow colSpan={5} text="برچسبی ثبت نشده است." />
        ) : (
          (tags as TagRow[]).map((t) => (
            <tr key={t.id} className="transition-colors hover:bg-cream/50">
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold" style={{ backgroundColor: `${t.color ?? "#542342"}1f`, color: t.color ?? "#542342" }}>
                  {t.title}
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-muted">{t.type === "automatic" ? "خودکار" : "دستی"}</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center gap-2 text-xs text-muted">
                  <span className="h-4 w-4 rounded-full border border-line" style={{ backgroundColor: t.color ?? "#542342" }} />
                  <span dir="ltr">{t.color}</span>
                </span>
              </td>
              <td className="px-4 py-3 text-xs font-bold text-charcoal">{faNum(t.display_order)}</td>
              <td className="px-4 py-3">
                <form action={deleteTagAction}>
                  <input type="hidden" name="id" value={t.id} />
                  <button type="submit" className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10">
                    حذف
                  </button>
                </form>
              </td>
            </tr>
          ))
        )}
      </AdminTable>
    </div>
  );
}
