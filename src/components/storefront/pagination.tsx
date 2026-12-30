import Link from "next/link";
import { faNum } from "@/lib/utils";

/** Server-side pagination with Persian digits. */
export function Pagination({
  page,
  pages,
  baseParams,
  basePath = "/products",
}: {
  page: number;
  pages: number;
  baseParams: URLSearchParams;
  basePath?: string;
}) {
  if (pages <= 1) return null;

  const pageUrl = (p: number) => {
    const params = new URLSearchParams(baseParams.toString());
    if (p > 1) params.set("page", String(p));
    else params.delete("page");
    const query = params.toString();
    return query ? `${basePath}?${query}` : basePath;
  };

  const window = (() => {
    const nums: number[] = [];
    const start = Math.max(1, page - 2);
    const end = Math.min(pages, start + 4);
    for (let i = start; i <= end; i++) nums.push(i);
    return nums;
  })();

  return (
    <nav
      aria-label="صفحه‌بندی"
      className="mt-12 flex items-center justify-center gap-2"
    >
      <Link
        href={pageUrl(page - 1)}
        aria-disabled={page <= 1}
        className={`grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-plum transition-colors hover:border-gold ${
          page <= 1 ? "pointer-events-none opacity-40" : ""
        }`}
        aria-label="صفحه قبل"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M10 4l-4 4 4 4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>

      {window[0] > 1 ? (
        <>
          <PageLink href={pageUrl(1)}>۱</PageLink>
          {window[0] > 2 ? <span className="px-1 text-muted">…</span> : null}
        </>
      ) : null}

      {window.map((p) => (
        <PageLink
          key={p}
          href={pageUrl(p)}
          active={p === page}
          aria-current={p === page ? "page" : undefined}
        >
          {faNum(p)}
        </PageLink>
      ))}

      {window[window.length - 1] < pages ? (
        <>
          {window[window.length - 1] < pages - 1 ? (
            <span className="px-1 text-muted">…</span>
          ) : null}
          <PageLink href={pageUrl(pages)}>{faNum(pages)}</PageLink>
        </>
      ) : null}

      <Link
        href={pageUrl(page + 1)}
        aria-disabled={page >= pages}
        className={`grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-plum transition-colors hover:border-gold ${
          page >= pages ? "pointer-events-none opacity-40" : ""
        }`}
        aria-label="صفحه بعد"
      >
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M6 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
    </nav>
  );
}

function PageLink({
  href,
  children,
  active,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  "aria-current"?: "page";
}) {
  return (
    <Link
      href={href}
      aria-current={rest["aria-current"]}
      className={`grid h-11 min-w-11 place-items-center rounded-full border px-2 text-sm font-bold transition-colors ${
        active
          ? "border-plum bg-plum text-ivory"
          : "border-line bg-white text-plum hover:border-gold"
      }`}
    >
      {children}
    </Link>
  );
}
