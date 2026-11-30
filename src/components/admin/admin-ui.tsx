import Link from "next/link";
import { cn, faNum, formatToman } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-xl font-black text-plum md:text-2xl">{title}</h1>
        {description ? (
          <p className="mt-1.5 text-xs text-muted">{description}</p>
        ) : null}
      </div>
      {action}
    </div>
  );
}

export function AdminLinkButton({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-bold transition-colors",
        variant === "primary"
          ? "bg-plum text-ivory hover:bg-wine"
          : "border border-line bg-white text-plum hover:border-plum",
      )}
    >
      {children}
    </Link>
  );
}

export function StatCard({
  label,
  value,
  sub,
  icon,
  tone = "default",
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ReactNode;
  tone?: "default" | "gold" | "sage" | "danger";
}) {
  const tones = {
    default: "bg-white border-line",
    gold: "bg-gradient-to-l from-[#f7edd9] to-white border-gold/40",
    sage: "bg-gradient-to-l from-[#e8ede1] to-white border-sage/40",
    danger: "bg-gradient-to-l from-[#f7e4e6] to-white border-danger/30",
  };
  return (
    <div className={cn("rounded-2xl border p-5 shadow-card", tones[tone])}>
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-muted">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-plum shadow-card">
          {icon}
        </span>
      </div>
      <p className="mt-3 text-2xl font-black text-plum">{value}</p>
      {sub ? <p className="mt-1 text-[11px] text-muted">{sub}</p> : null}
    </div>
  );
}

export function AdminTable({
  headers,
  children,
}: {
  headers: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white shadow-card">
      <table className="w-full min-w-[42rem] text-sm">
        <thead>
          <tr className="border-b border-line bg-cream/60 text-start">
            {headers.map((h) => (
              <th
                key={h}
                className="whitespace-nowrap px-4 py-3 text-start text-xs font-bold text-plum"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line/60">{children}</tbody>
      </table>
    </div>
  );
}

export function Money({
  value,
  salePrice,
}: {
  value: number;
  salePrice?: number | null;
}) {
  const sale = salePrice && salePrice > 0 && salePrice < value;
  return (
    <span className="whitespace-nowrap font-bold text-charcoal">
      {formatToman(sale ? salePrice : value)}
      {sale ? (
        <span className="ms-1.5 text-[10px] font-medium text-muted line-through">
          {formatToman(value)}
        </span>
      ) : null}
    </span>
  );
}

export function Toggle({ on, label }: { on: boolean; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold",
        on ? "bg-sage/20 text-olive" : "bg-sand text-muted",
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", on ? "bg-olive" : "bg-muted")}
      />
      {label}
    </span>
  );
}

export function EmptyRow({ colSpan, text }: { colSpan: number; text: string }) {
  return (
    <tr>
      <td
        colSpan={colSpan}
        className="px-4 py-14 text-center text-sm text-muted"
      >
        {text}
      </td>
    </tr>
  );
}

export function NumberCell({ children }: { children: number }) {
  return <span className="font-bold text-charcoal">{faNum(children)}</span>;
}
