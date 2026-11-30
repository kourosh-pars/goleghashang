import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { AdminTable, EmptyRow, PageHeader } from "@/components/admin/admin-ui";
import { AdminDialog } from "@/components/admin/admin-dialog";
import { deleteCategoryAction, saveCategoryAction } from "@/actions/admin";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";
import { faNum } from "@/lib/utils";
import type { CategoryRow } from "@/lib/types";

export const metadata = {
  title: "دسته‌بندی‌ها | گل قشنگ",
  robots: { index: false, follow: false },
};

const GROUPS: { value: string; label: string }[] = [
  { value: "flowers", label: "دسته‌بندی گل‌ها" },
  { value: "occasions", label: "دسته‌بندی مناسبت‌ها" },
  { value: "products", label: "دسته‌بندی محصولات" },
];

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase.from("categories").select("*").order("group").order("display_order");

  return (
    <div>
      <PageHeader title="مدیریت دسته‌بندی‌ها" description="دسته‌بندی‌های گل‌ها، مناسبت‌ها و محصولات" />

      {/* add form */}
      <details className="mb-6 rounded-2xl border border-line bg-white shadow-card">
        <summary className="cursor-pointer list-none px-6 py-4 text-sm font-black text-plum">+ افزودن دسته‌بندی جدید</summary>
        <form action={saveCategoryAction} className="grid gap-4 border-t border-line p-6 md:grid-cols-2">
          <div>
            <Label htmlFor="cat-title">عنوان *</Label>
            <Input id="cat-title" name="title" required placeholder="مثلاً: دسته گل رز" />
          </div>
          <div>
            <Label htmlFor="cat-slug">نشانی (slug)</Label>
            <Input id="cat-slug" name="slug" dir="ltr" className="text-left" placeholder="dasteh-gol-roz" />
          </div>
          <div className="md:col-span-2">
            <Label htmlFor="cat-desc">توضیح کوتاه</Label>
            <Input id="cat-desc" name="description" placeholder="یک جمله درباره این دسته‌بندی" />
          </div>
          <div>
            <Label htmlFor="cat-image">تصویر</Label>
            <Input id="cat-image" name="image_path" dir="ltr" className="text-left" placeholder="/images/products/… یا media/…" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="cat-group">گروه</Label>
              <Select id="cat-group" name="group">
                {GROUPS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="cat-order">ترتیب نمایش</Label>
              <Input id="cat-order" name="display_order" type="number" defaultValue={0} />
            </div>
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="inline-flex h-10 items-center rounded-full bg-plum px-6 text-xs font-bold text-ivory hover:bg-wine">
              ذخیره دسته‌بندی
            </button>
          </div>
        </form>
      </details>

      <AdminTable headers={["تصویر", "عنوان", "گروه", "ترتیب", "عملیات"]}>
        {(categories ?? []).length === 0 ? (
          <EmptyRow colSpan={5} text="دسته‌بندی‌ای ثبت نشده است." />
        ) : (
          (categories as CategoryRow[]).map((c) => (
            <tr key={c.id} className="align-top transition-colors hover:bg-cream/50">
              <td className="px-4 py-3">
                <span className="relative block h-12 w-10 overflow-hidden rounded-lg bg-cream">
                  {c.image_path ? (
                    <Image src={c.image_path.startsWith("http") || c.image_path.startsWith("/") ? c.image_path : `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${c.image_path}`} alt="" fill sizes="40px" className="object-cover" />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-lg">🌸</span>
                  )}
                </span>
              </td>
              <td className="px-4 py-3">
                <p className="text-xs font-bold text-charcoal">{c.title}</p>
                <p className="mt-0.5 text-[10px] text-muted" dir="ltr">{c.slug}</p>
              </td>
              <td className="px-4 py-3 text-xs text-muted">{GROUPS.find((g) => g.value === c.group)?.label}</td>
              <td className="px-4 py-3 text-xs font-bold text-charcoal">{faNum(c.display_order)}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <AdminDialog
                    trigger="ویرایش"
                    title="ویرایش دسته‌بندی"
                    action={saveCategoryAction}
                  >
                    <input type="hidden" name="id" value={c.id} />
                    <div>
                      <Label htmlFor={`t-${c.id}`}>عنوان</Label>
                      <Input id={`t-${c.id}`} name="title" defaultValue={c.title} required />
                    </div>
                    <div>
                      <Label htmlFor={`s-${c.id}`}>نشانی (slug)</Label>
                      <Input id={`s-${c.id}`} name="slug" dir="ltr" className="text-left" defaultValue={c.slug} />
                    </div>
                    <div>
                      <Label htmlFor={`d-${c.id}`}>توضیح</Label>
                      <Textarea id={`d-${c.id}`} name="description" rows={2} defaultValue={c.description ?? ""} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label htmlFor={`g-${c.id}`}>گروه</Label>
                        <Select id={`g-${c.id}`} name="group" defaultValue={c.group}>
                          {GROUPS.map((g) => (
                            <option key={g.value} value={g.value}>
                              {g.label}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor={`o-${c.id}`}>ترتیب</Label>
                        <Input id={`o-${c.id}`} name="display_order" type="number" defaultValue={c.display_order} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor={`i-${c.id}`}>تصویر</Label>
                      <Input id={`i-${c.id}`} name="image_path" dir="ltr" className="text-left" defaultValue={c.image_path ?? ""} />
                    </div>
                  </AdminDialog>
                  <form action={deleteCategoryAction}>
                    <input type="hidden" name="id" value={c.id} />
                    <button type="submit" className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10">
                      حذف
                    </button>
                  </form>
                </div>
              </td>
            </tr>
          ))
        )}
      </AdminTable>
    </div>
  );
}
