import Link from "next/link";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className="flex flex-wrap items-center gap-2 text-xs text-muted"
    >
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={`${item.label}-${i}`} className="flex items-center gap-2">
            {i > 0 && (
              <svg
                aria-hidden="true"
                className="h-3 w-3 text-muted/50"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M10 4l-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {item.href && !last ? (
              <Link
                href={item.href}
                className="transition-colors hover:text-wine"
              >
                {item.label}
              </Link>
            ) : (
              <span className={last ? "font-bold text-plum" : ""}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
