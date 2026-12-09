/** Row types matching the database schema in supabase/migrations. */

export interface CategoryRow {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  image_path: string | null;
  parent_id: string | null;
  group: "flowers" | "occasions" | "products";
  display_order: number;
  created_at: string;
}

export interface ProductRow {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  price: number;
  sale_price: number | null;
  stock_quantity: number;
  is_available: boolean;
  is_featured: boolean;
  is_published: boolean;
  /** Manual override for the automatic best-seller label (null = automatic). */
  best_seller_override: boolean | null;
  created_at: string;
  updated_at: string;
}

export interface ProductImageRow {
  id: string;
  product_id: string;
  storage_path: string;
  alt_text: string | null;
  display_order: number;
}

export interface TagRow {
  id: string;
  title: string;
  slug: string;
  color: string | null;
  type: "automatic" | "manual";
  display_order: number;
}

export interface ProductTagRow {
  product_id: string;
  tag_id: string;
}

export interface ProductCategoryRow {
  product_id: string;
  category_id: string;
}

export interface OptionValue {
  label: string;
  price: number;
}

export interface ProductOptionRow {
  id: string;
  product_id: string;
  title: string;
  option_type: "select" | "radio" | "checkbox";
  options: OptionValue[];
  required: boolean;
}

export interface OrderRow {
  id: string;
  customer_id: string | null;
  order_number: string;
  status: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  customer_name: string;
  customer_phone: string;
  delivery_date: string | null;
  delivery_time: string | null;
  recipient_name: string | null;
  recipient_phone: string | null;
  delivery_address: string;
  gift_message: string | null;
  notes: string | null;
  internal_notes: string | null;
  created_at: string;
}

export interface OrderItemRow {
  id: string;
  order_id: string;
  product_id: string | null;
  product_title: string;
  product_image: string | null;
  quantity: number;
  unit_price: number;
  selected_options: Record<string, string>;
}

export interface CustomerRow {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  created_at: string;
}

export interface StoreSettingRow {
  key: string;
  value: string;
}

/** Vase type for the custom flower builder (bouquet or box). */
export interface CustomArrangementRow {
  id: string;
  slug: string;
  title: string;
  kind: "bouquet" | "box";
  description: string | null;
  base_price: number;
  max_stems: number;
  image_path: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

/** A flower the customer can pick (and count) in the custom builder. */
export interface CustomFlowerRow {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  price_per_stem: number;
  color_hex: string | null;
  image_path: string | null;
  max_stems: number;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export interface CustomBuilderCatalog {
  arrangements: CustomArrangementRow[];
  flowers: CustomFlowerRow[];
}

export interface BlogPostRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string | null;
  image_path: string | null;
  category: string | null;
  is_published: boolean;
  created_at: string;
}

export interface FlowerSubscriptionPlanRow {
  id: string;
  title: string;
  slug: string;
  description: string;
  benefits: string[];
  image_path: string | null;
  price: number;
  display_order: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

/** Product joined with its relations, as returned by the catalog queries. */
export interface ProductWithMeta extends ProductRow {
  images: ProductImageRow[];
  categories: CategoryRow[];
  tags: TagRow[];
  options: ProductOptionRow[];
}

/** Order joined with its items. */
export interface OrderWithItems extends OrderRow {
  items: OrderItemRow[];
}

export interface CartLine {
  productId: string;
  title: string;
  slug: string;
  image: string | null;
  price: number;
  quantity: number;
  /** selected option labels, e.g. { "سایز": "متوسط", "گلدان": "بدون گلدان" } */
  options: Record<string, string>;
  /** total price for this line including option price adjustments */
  lineTotal: number;
}

export interface CartState {
  lines: CartLine[];
}

export interface CatalogFilters {
  q?: string;
  category?: string;
  occasion?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  featured?: boolean;
  sort?: "newest" | "best_selling" | "cheapest" | "most_expensive" | "popular";
  page?: number;
}

/** Automatic labels computed for a product from real order data + settings. */
export interface ProductLabels {
  isNew: boolean;
  isBestSeller: boolean;
  isDiscounted: boolean;
  isOutOfStock: boolean;
}
