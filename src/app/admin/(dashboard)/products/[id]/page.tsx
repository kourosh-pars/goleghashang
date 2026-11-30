import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/product-form";
import type { CategoryRow, TagRow } from "@/lib/types";

export const metadata = {
  title: "ویرایش محصول | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function EditProductPage(props: PageProps<"/admin/products/[id]">) {
  const { id } = await props.params;
  const supabase = await createClient();

  const [{ data: product }, { data: categories }, { data: tags }] = await Promise.all([
    supabase
      .from("products")
      .select(
        "*, images:product_images(*), categories:product_categories(category:categories(*)), tags:product_tags(tag:tags(*)), options:product_options(*)"
      )
      .eq("id", id)
      .maybeSingle(),
    supabase.from("categories").select("*").order("display_order"),
    supabase.from("tags").select("*").order("display_order"),
  ]);

  if (!product) notFound();

  const normalized = {
    ...product,
    images: product.images ?? [],
    categories: (product.categories ?? []).map((c: { category: CategoryRow }) => c.category).filter(Boolean),
    tags: (product.tags ?? []).map((t: { tag: TagRow }) => t.tag).filter(Boolean),
    options: product.options ?? [],
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-plum md:text-2xl">ویرایش محصول</h1>
          <p className="mt-1.5 text-xs text-muted">{product.title}</p>
        </div>
        <Link href={`/products/${product.slug}`} target="_blank" className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-5 text-xs font-bold text-plum hover:border-plum">
          مشاهده در فروشگاه
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.7">
            <path d="M14 5h6v6M20 4l-8.5 8.5M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </Link>
      </div>
      <ProductForm product={normalized} categories={(categories ?? []) as CategoryRow[]} tags={(tags ?? []) as TagRow[]} />
    </div>
  );
}
