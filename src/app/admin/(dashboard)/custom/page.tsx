import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import {
  AdminTable,
  EmptyRow,
  PageHeader,
  Toggle,
} from "@/components/admin/admin-ui";
import { AdminDialog } from "@/components/admin/admin-dialog";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";
import {
  deleteCustomArrangementAction,
  deleteCustomFlowerAction,
  saveCustomArrangementAction,
  saveCustomFlowerAction,
} from "@/actions/admin";
import { faNum, formatToman, resolveImageUrl } from "@/lib/utils";
import type { CustomArrangementRow, CustomFlowerRow } from "@/lib/types";

export const metadata = {
  title: "استودیوی اختصاصی | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminCustomStudioPage(
  props: PageProps<"/admin/custom">,
) {
  const searchParams = await props.searchParams;
  const saved = searchParams.saved === "1";

  const supabase = await createClient();
  const [{ data: arrangements }, { data: flowers }] = await Promise.all([
    supabase
      .from("custom_arrangements")
      .select("*")
      .order("display_order", { ascending: true }),
    supabase
      .from("custom_flowers")
      .select("*")
      .order("display_order", { ascending: true }),
  ]);

  const arrangementRows = (arrangements ?? []) as CustomArrangementRow[];
  const flowerRows = (flowers ?? []) as CustomFlowerRow[];

  return (
    <div>
      <PageHeader
        title="استودیوی گل اختصاصی"
        description="چیدمان‌ها و گل‌های قابل انتخاب در صفحه «گل اختصاصی خودت را بساز»"
      />

      {saved ? (
        <div className="mb-5 rounded-2xl border border-sage/40 bg-sage/15 px-5 py-4 text-sm font-bold text-olive">
          ✓ تغییرات استودیو ذخیره شد.
        </div>
      ) : null}

      <section className="mb-10">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-black text-plum">
              چیدمان‌ها ({faNum(arrangementRows.length)})
            </h2>
            <p className="mt-1 text-[11px] text-muted">
              دسته‌گل و باکس‌هایی که مشتری بین آن‌ها انتخاب می‌کند.
            </p>
          </div>
          <AdminDialog
            trigger="+ افزودن چیدمان"
            triggerClassName="inline-flex h-10 items-center rounded-full bg-plum px-5 text-xs font-bold text-ivory transition-colors hover:bg-wine"
            title="افزودن چیدمان جدید"
            action={saveCustomArrangementAction}
          >
            <ArrangementFields />
          </AdminDialog>
        </div>

        <AdminTable
          headers={[
            "چیدمان",
            "نوع",
            "قیمت پایه",
            "ظرفیت",
            "وضعیت",
            "ترتیب",
            "عملیات",
          ]}
        >
          {arrangementRows.length === 0 ? (
            <EmptyRow colSpan={7} text="چیدمانی ثبت نشده است." />
          ) : (
            arrangementRows.map((a) => (
              <tr key={a.id} className="align-top transition-colors hover:bg-cream/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="relative block h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-cream">
                      {a.image_path ? (
                        <Image
                          src={resolveImageUrl(a.image_path)}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="grid h-full w-full place-items-center text-lg">
                          💐
                        </span>
                      )}
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-charcoal">
                        {a.title}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted" dir="ltr">
                        {a.slug}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-muted">
                  {a.kind === "box" ? "باکس گل" : "دسته‌گل"}
                </td>
                <td className="px-4 py-3 text-xs font-bold text-wine">
                  {formatToman(a.base_price)}
                </td>
                <td className="px-4 py-3 text-xs text-charcoal">
                  {faNum(a.max_stems)} شاخه
                </td>
                <td className="px-4 py-3">
                  <Toggle
                    on={a.is_active}
                    label={a.is_active ? "فعال" : "غیرفعال"}
                  />
                </td>
                <td className="px-4 py-3 text-xs font-bold text-charcoal">
                  {faNum(a.display_order)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <AdminDialog
                      trigger="ویرایش"
                      title="ویرایش چیدمان"
                      action={saveCustomArrangementAction}
                    >
                      <ArrangementFields arrangement={a} />
                    </AdminDialog>
                    <form action={deleteCustomArrangementAction}>
                      <input type="hidden" name="id" value={a.id} />
                      <button
                        type="submit"
                        className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10"
                      >
                        حذف
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))
          )}
        </AdminTable>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-black text-plum">
              گل‌ها ({faNum(flowerRows.length)})
            </h2>
            <p className="mt-1 text-[11px] text-muted">
              گل‌هایی که مشتری نوع و تعدادشان را انتخاب می‌کند.
            </p>
          </div>
          <AdminDialog
            trigger="+ افزودن گل"
            triggerClassName="inline-flex h-10 items-center rounded-full bg-plum px-5 text-xs font-bold text-ivory transition-colors hover:bg-wine"
            title="افزودن گل جدید"
            action={saveCustomFlowerAction}
          >
            <FlowerFields />
          </AdminDialog>
        </div>

        <AdminTable
          headers={[
            "گل",
            "قیمت هر شاخه",
            "حداکثر شاخه",
            "رنگ",
            "وضعیت",
            "ترتیب",
            "عملیات",
          ]}
        >
          {flowerRows.length === 0 ? (
            <EmptyRow colSpan={7} text="گلی ثبت نشده است." />
          ) : (
            flowerRows.map((f) => (
              <tr key={f.id} className="align-top transition-colors hover:bg-cream/50">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="relative block h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-cream">
                      {f.image_path ? (
                        <Image
                          src={resolveImageUrl(f.image_path)}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="grid h-full w-full place-items-center text-lg">
                          🌸
                        </span>
                      )}
                    </span>
                    <span>
                      <span className="block text-xs font-bold text-charcoal">
                        {f.title}
                      </span>
                      <span className="mt-0.5 block text-[10px] text-muted" dir="ltr">
                        {f.slug}
                      </span>
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs font-bold text-wine">
                  {formatToman(f.price_per_stem)}
                </td>
                <td className="px-4 py-3 text-xs text-charcoal">
                  {faNum(f.max_stems)} شاخه
                </td>
                <td className="px-4 py-3">
                  {f.color_hex ? (
                    <span className="flex items-center gap-2 text-[11px] text-muted">
                      <span
                        className="h-4 w-4 rounded-full border border-line"
                        style={{ background: f.color_hex }}
                      />
                      <span dir="ltr">{f.color_hex}</span>
                    </span>
                  ) : (
                    <span className="text-xs text-muted">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <Toggle
                    on={f.is_active}
                    label={f.is_active ? "فعال" : "غیرفعال"}
                  />
                </td>
                <td className="px-4 py-3 text-xs font-bold text-charcoal">
                  {faNum(f.display_order)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <AdminDialog
                      trigger="ویرایش"
                      title="ویرایش گل"
                      action={saveCustomFlowerAction}
                    >
                      <FlowerFields flower={f} />
                    </AdminDialog>
                    <form action={deleteCustomFlowerAction}>
                      <input type="hidden" name="id" value={f.id} />
                      <button
                        type="submit"
                        className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10"
                      >
                        حذف
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))
          )}
        </AdminTable>
      </section>
    </div>
  );
}

function ArrangementFields({
  arrangement,
}: {
  arrangement?: CustomArrangementRow;
}) {
  return (
    <>
      <input type="hidden" name="id" value={arrangement?.id ?? ""} />
      <div>
        <Label htmlFor={`a-title-${arrangement?.id ?? "new"}`}>عنوان *</Label>
        <Input
          id={`a-title-${arrangement?.id ?? "new"}`}
          name="title"
          required
          defaultValue={arrangement?.title ?? ""}
          placeholder="مثلاً: دسته‌گل دست‌ساز"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor={`a-kind-${arrangement?.id ?? "new"}`}>نوع</Label>
          <Select
            id={`a-kind-${arrangement?.id ?? "new"}`}
            name="kind"
            defaultValue={arrangement?.kind ?? "bouquet"}
          >
            <option value="bouquet">دسته‌گل</option>
            <option value="box">باکس گل</option>
          </Select>
        </div>
        <div>
          <Label htmlFor={`a-order-${arrangement?.id ?? "new"}`}>ترتیب</Label>
          <Input
            id={`a-order-${arrangement?.id ?? "new"}`}
            name="display_order"
            type="number"
            defaultValue={arrangement?.display_order ?? 0}
          />
        </div>
      </div>
      <div>
        <Label htmlFor={`a-desc-${arrangement?.id ?? "new"}`}>توضیح</Label>
        <Textarea
          id={`a-desc-${arrangement?.id ?? "new"}`}
          name="description"
          rows={2}
          defaultValue={arrangement?.description ?? ""}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor={`a-price-${arrangement?.id ?? "new"}`}>
            قیمت پایه (تومان)
          </Label>
          <Input
            id={`a-price-${arrangement?.id ?? "new"}`}
            name="base_price"
            type="number"
            min={0}
            step={10000}
            defaultValue={arrangement?.base_price ?? 350000}
          />
        </div>
        <div>
          <Label htmlFor={`a-max-${arrangement?.id ?? "new"}`}>
            حداکثر شاخه
          </Label>
          <Input
            id={`a-max-${arrangement?.id ?? "new"}`}
            name="max_stems"
            type="number"
            min={1}
            max={100}
            defaultValue={arrangement?.max_stems ?? 25}
          />
        </div>
      </div>
      <div>
        <Label htmlFor={`a-slug-${arrangement?.id ?? "new"}`}>نشانی (slug)</Label>
        <Input
          id={`a-slug-${arrangement?.id ?? "new"}`}
          name="slug"
          dir="ltr"
          className="text-left"
          defaultValue={arrangement?.slug ?? ""}
          placeholder="custom-bouquet"
        />
      </div>
      <div>
        <Label htmlFor={`a-img-${arrangement?.id ?? "new"}`}>تصویر</Label>
        <Input
          id={`a-img-${arrangement?.id ?? "new"}`}
          name="image_path"
          dir="ltr"
          className="text-left"
          defaultValue={arrangement?.image_path ?? ""}
          placeholder="/images/products/…"
        />
      </div>
      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-xs font-bold text-charcoal">
        نمایش در استودیو
        <input
          type="checkbox"
          name="is_active"
          defaultChecked={arrangement?.is_active ?? true}
          className="h-4.5 w-4.5 accent-wine"
        />
      </label>
    </>
  );
}

function FlowerFields({ flower }: { flower?: CustomFlowerRow }) {
  return (
    <>
      <input type="hidden" name="id" value={flower?.id ?? ""} />
      <div>
        <Label htmlFor={`f-title-${flower?.id ?? "new"}`}>عنوان *</Label>
        <Input
          id={`f-title-${flower?.id ?? "new"}`}
          name="title"
          required
          defaultValue={flower?.title ?? ""}
          placeholder="مثلاً: رز هلندی قرمز"
        />
      </div>
      <div>
        <Label htmlFor={`f-desc-${flower?.id ?? "new"}`}>توضیح</Label>
        <Textarea
          id={`f-desc-${flower?.id ?? "new"}`}
          name="description"
          rows={2}
          defaultValue={flower?.description ?? ""}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor={`f-price-${flower?.id ?? "new"}`}>
            قیمت هر شاخه (تومان)
          </Label>
          <Input
            id={`f-price-${flower?.id ?? "new"}`}
            name="price_per_stem"
            type="number"
            min={0}
            step={5000}
            defaultValue={flower?.price_per_stem ?? 50000}
          />
        </div>
        <div>
          <Label htmlFor={`f-max-${flower?.id ?? "new"}`}>
            حداکثر شاخه
          </Label>
          <Input
            id={`f-max-${flower?.id ?? "new"}`}
            name="max_stems"
            type="number"
            min={1}
            max={100}
            defaultValue={flower?.max_stems ?? 15}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor={`f-color-${flower?.id ?? "new"}`}>رنگ</Label>
          <input
            id={`f-color-${flower?.id ?? "new"}`}
            name="color_hex"
            type="color"
            defaultValue={flower?.color_hex ?? "#D8A6B6"}
            className="h-11 w-full cursor-pointer rounded-xl border border-line bg-white p-1"
          />
        </div>
        <div>
          <Label htmlFor={`f-order-${flower?.id ?? "new"}`}>ترتیب</Label>
          <Input
            id={`f-order-${flower?.id ?? "new"}`}
            name="display_order"
            type="number"
            defaultValue={flower?.display_order ?? 0}
          />
        </div>
      </div>
      <div>
        <Label htmlFor={`f-slug-${flower?.id ?? "new"}`}>نشانی (slug)</Label>
        <Input
          id={`f-slug-${flower?.id ?? "new"}`}
          name="slug"
          dir="ltr"
          className="text-left"
          defaultValue={flower?.slug ?? ""}
          placeholder="rose-red"
        />
      </div>
      <div>
        <Label htmlFor={`f-img-${flower?.id ?? "new"}`}>تصویر</Label>
        <Input
          id={`f-img-${flower?.id ?? "new"}`}
          name="image_path"
          dir="ltr"
          className="text-left"
          defaultValue={flower?.image_path ?? ""}
          placeholder="/images/products/…"
        />
      </div>
      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-xs font-bold text-charcoal">
        نمایش در استودیو
        <input
          type="checkbox"
          name="is_active"
          defaultChecked={flower?.is_active ?? true}
          className="h-4.5 w-4.5 accent-wine"
        />
      </label>
    </>
  );
}
