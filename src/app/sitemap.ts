import type { MetadataRoute } from "next";
import { createAdminClient } from "@/lib/supabase/admin";
import { SITE_URL } from "@/lib/seo";

// Products, categories and posts live in the database; revalidate hourly so
// newly published pages appear without a redeploy while bots still get a
// cached response.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${base}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/gol-shiraz`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${base}/products`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/subscriptions`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${base}/custom`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${base}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${base}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  try {
    const admin = createAdminClient();
    const [{ data: products }, { data: categories }, { data: posts }] =
      await Promise.all([
        admin
          .from("products")
          .select("slug, updated_at")
          .eq("is_published", true),
        admin.from("categories").select("slug, group"),
        admin
          .from("blog_posts")
          .select("slug, created_at")
          .eq("is_published", true),
      ]);

    for (const p of products ?? []) {
      entries.push({
        url: `${base}/products/${p.slug}`,
        lastModified: new Date(p.updated_at ?? now),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
    for (const c of categories ?? []) {
      entries.push({
        url: `${base}/category/${c.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: c.group === "occasions" ? 0.65 : 0.7,
      });
    }
    for (const post of posts ?? []) {
      entries.push({
        url: `${base}/blog/${post.slug}`,
        lastModified: new Date(post.created_at ?? now),
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  } catch {
    // Supabase not configured — serve the static routes only.
  }

  return entries;
}
