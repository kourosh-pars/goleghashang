import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/admin/admin-ui";
import { BlogPostForm } from "@/components/admin/blog-form";
import { deleteBlogPostAction } from "@/actions/admin";
import type { BlogPostRow } from "@/lib/types";

export const metadata = {
  title: "ویرایش مقاله | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminBlogEditPage(
  props: PageProps<"/admin/blog/[id]">,
) {
  const { id } = await props.params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!data) notFound();
  const post = data as BlogPostRow;

  return (
    <div>
      <PageHeader
        title="ویرایش مقاله"
        description={post.title}
        action={
          <div className="flex items-center gap-3">
            <Link
              href={`/blog/${post.slug}`}
              target="_blank"
              className="text-xs font-bold text-gold-deep hover:text-wine"
            >
              مشاهده در سایت ↗
            </Link>
            <form action={deleteBlogPostAction}>
              <input type="hidden" name="id" value={post.id} />
              <button
                type="submit"
                className="inline-flex h-10 items-center rounded-full border border-danger/30 bg-white px-5 text-xs font-bold text-danger transition-colors hover:bg-danger/10"
              >
                حذف مقاله
              </button>
            </form>
          </div>
        }
      />
      <BlogPostForm post={post} />
    </div>
  );
}
