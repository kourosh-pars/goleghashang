import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { safeGet, DataUnavailable } from "@/components/data-unavailable";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/queries";
import { formatJalali } from "@/lib/utils";
import { BLOG_CATEGORIES } from "@/lib/constants";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { data: post } = await safeGet(() => getBlogPostBySlug(slug));
  if (!post) return { title: "مقاله یافت نشد" };
  return { title: post.title, description: post.excerpt ?? undefined };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [{ data: post, error }, { data: all }] = await Promise.all([
    safeGet(() => getBlogPostBySlug(slug)),
    safeGet(() => getBlogPosts()),
  ]);

  if (error) return <DataUnavailable message={error} />;
  if (!post) notFound();

  const paragraphs = (post.content ?? "").split(/\n\n+/).filter(Boolean);
  const related = (all ?? []).filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="bg-ivory">
      <article>
        <header className="border-b border-line bg-cream/70">
          <div className="shell max-w-3xl py-10 md:py-14">
            <Breadcrumbs
              items={[
                { label: "صفحه اصلی", href: "/" },
                { label: "قشنگ جان", href: "/blog" },
                { label: post.title },
              ]}
            />
            <span className="eyebrow mt-6">
              {BLOG_CATEGORIES.find((c) => c.slug === post.category)?.title ??
                "مقاله"}
            </span>
            <h1 className="mt-3 text-2xl font-black leading-[1.5] text-plum md:text-4xl md:leading-[1.45]">
              {post.title}
            </h1>
            <p className="mt-4 text-xs text-muted">
              منتشر شده در {formatJalali(post.created_at)}
            </p>
          </div>
        </header>

        <div className="shell max-w-3xl py-10">
          {post.image_path ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] rounded-tl-[0.7rem] shadow-soft">
              <Image
                src={post.image_path}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="mt-8 space-y-6">
            {paragraphs.map((p, i) => (
              <p key={i} className="text-[15px] leading-9 text-charcoal/85">
                {p.replace(/\n/g, " ")}
              </p>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-gold/30 bg-cream p-6 text-center">
            <p className="text-sm font-bold text-plum">
              🌸 برای هدیه بعدی‌تان به گل قشنگ سر بزنید
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex h-11 items-center rounded-full bg-plum px-7 text-sm font-bold text-ivory transition-colors hover:bg-wine"
            >
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <div className="shell pb-16">
          <h2 className="mb-6 text-xl font-black text-plum">بخوانید</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/blog/${r.slug}`}
                className="group overflow-hidden rounded-[1.4rem] rounded-tl-[0.6rem] border border-line bg-white shadow-card transition-shadow hover:shadow-soft"
              >
                <span className="relative block aspect-[16/10] overflow-hidden">
                  {r.image_path ? (
                    <Image
                      src={r.image_path}
                      alt={r.title}
                      fill
                      sizes="30vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  ) : (
                    <span className="grid h-full place-items-center bg-rose-soft/50 text-4xl">
                      🌸
                    </span>
                  )}
                </span>
                <span className="block p-4">
                  <span className="line-clamp-2 text-sm font-bold leading-6 text-plum group-hover:text-wine">
                    {r.title}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
