import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import { getBlogPosts } from "@/lib/queries";
import { formatJalali } from "@/lib/utils";
import { BLOG_CATEGORIES } from "@/lib/constants";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "قشنگ جان — مجله گل و گیاه و راهنمای خرید گل در شیراز",
  description:
    "مجله قشنگ جان؛ راهنمای نگهداری گل، ایده‌های هدیه، آشنایی با گونه‌های گل و نکات خرید گل تازه در شیراز از گل قشنگ.",
  path: "/blog",
  keywords: [
    "مجله گل و گیاه",
    "راهنمای نگهداری گل",
    "نگهداری گل آپارتمانی",
    "ایده هدیه گل",
    "خرید گل در شیراز",
  ],
  imageAlt: "مجله گل و گیاه قشنگ جان",
});

export default async function BlogPage() {
  const { data: posts, error } = await safeGet(() => getBlogPosts());

  if (error) return <DataUnavailable message={error} />;

  const list = posts ?? [];
  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    url: absoluteUrl("/blog"),
    name: "قشنگ جان — مجله گل و گیاه گل قشنگ",
    description:
      "مجله گل و گیاه قشنگ جان؛ نگهداری گل، ایده‌های هدیه و دانستنی‌های دنیای گل.",
    inLanguage: "fa-IR",
    publisher: { "@id": `${absoluteUrl("/")}#florist` },
    blogPost: list.slice(0, 20).map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.created_at,
    })),
  };

  return (
    <div className="bg-ivory">
      <JsonLd
        data={[
          blogLd,
          breadcrumbSchema([
            { name: "صفحه اصلی", url: "/" },
            { name: "قشنگ جان", url: "/blog" },
          ]),
        ]}
      />
      {/* header */}
      <div className="border-b border-line bg-cream/70">
        <div className="shell py-12 md:py-16">
          <Breadcrumbs
            items={[{ label: "صفحه اصلی", href: "/" }, { label: "قشنگ جان" }]}
          />
          <span className="eyebrow mt-6">مجله گل و گیاه گل قشنگ</span>
          <h1 className="mt-3 text-3xl font-black text-plum md:text-4xl">
            قشنگ جان
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-muted md:text-base">
            اینجا از گل‌ها می‌نویسیم؛ از نگهداری‌شان، از زبانشان و از لحظه‌هایی
            که با گل زیباتر می‌شوند.
          </p>
        </div>
      </div>

      <div className="shell py-10 md:py-14">
        {list.length === 0 ? (
          <p className="py-16 text-center text-sm text-muted">
            هنوز نوشته‌ای منتشر نشده است.
          </p>
        ) : (
          <>
            {/* featured post */}
            <article className="group grid overflow-hidden rounded-[1.8rem] rounded-tl-[0.7rem] border border-line bg-white shadow-card md:grid-cols-2">
              <Link
                href={`/blog/${list[0].slug}`}
                className="relative block aspect-[16/10] md:aspect-auto"
              >
                {list[0].image_path ? (
                  <Image
                    src={list[0].image_path}
                    alt={list[0].title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <span className="grid h-full place-items-center bg-rose-soft/50 text-5xl">
                    🌸
                  </span>
                )}
              </Link>
              <div className="flex flex-col justify-center p-7 md:p-10">
                <span className="text-xs font-bold text-gold-deep">
                  {BLOG_CATEGORIES.find((c) => c.slug === list[0].category)
                    ?.title ?? "مقاله"}
                </span>
                <h2 className="mt-3 text-xl font-black leading-[1.5] text-plum transition-colors group-hover:text-wine md:text-2xl">
                  <Link href={`/blog/${list[0].slug}`}>{list[0].title}</Link>
                </h2>
                <p className="mt-3 line-clamp-2 text-sm leading-7 text-muted">
                  {list[0].excerpt}
                </p>
                <p className="mt-5 text-xs text-muted">
                  {formatJalali(list[0].created_at)}
                </p>
              </div>
            </article>

            {/* rest */}
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.slice(1).map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-[1.4rem] rounded-tl-[0.6rem] border border-line bg-white shadow-card transition-shadow duration-500 hover:shadow-soft"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[16/10] overflow-hidden"
                  >
                    {post.image_path ? (
                      <Image
                        src={post.image_path}
                        alt={post.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 30vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                    ) : (
                      <span className="grid h-full place-items-center bg-rose-soft/50 text-4xl">
                        🌸
                      </span>
                    )}
                  </Link>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold text-gold-deep">
                      {BLOG_CATEGORIES.find((c) => c.slug === post.category)
                        ?.title ?? "مقاله"}
                    </span>
                    <h3 className="mt-2 text-base font-bold leading-7 text-plum transition-colors group-hover:text-wine">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-6 text-muted">
                      {post.excerpt}
                    </p>
                    <p className="mt-auto pt-4 text-[11px] text-muted">
                      {formatJalali(post.created_at)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
