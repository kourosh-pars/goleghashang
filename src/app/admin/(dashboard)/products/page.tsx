import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getBestSellerCounts } from "@/lib/queries";
import { AdminLinkButton, AdminTable, EmptyRow, Money, NumberCell, PageHeader, Toggle } from "@/components/admin/admin-ui";
import { deleteProductAction, duplicateProductAction } from "@/actions/admin";
import { faNum, resolveImageUrl } from "@/lib/utils";

export default async function AdminProductsPage(props: PageProps<"/admin/products">) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";

  const supabase = await createClient();
  let query = supabase
    .from("products")
    .select("*, images:product_images(*), categories:product_categories(category:categories(*))")
    .order("created_at", { ascending: false });
  if (q) query = query.ilike("title", `%${q}%`);

  const { data: products } = await query;
  const bestCounts = await getBestSellerCounts();

  return (
    <div>
      <PageHeader
        title="مدیریت محصولات"
        description={`${faNum(products?.length ?? 0)} محصول ثبت شده است`}
        action={<AdminLinkButton href="/admin/products/new">+ محصول جدید</AdminLinkButton>}
      />

      <form className="mb-5 flex max-w-md items-center rounded-full border border-line bg-white px-4 focus-within:border-gold">
        <svg aria-hidden="true" className="h-4 w-4 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.2-3.2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="جستجوی محصول…"
          className="h-11 w-full bg-transparent px-3 text-sm focus:outline-none"
        />
        <button type="submit" className="text-xs font-bold text-plum hover:text-wine">جستجو</button>
      </form>

      <AdminTable headers={["محصول", "قیمت", "موجودی", "وضعیت", "فروش", "دسته‌بندی", "عملیات"]}>
        {(products ?? []).length === 0 ? (
          <EmptyRow colSpan={7} text="محصولی یافت نشد." />
        ) : (
          (products as Array<{
            id: string;
            title: string;
            slug: string;
            price: number;
            sale_price: number | null;
            stock_quantity: number;
            is_available: boolean;
            is_published: boolean;
            is_featured: boolean;
            images: { storage_path: string }[];
            categories: { category: { title: string } | null }[];
          }>).map((p) => (
            <tr key={p.id} className="transition-colors hover:bg-cream/50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="relative block h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-cream">
                    {p.images[0]?.storage_path ? (
                      <Image src={resolveImageUrl(p.images[0].storage_path)} alt="" fill sizes="40px" className="object-cover" />
                    ) : (
                      <span className="grid h-full w-full place-items-center text-lg">🌸</span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <Link href={`/admin/products/${p.id}`} className="block truncate text-xs font-bold text-charcoal hover:text-wine">
                      {p.title}
                    </Link>
                    <div className="mt-1 flex items-center gap-1.5">
                      <Toggle on={p.is_published} label="منتشر" />
                      {p.is_featured ? <Toggle on label="ویژه" /> : null}
                      {p.is_available ? null : <Toggle on={false} label="غیرفعال" />}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <Money value={p.price} salePrice={p.sale_price} />
              </td>
              <td className="px-4 py-3">
                <span className={`font-bold ${p.stock_quantity <= 0 ? "text-danger" : "text-charcoal"}`}>
                  <NumberCell>{p.stock_quantity}</NumberCell>
                </span>
              </td>
              <td className="px-4 py-3 text-xs text-muted">
                {p.stock_quantity <= 0 || !p.is_available ? "ناموجود" : "موجود"}
              </td>
              <td className="px-4 py-3">
                <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-bold text-gold-deep">
                  {faNum(bestCounts.get(p.id) ?? 0)} فروش
                </span>
              </td>
              <td className="max-w-40 px-4 py-3 text-[11px] leading-5 text-muted">
                {p.categories
                  .map((c) => c.category?.title)
                  .filter(Boolean)
                  .slice(0, 2)
                  .join("، ")}
              </td>
              <td className="whitespace-nowrap px-4 py-3">
                <div className="flex items-center gap-2">
                  <Link href={`/admin/products/${p.id}`} className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-plum hover:bg-rose-soft">
                    ویرایش
                  </Link>
                  <form action={duplicateProductAction}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-olive hover:bg-sage/20">
                      کپی
                    </button>
                  </form>
                  <form action={deleteProductAction}>
                    <input type="hidden" name="id" value={p.id} />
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
    </div>
  );
}
