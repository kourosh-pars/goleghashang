"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PageHeader } from "@/components/admin/admin-ui";
import {
  fetchMediaList,
  uploadMediaFile,
  type UploadedMedia,
} from "@/lib/media-client";

export function MediaLibrary() {
  const [files, setFiles] = useState<UploadedMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState<UploadedMedia | null>(null);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function load() {
    try {
      setFiles(await fetchMediaList());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "بارگذاری رسانه‌ها ناموفق بود.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function upload(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files ? Array.from(e.target.files) : [];
    if (selected.length === 0) return;
    setUploading(true);
    setError("");
    try {
      for (const file of selected) {
        await uploadMediaFile(file);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "بارگذاری تصویر ناموفق بود.",
      );
    } finally {
      setUploading(false);
      e.target.value = "";
      await load();
    }
  }

  async function remove(f: UploadedMedia) {
    await fetch(`/api/admin/media?name=${encodeURIComponent(f.name)}`, {
      method: "DELETE",
    });
    setPreview(null);
    load();
  }

  function copy(path: string) {
    navigator.clipboard?.writeText(path).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div>
      <PageHeader
        title="کتابخانه رسانه"
        description="تصاویر محصولات و دسته‌بندی‌ها را اینجا آپلود کنید"
        action={
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-plum px-5 text-xs font-bold text-ivory hover:bg-wine"
          >
            {uploading ? "در حال بارگذاری…" : "+ آپلود تصویر"}
          </button>
        }
      />
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={upload}
        className="hidden"
      />

      {error ? (
        <p
          role="alert"
          className="mb-5 rounded-2xl border border-danger/30 bg-danger/10 px-5 py-4 text-sm font-medium text-danger"
        >
          {error}
        </p>
      ) : null}

      {loading ? (
        <p className="py-20 text-center text-sm text-muted">در حال بارگذاری…</p>
      ) : files.length === 0 ? (
        <div className="grid place-items-center rounded-3xl border border-dashed border-line py-24 text-center">
          <span className="text-4xl">🖼️</span>
          <p className="mt-4 text-sm font-bold text-plum">
            هنوز تصویری آپلود نشده است
          </p>
          <p className="mt-1.5 text-xs text-muted">
            تصاویر اینجا در فرم ویرایش محصول قابل انتخاب هستند.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {files.map((f) => (
            <div
              key={f.path}
              className="group relative overflow-hidden rounded-xl border border-line bg-white shadow-card"
            >
              <button
                type="button"
                onClick={() => setPreview(f)}
                className="relative block aspect-[4/5] w-full"
              >
                <Image
                  src={f.url}
                  alt={f.name}
                  fill
                  sizes="200px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <div className="absolute inset-x-0 bottom-0 flex gap-1 bg-gradient-to-t from-plum/80 to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => copy(f.path)}
                  className="flex-1 rounded-full bg-ivory/90 py-1.5 text-[10px] font-bold text-plum"
                >
                  کپی مسیر
                </button>
                <button
                  type="button"
                  onClick={() => remove(f)}
                  className="rounded-full bg-danger/90 px-2.5 text-[10px] font-bold text-white"
                >
                  حذف
                </button>
              </div>
              <p
                className="truncate px-2 py-1.5 text-[10px] text-muted"
                dir="ltr"
              >
                {f.name}
              </p>
            </div>
          ))}
        </div>
      )}

      {copied ? (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full bg-plum px-5 py-2.5 text-xs font-bold text-ivory shadow-lift">
          مسیر فایل کپی شد
        </div>
      ) : null}

      {preview ? (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-plum-deep/60 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreview(null)}
        >
          <div
            className="max-h-[85dvh] max-w-2xl overflow-hidden rounded-2xl bg-ivory shadow-lift"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <Image
                src={preview.url}
                alt={preview.name}
                width={1200}
                height={1500}
                className="max-h-[65dvh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="absolute top-3 end-3 grid h-9 w-9 place-items-center rounded-full bg-plum/80 text-ivory hover:bg-plum"
                aria-label="بستن"
              >
                ✕
              </button>
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <code className="truncate text-xs text-muted" dir="ltr">
                {preview.path}
              </code>
              <button
                type="button"
                onClick={() => copy(preview.path)}
                className="shrink-0 rounded-full bg-plum px-4 py-2 text-[11px] font-bold text-ivory hover:bg-wine"
              >
                کپی مسیر
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
