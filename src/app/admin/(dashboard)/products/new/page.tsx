import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/product-form";
import { PageHeader } from "@/components/admin/admin-ui";
import type { CategoryRow, TagRow } from "@/lib/types";

export const metadata = {
  title: "محصول جدید | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function NewProductPage() {
  const supabase = await createClient();
  const [{ data: categories }, { data: tags }] = await Promise.all([
    supabase.from("categories").select("*").order("display_order"),
    supabase.from("tags").select("*").order("display_order"),
  ]);

  return (
    <div>
      <PageHeader title="افزودن محصول جدید" description="محصول جدید را بسازید و منتشر کنید" />
      <ProductForm product={null} categories={(categories ?? []) as CategoryRow[]} tags={(tags ?? []) as TagRow[]} />
    </div>
  );
}
