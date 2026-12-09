"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient, isAdmin } from "@/lib/supabase/server";
import { slugifyFa } from "@/lib/utils";
import type { OptionValue } from "@/lib/types";

export interface AdminActionState {
  error: string | null;
}

async function requireAdmin(): Promise<boolean> {
  return isAdmin();
}

/* ------------------------------------------------------------------ */
/*  Products                                                           */
/* ------------------------------------------------------------------ */

interface OptionInput {
  id?: string;
  title: string;
  option_type: string;
  required: boolean;
  options: OptionValue[];
}

interface ImageInput {
  id?: string;
  storage_path: string;
  alt_text: string;
  display_order: number;
}

export async function saveProductAction(
  prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  if (!(await requireAdmin())) return { error: "دسترسی غیرمجاز." };

  const id = (formData.get("id") as string) || null;
  const title = String(formData.get("title") ?? "").trim();
  const slug =
    String(formData.get("slug") ?? "").trim() ||
    slugifyFa(title) ||
    slugifyFa(`${title}-${Date.now()}`);
  const price = Number(formData.get("price") ?? 0);
  const salePrice = formData.get("sale_price")
    ? Number(formData.get("sale_price"))
    : null;
  const stock = Math.max(
    0,
    Math.round(Number(formData.get("stock_quantity") ?? 0)),
  );
  const isAvailable = formData.get("is_available") === "on";
  const isFeatured = formData.get("is_featured") === "on";
  const isPublished = formData.get("is_published") === "on";
  const overrideRaw = String(formData.get("best_seller_override") ?? "");
  const bestSellerOverride = overrideRaw === "" ? null : overrideRaw === "true";

  if (title.length < 2) return { error: "عنوان محصول را وارد کنید." };
  if (!Number.isFinite(price) || price < 0)
    return { error: "قیمت معتبر نیست." };
  if (salePrice !== null && (!Number.isFinite(salePrice) || salePrice < 0))
    return { error: "قیمت با تخفیف معتبر نیست." };

  let images: ImageInput[] = [];
  let categoryIds: string[] = [];
  let tagIds: string[] = [];
  let options: OptionInput[] = [];
  try {
    images = JSON.parse(String(formData.get("images") ?? "[]"));
    categoryIds = JSON.parse(String(formData.get("category_ids") ?? "[]"));
    tagIds = JSON.parse(String(formData.get("tag_ids") ?? "[]"));
    options = JSON.parse(String(formData.get("options") ?? "[]"));
  } catch {
    return { error: "داده‌های فرم نامعتبر است." };
  }

  const supabase = await createClient();

  const productRow = {
    title,
    slug,
    short_description:
      String(formData.get("short_description") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim() || null,
    price: Math.round(price),
    sale_price:
      salePrice !== null && salePrice > 0 && salePrice < price
        ? Math.round(salePrice)
        : null,
    stock_quantity: stock,
    is_available: isAvailable,
    is_featured: isFeatured,
    is_published: isPublished,
    best_seller_override: bestSellerOverride,
  };

  let productId: string;

  if (id) {
    const { error } = await supabase
      .from("products")
      .update(productRow)
      .eq("id", id);
    if (error) return { error: error.message };
    productId = id;
  } else {
    const { data, error } = await supabase
      .from("products")
      .insert(productRow)
      .select("id")
      .single();
    if (error) return { error: error.message };
    productId = data.id;
  }

  // images — replace-all
  await supabase.from("product_images").delete().eq("product_id", productId);
  if (images.length > 0) {
    const { error } = await supabase.from("product_images").insert(
      images.map((img, i) => ({
        product_id: productId,
        storage_path: img.storage_path,
        alt_text: img.alt_text || title,
        display_order: img.display_order ?? i,
      })),
    );
    if (error) return { error: error.message };
  }

  // categories — replace-all
  await supabase.from("product_categories").delete().eq("product_id", productId);
  if (categoryIds.length > 0) {
    const { error } = await supabase
      .from("product_categories")
      .insert(
        categoryIds.map((categoryId) => ({
          product_id: productId,
          category_id: categoryId,
        })),
      );
    if (error) return { error: error.message };
  }

  // tags — replace-all (manual tags only)
  await supabase.from("product_tags").delete().eq("product_id", productId);
  if (tagIds.length > 0) {
    const { error } = await supabase
      .from("product_tags")
      .insert(
        tagIds.map((tagId) => ({ product_id: productId, tag_id: tagId })),
      );
    if (error) return { error: error.message };
  }

  // options — replace-all
  await supabase.from("product_options").delete().eq("product_id", productId);
  const cleanOptions = options.filter((o) => o.title.trim().length > 0);
  if (cleanOptions.length > 0) {
    const { error } = await supabase.from("product_options").insert(
      cleanOptions.map((o) => ({
        product_id: productId,
        title: o.title.trim(),
        option_type:
          o.option_type === "checkbox"
            ? "checkbox"
            : o.option_type === "radio"
              ? "radio"
              : "select",
        required: Boolean(o.required),
        options: (o.options ?? []).filter((v) => v.label.trim().length > 0),
      })),
    );
    if (error) return { error: error.message };
  }

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/products/${slug}`);
  revalidatePath("/admin/products");

  redirect(`/admin/products/${productId}`);
}

export async function deleteProductAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  await supabase.from("products").delete().eq("id", id);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function duplicateProductAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();

  const { data: source } = await supabase
    .from("products")
    .select(
      "*, images:product_images(*), categories:product_categories(*), tags:product_tags(*), options:product_options(*)",
    )
    .eq("id", id)
    .single();
  if (!source) return;

  const slug = `${slugifyFa(source.slug)}-کپی-${Date.now().toString(36)}`;
  const { data: copy, error } = await supabase
    .from("products")
    .insert({
      title: `${source.title} (کپی)`,
      slug,
      short_description: source.short_description,
      description: source.description,
      price: source.price,
      sale_price: source.sale_price,
      stock_quantity: source.stock_quantity,
      is_available: source.is_available,
      is_featured: false,
      is_published: false,
      best_seller_override: null,
    })
    .select("id")
    .single();
  if (error || !copy) return;
  const newId = copy.id;

  const imgs = source.images ?? [];
  if (imgs.length) {
    await supabase.from("product_images").insert(
      imgs.map(
        (i: {
          storage_path: string;
          alt_text: string | null;
          display_order: number;
        }) => ({
          product_id: newId,
          storage_path: i.storage_path,
          alt_text: i.alt_text,
          display_order: i.display_order,
        }),
      ),
    );
  }
  const cats = source.categories ?? [];
  if (cats.length) {
    await supabase
      .from("product_categories")
      .insert(
        cats.map((c: { category_id: string }) => ({
          product_id: newId,
          category_id: c.category_id,
        })),
      );
  }
  const tags = source.tags ?? [];
  if (tags.length) {
    await supabase
      .from("product_tags")
      .insert(
        tags.map((t: { tag_id: string }) => ({
          product_id: newId,
          tag_id: t.tag_id,
        })),
      );
  }
  const opts = source.options ?? [];
  if (opts.length) {
    await supabase.from("product_options").insert(
      opts.map(
        (o: {
          title: string;
          option_type: string;
          options: OptionValue[];
          required: boolean;
        }) => ({
          product_id: newId,
          title: o.title,
          option_type: o.option_type,
          options: o.options,
          required: o.required,
        }),
      ),
    );
  }

  revalidatePath("/admin/products");
  redirect(`/admin/products/${newId}`);
}

/* ------------------------------------------------------------------ */
/*  Categories                                                         */
/* ------------------------------------------------------------------ */

export async function saveCategoryAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = (formData.get("id") as string) || null;
  const row = {
    title: String(formData.get("title") ?? "").trim(),
    slug:
      String(formData.get("slug") ?? "").trim() ||
      slugifyFa(String(formData.get("title") ?? "")),
    description: String(formData.get("description") ?? "").trim() || null,
    image_path: String(formData.get("image_path") ?? "").trim() || null,
    parent_id: String(formData.get("parent_id") ?? "").trim() || null,
    group: String(formData.get("group") ?? "flowers") as
      | "flowers"
      | "occasions"
      | "products",
    display_order: Math.max(
      0,
      Math.round(Number(formData.get("display_order") ?? 0)),
    ),
  };
  if (row.title.length < 2) return;
  const supabase = await createClient();
  if (id) await supabase.from("categories").update(row).eq("id", id);
  else await supabase.from("categories").insert(row);
  revalidatePath("/admin/categories");
  revalidatePath("/");
  redirect("/admin/categories");
}

export async function deleteCategoryAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  await supabase.from("categories").delete().eq("id", id);
  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

/* ------------------------------------------------------------------ */
/*  Tags                                                               */
/* ------------------------------------------------------------------ */

export async function saveTagAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = (formData.get("id") as string) || null;
  const row = {
    title: String(formData.get("title") ?? "").trim(),
    slug:
      String(formData.get("slug") ?? "").trim() ||
      slugifyFa(String(formData.get("title") ?? "")),
    color: String(formData.get("color") ?? "#542342").trim(),
    type: String(formData.get("type") ?? "manual") as "automatic" | "manual",
    display_order: Math.max(
      0,
      Math.round(Number(formData.get("display_order") ?? 0)),
    ),
  };
  if (row.title.length < 2) return;
  const supabase = await createClient();
  if (id) await supabase.from("tags").update(row).eq("id", id);
  else await supabase.from("tags").insert(row);
  revalidatePath("/admin/tags");
  revalidatePath("/");
  redirect("/admin/tags");
}

export async function deleteTagAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  await supabase.from("tags").delete().eq("id", id);
  revalidatePath("/admin/tags");
  redirect("/admin/tags");
}

/* ------------------------------------------------------------------ */
/*  Orders                                                             */
/* ------------------------------------------------------------------ */

export async function updateOrderStatusAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!id || !status) return;
  const supabase = await createClient();
  await supabase.from("orders").update({ status }).eq("id", id);
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath("/admin/orders");
}

export async function addOrderNoteAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  const note = String(formData.get("note") ?? "").trim();
  if (!id || !note) return;
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("internal_notes")
    .eq("id", id)
    .single();
  const existing = (data?.internal_notes ?? "") as string;
  const stamp = new Intl.DateTimeFormat("fa-IR", {
    calendar: "persian",
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date());
  const updated = `${existing ? existing + "\n\n" : ""}📌 ${stamp}\n${note}`;
  await supabase.from("orders").update({ internal_notes: updated }).eq("id", id);
  revalidatePath(`/admin/orders/${id}`);
}

/* ------------------------------------------------------------------ */
/*  Settings                                                           */
/* ------------------------------------------------------------------ */

export async function updateSettingsAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const supabase = await createClient();
  const entries = [
    {
      key: "new_product_days",
      value: String(formData.get("new_product_days") ?? "14"),
    },
    {
      key: "free_delivery_threshold",
      value: String(formData.get("free_delivery_threshold") ?? "3000000"),
    },
    {
      key: "delivery_fee",
      value: String(formData.get("delivery_fee") ?? "120000"),
    },
    {
      key: "announcement",
      value: String(formData.get("announcement") ?? "").trim(),
    },
  ];
  await supabase.from("store_settings").upsert(entries, { onConflict: "key" });
  revalidatePath("/");
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

/* ------------------------------------------------------------------ */
/*  Blog                                                               */
/* ------------------------------------------------------------------ */

export async function saveBlogPostAction(
  prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void prev;
  if (!(await requireAdmin())) return { error: "دسترسی غیرمجاز." };

  const id = (formData.get("id") as string) || null;
  const title = String(formData.get("title") ?? "").trim();
  const slug =
    String(formData.get("slug") ?? "").trim() ||
    slugifyFa(title) ||
    slugifyFa(`${title}-${Date.now()}`);
  const content = String(formData.get("content") ?? "").trim();

  if (title.length < 2) return { error: "عنوان مقاله را وارد کنید." };
  if (content.length < 20)
    return { error: "متن مقاله باید حداقل ۲۰ حرف باشد." };

  const row = {
    title,
    slug,
    excerpt: String(formData.get("excerpt") ?? "").trim() || null,
    content,
    image_path: String(formData.get("image_path") ?? "").trim() || null,
    category: String(formData.get("category") ?? "").trim() || null,
    is_published: formData.get("is_published") === "on",
  };

  const supabase = await createClient();
  let previousSlug: string | null = null;

  if (id) {
    const { data: existing } = await supabase
      .from("blog_posts")
      .select("slug")
      .eq("id", id)
      .maybeSingle();
    previousSlug = existing?.slug ?? null;
    const { error } = await supabase.from("blog_posts").update(row).eq("id", id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from("blog_posts").insert(row);
    if (error) return { error: error.message };
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  if (previousSlug && previousSlug !== slug)
    revalidatePath(`/blog/${previousSlug}`);
  revalidatePath("/admin/blog");
  revalidatePath("/sitemap.xml");
  redirect("/admin/blog?saved=1");
}

export async function deleteBlogPostAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("slug")
    .eq("id", id)
    .maybeSingle();
  await supabase.from("blog_posts").delete().eq("id", id);
  if (data?.slug) revalidatePath(`/blog/${data.slug}`);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  revalidatePath("/sitemap.xml");
  redirect("/admin/blog");
}

/* ------------------------------------------------------------------ */
/*  Custom flower studio                                               */
/* ------------------------------------------------------------------ */

export async function saveCustomArrangementAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = (formData.get("id") as string) || null;
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 2) return;

  const kind = String(formData.get("kind") ?? "bouquet");
  const row = {
    title,
    slug:
      String(formData.get("slug") ?? "").trim() || slugifyFa(title),
    kind: kind === "box" ? "box" : "bouquet",
    description: String(formData.get("description") ?? "").trim() || null,
    base_price: Math.max(
      0,
      Math.round(Number(formData.get("base_price") ?? 0)),
    ),
    max_stems: Math.min(
      100,
      Math.max(1, Math.round(Number(formData.get("max_stems") ?? 25))),
    ),
    image_path: String(formData.get("image_path") ?? "").trim() || null,
    display_order: Math.max(
      0,
      Math.round(Number(formData.get("display_order") ?? 0)),
    ),
    is_active: formData.get("is_active") === "on",
  };

  const supabase = await createClient();
  if (id) await supabase.from("custom_arrangements").update(row).eq("id", id);
  else await supabase.from("custom_arrangements").insert(row);

  revalidatePath("/custom");
  revalidatePath("/admin/custom");
  redirect("/admin/custom?saved=1");
}

export async function deleteCustomArrangementAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  await supabase.from("custom_arrangements").delete().eq("id", id);
  revalidatePath("/custom");
  revalidatePath("/admin/custom");
  redirect("/admin/custom");
}

export async function saveCustomFlowerAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = (formData.get("id") as string) || null;
  const title = String(formData.get("title") ?? "").trim();
  if (title.length < 2) return;

  const color = String(formData.get("color_hex") ?? "").trim();
  const row = {
    title,
    slug:
      String(formData.get("slug") ?? "").trim() || slugifyFa(title),
    description: String(formData.get("description") ?? "").trim() || null,
    price_per_stem: Math.max(
      0,
      Math.round(Number(formData.get("price_per_stem") ?? 0)),
    ),
    color_hex: /^#[0-9a-fA-F]{6}$/.test(color) ? color : null,
    image_path: String(formData.get("image_path") ?? "").trim() || null,
    max_stems: Math.min(
      100,
      Math.max(1, Math.round(Number(formData.get("max_stems") ?? 15))),
    ),
    display_order: Math.max(
      0,
      Math.round(Number(formData.get("display_order") ?? 0)),
    ),
    is_active: formData.get("is_active") === "on",
  };

  const supabase = await createClient();
  if (id) await supabase.from("custom_flowers").update(row).eq("id", id);
  else await supabase.from("custom_flowers").insert(row);

  revalidatePath("/custom");
  revalidatePath("/admin/custom");
  redirect("/admin/custom?saved=1");
}

export async function deleteCustomFlowerAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  await supabase.from("custom_flowers").delete().eq("id", id);
  revalidatePath("/custom");
  revalidatePath("/admin/custom");
  redirect("/admin/custom");
}

/* ------------------------------------------------------------------ */
/*  Messages & newsletter                                              */
/* ------------------------------------------------------------------ */

export async function toggleContactMessageReadAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const read = formData.get("read") === "1";
  const supabase = await createClient();
  await supabase.from("contact_messages").update({ is_read: read }).eq("id", id);
  revalidatePath("/admin/messages");
}

export async function deleteContactMessageAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createClient();
  await supabase.from("contact_messages").delete().eq("id", id);
  revalidatePath("/admin/messages");
}

export async function deleteNewsletterSubscriberAction(formData: FormData) {
  if (!(await requireAdmin())) return;
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return;
  const supabase = await createClient();
  await supabase.from("newsletter_subscribers").delete().eq("email", email);
  revalidatePath("/admin/messages");
}

export async function saveFlowerSubscriptionPlanAction(
  prev: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  void prev;
  if (!(await requireAdmin())) return { error: "دسترسی غیرمجاز." };

  const id = String(formData.get("id") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const slug =
    String(formData.get("slug") ?? "").trim() ||
    slugifyFa(title) ||
    slugifyFa(`${title}-${Date.now()}`);
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price") ?? 0);
  const displayOrder = Number(formData.get("display_order") ?? 0);
  const benefits = String(formData.get("benefits") ?? "")
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (title.length < 2) return { error: "نام طرح را وارد کنید." };
  if (!slug) return { error: "نشانی طرح معتبر نیست." };
  if (description.length < 5)
    return { error: "توضیحات طرح را کامل وارد کنید." };
  if (!Number.isSafeInteger(price) || price < 1)
    return { error: "مبلغ چهار هفته باید عددی معتبر و بیشتر از صفر باشد." };
  if (!Number.isSafeInteger(displayOrder) || displayOrder < 0)
    return { error: "ترتیب نمایش معتبر نیست." };

  const supabase = await createClient();
  const plan = {
    title,
    slug,
    description,
    benefits,
    image_path: String(formData.get("image_path") ?? "").trim() || null,
    price,
    display_order: displayOrder,
    is_published: formData.get("is_published") === "on",
    updated_at: new Date().toISOString(),
  };

  const result = id
    ? await supabase
        .from("flower_subscription_plans")
        .update(plan)
        .eq("id", id)
    : await supabase.from("flower_subscription_plans").insert(plan);
  if (result.error) return { error: result.error.message };

  revalidatePath("/");
  revalidatePath("/subscriptions");
  revalidatePath("/admin/subscriptions");
  redirect("/admin/subscriptions?saved=1");
}

export async function deleteFlowerSubscriptionPlanAction(formData: FormData) {
  if (!(await requireAdmin())) throw new Error("دسترسی غیرمجاز است.");
  const id = String(formData.get("id") ?? "").trim();
  if (!id) throw new Error("شناسه‌ی طرح اشتراک ارسال نشده است.");

  const supabase = await createClient();
  const { error } = await supabase
    .from("flower_subscription_plans")
    .delete()
    .eq("id", id);
  if (error) throw new Error(`حذف طرح اشتراک ناموفق بود: ${error.message}`);

  revalidatePath("/");
  revalidatePath("/subscriptions");
  revalidatePath("/admin/subscriptions");
  redirect("/admin/subscriptions");
}
