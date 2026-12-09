"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/storefront/logo";

const NAV = [
  {
    href: "/admin",
    label: "داشبورد",
    icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  },
  {
    href: "/admin/products",
    label: "محصولات",
    icon: "M12 4c1.6 3.9 5.9 4.8 8 12-6 1.8-8.1 2.9-8 8-.1-5.1-2.2-6.2-8-8 2.2-7.2 6.4-8.1 8-12z",
  },
  {
    href: "/admin/subscriptions",
    label: "اشتراک گل هفتگی",
    icon: "M12 3v18M3 12h18M6.5 6.5l11 11m0-11-11 11",
  },
  {
    href: "/admin/categories",
    label: "دسته‌بندی‌ها",
    icon: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z",
  },
  { href: "/admin/tags", label: "برچسب‌ها", icon: "M4 4h6l2 3h8v13H4z" },
  {
    href: "/admin/orders",
    label: "سفارش‌ها",
    icon: "M4 6h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm2-3h12v3H6z",
  },
  {
    href: "/admin/designs",
    label: "طراحی‌های کاربران",
    icon: "M4 20h4l10-10-4-4L4 16v4zM13 5l4 4",
  },
  {
    href: "/admin/custom",
    label: "استودیوی اختصاصی",
    icon: "M12 3c1.2 2.6 3.2 3.6 6 4-2 2-3 4.3-3 7 0 1.4.3 2.7 1 4H8c.7-1.3 1-2.6 1-4 0-2.7-1-5-3-7 2.8-.4 4.8-1.4 6-4z",
  },
  {
    href: "/admin/customers",
    label: "مشتریان",
    icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0",
  },
  {
    href: "/admin/blog",
    label: "مجله",
    icon: "M5 4h14v16H5zM8 8h8M8 12h8M8 16h5",
  },
  {
    href: "/admin/messages",
    label: "پیام‌ها",
    icon: "M4 5h16v12H8l-4 4V5z",
  },
  {
    href: "/admin/media",
    label: "رسانه‌ها",
    icon: "M4 5h16v14H4zM8 10l4 4 2-2 4 4",
  },
  {
    href: "/admin/settings",
    label: "تنظیمات فروشگاه",
    icon: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-3a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14.5 3h-5l-.4 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2l.4 2.6h5l.4-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z",
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/admin"
      ? pathname === "/admin"
      : pathname === href || pathname.startsWith(href + "/");

  return (
    <aside className="fixed inset-y-0 start-0 z-40 flex w-64 flex-col border-e border-line bg-plum text-rose-soft">
      <div className="border-b border-rose/10 p-5">
        <Logo light />
      </div>

      <nav aria-label="منوی مدیریت" className="flex-1 overflow-y-auto p-3">
        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wide text-rose-soft/40">
          مدیریت فروشگاه
        </p>
        <ul className="space-y-1">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-wine text-ivory shadow-card"
                      : "text-rose-soft/75 hover:bg-wine/40 hover:text-ivory"
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4.5 w-4.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path
                      d={item.icon}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-rose/10 p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium text-rose-soft/75 transition-colors hover:bg-wine/40 hover:text-ivory"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path
              d="M14 5h6v6M20 4l-8.5 8.5M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          مشاهده فروشگاه
        </Link>
      </div>
    </aside>
  );
}
