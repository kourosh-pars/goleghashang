"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, MEGA_MENU_SPECIAL } from "@/lib/constants";
import type { CategoryRow } from "@/lib/types";

interface MenuGroup {
  key: string;
  title: string;
  description: string;
  items: CategoryRow[];
}

export function MobileNav({ groups }: { groups: MenuGroup[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  // Hydration-safe "is client" flag (false on the server, true after hydration).
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // Close the drawer on navigation (state adjustment during render).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
    setExpanded(null);
  }

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const overlayAndDrawer = (
    <>
      {/* overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-plum-deep/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      {/*
        drawer — portaled to <body> so it's positioned against the viewport:
        the header uses backdrop-blur, which otherwise becomes the containing
        block for position: fixed descendants (and traps stacking context).
        RTL: `end-0` is the left edge, so it's hidden off-screen with
        `-translate-x-full`.
      */}
      <aside
        role="dialog"
        aria-modal={open}
        aria-label="منوی موبایل"
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-y-0 end-0 z-[70] flex h-dvh w-[85%] max-w-sm flex-col bg-ivory shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          open ? "translate-x-0" : "pointer-events-none -translate-x-full"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
          <span className="text-base font-extrabold text-plum">گل قشنگ</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="بستن منو"
            className="grid h-10 w-10 place-items-center rounded-full bg-cream text-plum transition-colors hover:bg-rose-soft"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav
          aria-label="ناوبری موبایل"
          className="min-h-0 flex-1 overflow-y-auto px-3 py-4"
          onClick={(e) => {
            // Close the drawer when a link is chosen (covers same-route/hash links).
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          <ul className="space-y-1">
            <li>
              <Link
                href="/"
                className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-charcoal hover:bg-rose-soft/40"
              >
                صفحه اصلی
              </Link>
            </li>

            {/* products accordion */}
            <li>
              <button
                type="button"
                onClick={() =>
                  setExpanded(expanded === "products" ? null : "products")
                }
                aria-expanded={expanded === "products"}
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-charcoal hover:bg-rose-soft/40"
              >
                محصولات
                <svg
                  aria-hidden="true"
                  className={`h-4 w-4 text-muted transition-transform duration-300 ${expanded === "products" ? "rotate-180" : ""}`}
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M4 6l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <div
                className={`grid transition-all duration-300 ${expanded === "products" ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              >
                <div className="overflow-hidden">
                  <div className="space-y-4 px-3 pb-3">
                    <Link
                      href="/products"
                      className="block rounded-lg bg-plum/5 px-4 py-2.5 text-xs font-bold text-wine"
                    >
                      همه محصولات
                    </Link>
                    {groups.map((g) => (
                      <div key={g.key}>
                        <p className="mb-1.5 px-2 text-[11px] font-bold text-gold-deep">
                          {g.title}
                        </p>
                        <ul className="space-y-0.5">
                          {g.items.map((c) => (
                            <li key={c.id}>
                              <Link
                                href={`/category/${c.slug}`}
                                className="block rounded-lg px-3 py-2 text-sm text-charcoal/85 hover:bg-rose-soft/40"
                              >
                                {c.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link
                      href={MEGA_MENU_SPECIAL.href}
                      className="block rounded-lg bg-rose-soft/50 px-4 py-2.5 text-xs font-bold text-wine"
                    >
                      {MEGA_MENU_SPECIAL.title} ✦
                    </Link>
                  </div>
                </div>
              </div>
            </li>

            {NAV_ITEMS.filter(
              (n) => n.href !== "/" && n.title !== "محصولات",
            ).map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-charcoal hover:bg-rose-soft/40"
                >
                  {n.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-line p-4">
          <Link
            href="/contact#consult"
            onClick={() => setOpen(false)}
            className="flex h-12 w-full items-center justify-center rounded-full bg-gold text-sm font-bold text-plum-deep shadow-card transition-colors hover:bg-gold-deep hover:text-ivory"
          >
            مشاوره رایگان
          </Link>
          <p className="mt-3 text-center text-[11px] text-muted">
            پشتیبانی: <span dir="ltr">۰۹۱۷ ۷۲۴ ۶۳۵۵</span>
          </p>
        </div>
      </aside>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="باز کردن منو"
        aria-expanded={open}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-white/80 text-plum transition-colors hover:border-gold lg:hidden"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
        >
          <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
        </svg>
      </button>
      {mounted ? createPortal(overlayAndDrawer, document.body) : null}
    </>
  );
}
