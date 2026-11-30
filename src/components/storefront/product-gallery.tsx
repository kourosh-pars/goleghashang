"use client";

import Image from "next/image";
import { useState } from "react";
import { resolveImageUrl } from "@/lib/utils";

export function ProductGallery({
  images,
  title,
}: {
  images: { storage_path: string; alt_text: string | null }[];
  title: string;
}) {
  const [active, setActive] = useState(0);
  const list =
    images.length > 0 ? images : [{ storage_path: "", alt_text: title }];
  const current = list[Math.min(active, list.length - 1)];

  return (
    <div className="flex flex-col-reverse gap-4 lg:flex-row">
      {/* thumbnails */}
      {list.length > 1 ? (
        <div
          className="flex gap-3 lg:flex-col"
          role="tablist"
          aria-label="تصاویر محصول"
        >
          {list.map((img, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === Math.min(active, list.length - 1)}
              onClick={() => setActive(i)}
              className={`relative aspect-[4/5] w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all md:w-20 ${
                i === Math.min(active, list.length - 1)
                  ? "border-gold shadow-card"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              {img.storage_path ? (
                <Image
                  src={resolveImageUrl(img.storage_path)}
                  alt={img.alt_text ?? `${title} ${i + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <span className="grid h-full w-full place-items-center bg-rose-soft text-xl">
                  🌸
                </span>
              )}
            </button>
          ))}
        </div>
      ) : null}

      {/* main image */}
      <div className="relative flex-1 overflow-hidden rounded-[1.8rem] rounded-tl-[0.8rem] bg-cream shadow-soft">
        <div className="aspect-[4/5]">
          {current.storage_path ? (
            <Image
              src={resolveImageUrl(current.storage_path)}
              alt={current.alt_text ?? title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-rose-soft/50 text-6xl">
              🌸
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
