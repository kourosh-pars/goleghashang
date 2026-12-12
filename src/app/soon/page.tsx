import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "به‌زودی",
  robots: { index: false, follow: false },
};

export default function SoonPage() {
  return (
    <div className="grid min-h-[70dvh] place-items-center bg-ivory px-6 py-20 text-center">
      <div>
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-rose-soft/60 text-4xl">
          🌷
        </span>
        <h1 className="mt-6 text-3xl font-black text-plum md:text-4xl">
          به‌زودی
        </h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          این صفحه به‌زودی در دسترس خواهد بود.
        </p>
      </div>
    </div>
  );
}
