"use client";

import { useActionState } from "react";
import { saveBlogPostAction, type AdminActionState } from "@/actions/admin";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";
import { BLOG_CATEGORIES } from "@/lib/constants";
import type { BlogPostRow } from "@/lib/types";

const initialState: AdminActionState = { error: null };

export function BlogPostForm({ post }: { post?: BlogPostRow }) {
  const [state, formAction, pending] = useActionState(
    saveBlogPostAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="grid gap-6 lg:grid-cols-[1fr_20rem]"
    >
      <input type="hidden" name="id" value={post?.id ?? ""} />

      <div className="space-y-5">
        {state.error ? (
          <div
            role="alert"
            className="rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm font-medium text-danger"
          >
            {state.error}
          </div>
        ) : null}

        <section className="space-y-4 rounded-2xl border border-line bg-white p-6 shadow-card">
          <div>
            <Label htmlFor="post-title">عنوان مقاله *</Label>
            <Input
              id="post-title"
              name="title"
              required
              defaultValue={post?.title ?? ""}
              placeholder="مثلاً: ۷ نکته برای نگهداری طولانی‌تر گل‌ها"
            />
          </div>
          <div>
            <Label htmlFor="post-slug">نشانی (slug)</Label>
            <Input
              id="post-slug"
              name="slug"
              dir="ltr"
              className="text-left"
              defaultValue={post?.slug ?? ""}
              placeholder="نگهداری-طولانی-گل"
            />
            <p className="mt-1.5 text-[11px] text-muted">
              اگر خالی بماند از روی عنوان ساخته می‌شود.
            </p>
          </div>
          <div>
            <Label htmlFor="post-excerpt">خلاصه</Label>
            <Textarea
              id="post-excerpt"
              name="excerpt"
              rows={2}
              defaultValue={post?.excerpt ?? ""}
              placeholder="یک یا دو جمله که در لیست مجله نمایش داده می‌شود."
            />
          </div>
          <div>
            <Label htmlFor="post-content">متن مقاله *</Label>
            <Textarea
              id="post-content"
              name="content"
              rows={16}
              required
              defaultValue={post?.content ?? ""}
              placeholder={"متن مقاله را بنویسید…\n\nبا یک خط خالی بین پاراگراف‌ها، پاراگراف جدید ساخته می‌شود."}
            />
            <p className="mt-1.5 text-[11px] text-muted">
              هر پاراگراف را با یک خط خالی از پاراگراف بعدی جدا کنید.
            </p>
          </div>
        </section>
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-6 shadow-card lg:sticky lg:top-24">
        <div>
          <Label htmlFor="post-category">دسته‌بندی</Label>
          <Select
            id="post-category"
            name="category"
            defaultValue={post?.category ?? BLOG_CATEGORIES[0].slug}
          >
            {BLOG_CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="post-image">تصویر شاخص</Label>
          <Input
            id="post-image"
            name="image_path"
            dir="ltr"
            className="text-left"
            defaultValue={post?.image_path ?? ""}
            placeholder="/images/products/…"
          />
        </div>
        <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 text-xs font-bold text-charcoal">
          انتشار مقاله
          <input
            type="checkbox"
            name="is_published"
            defaultChecked={post?.is_published ?? true}
            className="h-4.5 w-4.5 accent-wine"
          />
        </label>

        <button
          type="submit"
          disabled={pending}
          className="flex h-11 w-full items-center justify-center rounded-full bg-plum text-sm font-bold text-ivory transition-colors hover:bg-wine disabled:opacity-60"
        >
          {pending ? "در حال ذخیره…" : "ذخیره مقاله"}
        </button>
        {post ? (
          <p className="text-center text-[11px] text-muted">
            برای دیدن مقاله در سایت، باید منتشر شده باشد.
          </p>
        ) : null}
      </aside>
    </form>
  );
}
