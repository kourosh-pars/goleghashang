import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="گل قشنگ — صفحه اصلی"
    >
      <span className="relative block h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-plum shadow-card ring-1 ring-gold/40 transition-transform duration-500 group-hover:rotate-3">
        <span className="absolute inset-x-0 top-1/2 aspect-[3/1] -translate-y-1/2">
          <Image
            src="/logo/logo.png"
            alt=""
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-xl font-extrabold tracking-tight",
            light ? "text-ivory" : "text-plum",
          )}
        >
          گل قشنگ
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-medium",
            light ? "text-rose/90" : "text-gold-deep",
          )}
        >
          بوتیک آنلاین گل و گیاه
        </span>
      </span>
    </Link>
  );
}
