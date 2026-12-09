import "server-only";
import { createClient } from "@/lib/supabase/server";
import type {
  BlogPostRow,
  CategoryRow,
  CatalogFilters,
  CustomArrangementRow,
  CustomBuilderCatalog,
  CustomFlowerRow,
  CustomerRow,
  FlowerSubscriptionPlanRow,
  OrderItemRow,
  OrderRow,
  OrderWithItems,
  ProductImageRow,
  ProductLabels,
  ProductOptionRow,
  ProductRow,
  ProductWithMeta,
  TagRow,
} from "@/lib/types";
import { DEFAULT_STORE_SETTINGS } from "@/lib/constants";
import { effectivePrice as effectivePriceFromUtils } from "@/lib/utils";

export const PAGE_SIZE = 12;

/* ------------------------------------------------------------------ */
/*  Settings                                                           */
/* ------------------------------------------------------------------ */

export interface StoreSettings {
  new_product_days: number;
  free_delivery_threshold: number;
  delivery_fee: number;
  announcement: string;
}

export async function getStoreSettings(): Promise<StoreSettings> {
  const supabase = await createClient();
  const { data } = await supabase.from("store_settings").select("key, value");
  const map: Record<string, string> = Object.fromEntries(
    (data ?? []).map((row: { key: string; value: string }) => [
      row.key,
      row.value,
    ]),
  );
  return {
    new_product_days: Number(
      map.new_product_days ?? DEFAULT_STORE_SETTINGS.new_product_days,
    ),
    free_delivery_threshold: Number(
      map.free_delivery_threshold ??
        DEFAULT_STORE_SETTINGS.free_delivery_threshold,
    ),
    delivery_fee: Number(
      map.delivery_fee ?? DEFAULT_STORE_SETTINGS.delivery_fee,
    ),
    announcement: map.announcement ?? "",
  };
}

/* ------------------------------------------------------------------ */
/*  Categories                                                         */
/* ------------------------------------------------------------------ */

export async function getCategories(group?: string): Promise<CategoryRow[]> {
  const supabase = await createClient();
  let query = supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true })
    .order("title", { ascending: true });
  if (group) query = query.eq("group", group);
  const { data } = await query;
  return (data ?? []) as CategoryRow[];
}

/** Categories with children nested (parent_id links). */
export function nestCategories(categories: CategoryRow[]): CategoryRow[] {
  const byParent = new Map<string | null, CategoryRow[]>();
  for (const c of categories) {
    const list = byParent.get(c.parent_id) ?? [];
    list.push(c);
    byParent.set(c.parent_id, list);
  }
  const walk = (parentId: string | null): CategoryRow[] =>
    (byParent.get(parentId) ?? []).map(
      (c) =>
        ({ ...c, children: walk(c.id) }) as CategoryRow & {
          children: CategoryRow[];
        },
    );
  return walk(null);
}

export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryRow | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return (data as CategoryRow) ?? null;
}

/* ------------------------------------------------------------------ */
/*  Product catalog                                                    */
/* ------------------------------------------------------------------ */

interface BestSellerCount {
  product_id: string;
  total_qty: number;
}

/**
 * Real best-seller counts, derived from completed/paid order items —
 * never fabricated. Runs inside a security-definer SQL function.
 */
export async function getBestSellerCounts(): Promise<Map<string, number>> {
  const supabase = await createClient();
  const map = new Map<string, number>();
  const { data } = await supabase.rpc("get_best_seller_counts");
  for (const row of (data ?? []) as BestSellerCount[]) {
    map.set(row.product_id, Number(row.total_qty));
  }
  return map;
}

interface RawProductRow extends ProductRow {
  images: ProductImageRow[];
  categories: { category: CategoryRow }[];
  tags: { tag: TagRow }[];
  options: ProductOptionRow[];
}

function normalizeProduct(raw: RawProductRow): ProductWithMeta {
  return {
    ...raw,
    images: raw.images ?? [],
    categories: (raw.categories ?? []).map((c) => c.category).filter(Boolean),
    tags: (raw.tags ?? []).map((t) => t.tag).filter(Boolean),
    options: raw.options ?? [],
  };
}

export async function fetchAllProducts(): Promise<ProductWithMeta[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(
      "*, images:product_images(*), categories:product_categories(category:categories(*)), tags:product_tags(tag:tags(*)), options:product_options(*)",
    )
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  return ((data ?? []) as unknown as RawProductRow[]).map(normalizeProduct);
}

export interface ProductCatalogResult {
  items: ProductWithMeta[];
  total: number;
  pages: number;
}

/** Compute automatic labels for a product from real order data + settings. */
export function productLabels(
  product: ProductRow,
  bestSellerCounts: Map<string, number>,
  settings: Pick<StoreSettings, "new_product_days">,
): ProductLabels {
  const age = Date.now() - new Date(product.created_at).getTime();
  const isNew =
    age >= 0 && age < settings.new_product_days * 24 * 60 * 60 * 1000;
  const autoBestSeller = (bestSellerCounts.get(product.id) ?? 0) > 0;
  const isBestSeller =
    product.best_seller_override === null
      ? autoBestSeller
      : product.best_seller_override;
  return {
    isNew,
    isBestSeller,
    isDiscounted:
      (product.sale_price ?? 0) > 0 &&
      (product.sale_price as number) < product.price,
    isOutOfStock: !product.is_available || product.stock_quantity <= 0,
  };
}

/** Effective (currently payable) price. */
export function effectivePrice(
  product: Pick<ProductRow, "price" | "sale_price">,
): number {
  return effectivePriceFromUtils(product);
}

/** Products published within the freshness window (automatic «جدید» label). */
export function selectNewArrivals(
  products: ProductWithMeta[],
  days: number,
  now: number = Date.now(),
): ProductWithMeta[] {
  const cutoff = days * 24 * 60 * 60 * 1000;
  return [...products]
    .filter((p) => now - new Date(p.created_at).getTime() < cutoff)
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    );
}

export async function listProducts(
  filters: CatalogFilters = {},
): Promise<ProductCatalogResult> {
  const [all, bestSellers] = await Promise.all([
    fetchAllProducts(),
    getBestSellerCounts(),
  ]);

  const q = filters.q?.trim() ?? "";
  const items = all.filter((p) => {
    if (
      q &&
      !(
        p.title.includes(q) ||
        (p.short_description ?? "").includes(q) ||
        (p.description ?? "").includes(q)
      )
    ) {
      return false;
    }
    if (filters.category) {
      const ids = filters.category.split(",");
      if (!p.categories.some((c) => ids.includes(c.slug) || ids.includes(c.id)))
        return false;
    }
    if (filters.occasion) {
      const ids = filters.occasion.split(",");
      if (!p.categories.some((c) => ids.includes(c.slug) || ids.includes(c.id)))
        return false;
    }
    const price = effectivePrice(p);
    if (filters.minPrice != null && price < filters.minPrice) return false;
    if (filters.maxPrice != null && price > filters.maxPrice) return false;
    if (filters.inStockOnly && (p.stock_quantity <= 0 || !p.is_available))
      return false;
    if (filters.featured && !p.is_featured) return false;
    return true;
  });

  const sales = (p: ProductWithMeta) => bestSellers.get(p.id) ?? 0;
  switch (filters.sort ?? "newest") {
    case "newest":
      items.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      break;
    case "cheapest":
      items.sort((a, b) => effectivePrice(a) - effectivePrice(b));
      break;
    case "most_expensive":
      items.sort((a, b) => effectivePrice(b) - effectivePrice(a));
      break;
    case "best_selling":
    case "popular":
      items.sort(
        (a, b) =>
          sales(b) - sales(a) ||
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      break;
  }

  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, filters.page ?? 1), pages);
  const slice = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return { items: slice, total, pages };
}

export async function getProductBySlug(
  slug: string,
): Promise<ProductWithMeta | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(
      "*, images:product_images(*), categories:product_categories(category:categories(*)), tags:product_tags(tag:tags(*)), options:product_options(*)",
    )
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (!data) return null;
  return normalizeProduct(data as unknown as RawProductRow);
}

export async function getRelatedProducts(
  product: ProductWithMeta,
  limit = 4,
): Promise<ProductWithMeta[]> {
  const all = await fetchAllProducts();
  const categoryIds = new Set(product.categories.map((c) => c.id));
  const scored = all
    .filter((p) => p.id !== product.id)
    .map((p) => {
      const shared = p.categories.filter((c) => categoryIds.has(c.id)).length;
      return { p, shared };
    })
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        new Date(b.p.created_at).getTime() - new Date(a.p.created_at).getTime(),
    );
  return scored.slice(0, limit).map((s) => s.p);
}

/* ------------------------------------------------------------------ */
/*  Orders & customers (admin)                                         */
/* ------------------------------------------------------------------ */

export async function getOrders(): Promise<OrderWithItems[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .order("created_at", { ascending: false });
  return (data ?? []) as unknown as OrderWithItems[];
}

export async function getOrderById(id: string): Promise<OrderWithItems | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("id", id)
    .maybeSingle();
  return (data as OrderWithItems) ?? null;
}

export async function getCustomers(): Promise<CustomerRow[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("customers")
    .select("*")
    .order("created_at", { ascending: false });
  return (data ?? []) as CustomerRow[];
}

export async function getAdminStats() {
  const supabase = await createClient();
  const [products, orders, customers, bestSellers, customItems] =
    await Promise.all([
      supabase.from("products").select("id, stock_quantity, is_published"),
      supabase.from("orders").select("id, status, total, created_at"),
      supabase.from("customers").select("id"),
      getBestSellerCounts(),
      supabase
        .from("order_items")
        .select("order_id, product_id")
        .is("product_id", null),
    ]);

  const allOrders = (orders.data ?? []) as Pick<
    OrderRow,
    "status" | "total" | "created_at"
  >[];
  const valid = allOrders.filter(
    (o) => o.status !== "cancelled" && o.status !== "pending_payment",
  );

  return {
    totalProducts: products.data?.length ?? 0,
    totalOrders: allOrders.length,
    totalSales: valid.reduce((sum, o) => sum + (o.total ?? 0), 0),
    pendingOrders: allOrders.filter((o) => o.status === "pending_payment")
      .length,
    totalCustomers: customers.data?.length ?? 0,
    customOrders: new Set(
      (customItems.data ?? []).map((r: { order_id: string }) => r.order_id),
    ).size,
    outOfStock:
      products.data?.filter((p) => p.stock_quantity <= 0 || !p.is_published)
        .length ?? 0,
    bestSellers,
    ordersByDay: salesSeries(allOrders),
    statusCounts: allOrders.reduce<Record<string, number>>((acc, o) => {
      acc[o.status] = (acc[o.status] ?? 0) + 1;
      return acc;
    }, {}),
  };
}

function salesSeries(
  orders: Pick<OrderRow, "status" | "total" | "created_at">[],
): { label: string; value: number }[] {
  const days = 14;
  const buckets: { label: string; value: number }[] = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const next = new Date(d.getTime() + 24 * 60 * 60 * 1000);
    const value = orders
      .filter((o) => o.status !== "cancelled" && o.status !== "pending_payment")
      .filter((o) => {
        const t = new Date(o.created_at).getTime();
        return t >= d.getTime() && t < next.getTime();
      })
      .reduce((s, o) => s + o.total, 0);
    const label = new Intl.DateTimeFormat("fa-IR", {
      calendar: "persian",
      day: "numeric",
      month: "numeric",
    }).format(d);
    buckets.push({ label, value });
  }
  return buckets;
}

/* ------------------------------------------------------------------ */
/*  Custom flower builder                                              */
/* ------------------------------------------------------------------ */

export async function getCustomBuilderCatalog(): Promise<CustomBuilderCatalog> {
  const supabase = await createClient();
  const [arrangements, flowers] = await Promise.all([
    supabase
      .from("custom_arrangements")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true }),
    supabase
      .from("custom_flowers")
      .select("*")
      .eq("is_active", true)
      .order("display_order", { ascending: true }),
  ]);
  return {
    arrangements: (arrangements.data ?? []) as CustomArrangementRow[],
    flowers: (flowers.data ?? []) as CustomFlowerRow[],
  };
}

/* ------------------------------------------------------------------ */
/*  Blog                                                               */
/* ------------------------------------------------------------------ */

export async function getBlogPosts(): Promise<BlogPostRow[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("is_published", true)
    .order("created_at", { ascending: false });
  return (data ?? []) as BlogPostRow[];
}

export async function getBlogPostBySlug(
  slug: string,
): Promise<BlogPostRow | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  return (data as BlogPostRow) ?? null;
}

/* ------------------------------------------------------------------ */
/*  Weekly flower subscriptions                                        */
/* ------------------------------------------------------------------ */

export async function getFlowerSubscriptionPlans(): Promise<FlowerSubscriptionPlanRow[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flower_subscription_plans")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });
  if (error) throw new Error(`اشتراک‌های گل بارگذاری نشدند: ${error.message}`);
  return (data ?? []) as FlowerSubscriptionPlanRow[];
}

export async function getFlowerSubscriptionPlanBySlug(
  slug: string,
): Promise<FlowerSubscriptionPlanRow | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("flower_subscription_plans")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();
  if (error) throw new Error(`طرح اشتراک بارگذاری نشد: ${error.message}`);
  return (data as FlowerSubscriptionPlanRow) ?? null;
}

export type { OrderRow, OrderItemRow };
