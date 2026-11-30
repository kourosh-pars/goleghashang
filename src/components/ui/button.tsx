import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentProps } from "react";

type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "gold"
  | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 select-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary:
    "bg-plum text-ivory hover:bg-wine shadow-card hover:shadow-soft hover:-translate-y-px active:translate-y-0",
  secondary:
    "bg-rose-soft text-plum hover:bg-rose/70 border border-rose/40 hover:-translate-y-px active:translate-y-0",
  outline:
    "border border-plum/25 text-plum bg-transparent hover:border-plum hover:bg-plum/5",
  ghost: "text-plum hover:bg-plum/5",
  gold: "bg-gold text-plum-deep hover:bg-gold-deep hover:text-ivory shadow-card hover:shadow-soft hover:-translate-y-px active:translate-y-0",
  danger: "bg-danger text-ivory hover:brightness-95",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm rounded-full",
  md: "h-11 px-6 text-sm rounded-full",
  lg: "h-13 px-8 text-base rounded-full",
};

interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
  size?: Size;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

interface ButtonLinkProps extends ComponentProps<typeof Link> {
  variant?: Variant;
  size?: Size;
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function Badge({
  className,
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <span
      style={style}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none",
        className,
      )}
    >
      {children}
    </span>
  );
}
