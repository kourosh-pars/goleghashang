import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  AdminLinkButton,
  AdminTable,
  EmptyRow,
  PageHeader,
  Toggle,
} from "@/components/admin/admin-ui";
import { deleteBlogPostAction } from "@/actions/admin";
import { BLOG_CATEGORIES } from "@/lib/constants";
import { formatJalaliShort, faNum } from "@/lib/utils";
import type { BlogPostRow } from "@/lib/types";

export const metadata = {
  title: "مجله | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminBlogPage(
  props: PageProps<"/admin/blog">,
) {
  const searchParams = await props.searchParams;
  const q = typeof searchParams.q === "string" ? searchParams.q.trim() : "";
  const saved = searchParams.saved === "1";

  const supabase = await createClient();
  let query = supabase
    .from("blog_posts")
    .select("*")
    .order("created_at", { ascending: false });
  if (q) query = query.ilike("title", `%${q}%`);
  const { data: posts } = await query;

  return (
    <div>
      <PageHeader
        title="مدیریت مجله «قشنگ جان»"
        description={`${faNum(posts?.length ?? 0)} نوشته ثبت شده است`}
        action={
          <AdminLinkButton href="/admin/blog/new">
            + نوشته جدید
          </AdminLinkButton>
        }
      />

      {saved ? (
        <div className="mb-5 rounded-2xl border border-sage/40 bg-sage/15 px-5 py-4 text-sm font-bold text-olive">
          ✓ مقاله با موفقیت ذخیره شد.
        </div>
      ) : null}

      <form className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex min-w-0 flex-1 items-center rounded-full border border-line bg-white px-4 focus-within:border-gold">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="جستجو در عنوان مقاله‌ها…"
            className="h-11 w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-11 rounded-full bg-plum px-6 text-xs font-bold text-ivory hover:bg-wine"
        >
          جستجو
        </button>
        {q ? (
          <Link
            href="/admin/blog"
            className="text-xs font-bold text-muted hover:text-plum"
          >
            حذف جستجو
          </Link>
        ) : null}
      </form>

      <AdminTable
        headers={["عنوان", "دسته‌بندی", "وضعیت", "تاریخ", "عملیات"]}
      >
        {(posts ?? []).length === 0 ? (
          <EmptyRow colSpan={5} text="مقاله‌ای یافت نشد." />
        ) : (
          (posts as BlogPostRow[]).map((post) => (
            <tr
              key={post.id}
              className="transition-colors hover:bg-cream/50"
            >
              <td className="px-4 py-3.5">
                <Link
                  href={`/admin/blog/${post.id}`}
                  className="text-xs font-bold text-charcoal hover:text-wine"
                >
                  {post.title}
                </Link>
                <p className="mt-0.5 text-[10px] text-muted" dir="ltr">
                  /blog/{post.slug}
                </p>
              </td>
              <td className="px-4 py-3.5 text-xs text-muted">
                {BLOG_CATEGORIES.find((c) => c.slug === post.category)?.title ??
                  "—"}
              </td>
              <td className="px-4 py-3.5">
                <Toggle
                  on={post.is_published}
                  label={post.is_published ? "منتشر شده" : "پیش‌نویس"}
                />
              </td>
              <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted">
                {formatJalaliShort(post.created_at)}
              </td>
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/blog/${post.id}`}
                    className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-plum hover:bg-rose-soft"
                  >
                    ویرایش
                  </Link>
                  <form action={deleteBlogPostAction}>
                    <input type="hidden" name="id" value={post.id} />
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
