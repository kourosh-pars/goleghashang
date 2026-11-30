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
      <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-ivory shadow-card ring-1 ring-rose/40 transition-transform duration-500 group-hover:rotate-12">
        <Image
          src="/logo.svg"
          alt=""
          width={40}
          height={40}
          className="h-9 w-9"
        />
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
