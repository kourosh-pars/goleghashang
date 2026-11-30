import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-ivory">
      <div className="shell grid min-h-[60dvh] place-items-center py-20">
        <div className="text-center">
          <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-rose-soft/60 text-5xl">
            🥀
          </span>
          <h1 className="mt-6 text-5xl font-black text-plum">۴۰۴</h1>
          <p className="mt-3 text-base font-bold text-charcoal">
            این گل را پیدا نکردیم
          </p>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-muted">
            صفحه‌ای که دنبالش بودید وجود ندارد یا جابه‌جا شده است. شاید یکی از
            گل‌های ما بهتر باشد!
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center rounded-full bg-plum px-7 text-sm font-bold text-ivory transition-colors hover:bg-wine"
            >
              صفحه اصلی
            </Link>
            <Link
              href="/products"
              className="inline-flex h-12 items-center rounded-full border border-plum/25 px-7 text-sm font-bold text-plum transition-colors hover:border-plum"
            >
              مشاهده محصولات
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
