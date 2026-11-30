"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/providers";

export function CartButton({ className }: { className?: string }) {
  const { count, openCart } = useCart();
  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`سبد خرید — ${count} کالا`}
      className={`relative grid h-11 w-11 place-items-center rounded-full border border-line bg-white/80 text-plum transition-all hover:border-gold hover:bg-white hover:shadow-card ${className ?? ""}`}
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M6.3 8h11.4l-1 12H7.3l-1-12Z" strokeLinejoin="round" />
        <path d="M9 10V6.5a3 3 0 0 1 6 0V10" strokeLinecap="round" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -end-1 grid h-5 min-w-5 place-items-center rounded-full bg-wine px-1 text-[11px] font-bold text-ivory ring-2 ring-ivory">
          {count.toLocaleString("fa-IR")}
        </span>
      )}
    </button>
  );
}

export function NavItem({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group relative py-2 text-sm font-medium transition-colors ${
        active ? "text-plum" : "text-charcoal/80 hover:text-plum"
      }`}
    >
      {children}
      <span
        className={`absolute -bottom-0.5 start-0 h-px bg-gold transition-all duration-300 ${
          active ? "w-full" : "w-0 group-hover:w-full"
        }`}
      />
    </Link>
  );
}

export function useIsActivePath() {
  const pathname = usePathname();
  return (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));
}
