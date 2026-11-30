import { cn } from "@/lib/utils";

/** Elegant section heading with eyebrow + title + optional description. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow ? (
        <span className="eyebrow">
          <svg
            aria-hidden="true"
            className="h-3 w-3"
            viewBox="0 0 12 12"
            fill="currentColor"
          >
            <path d="M6 0c1 2.4 3.6 4 6 6-2.4 2-4 3.6-6 6-2-2.4-3.6-4-6-6 2.4-2 4-3.6 6-6z" />
          </svg>
          {eyebrow}
        </span>
      ) : null}
      <h2 className="text-2xl font-bold leading-snug text-plum md:text-3xl lg:text-[2.1rem]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-7 text-muted md:text-base md:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  );
}
