import "server-only";

/** Wrap a server data call so a missing/unreachable Supabase never crashes the page. */
export async function safeGet<T>(
  fn: () => Promise<T>,
): Promise<{ data: T | null; error: string | null }> {
  try {
    return { data: await fn(), error: null };
  } catch (e) {
    const message = e instanceof Error ? e.message : "خطای ناشناخته";
    return { data: null, error: message };
  }
}

export function DataUnavailable({
  message,
  hint,
}: {
  message?: string;
  hint?: string;
}) {
  return (
    <div className="shell py-20">
      <div className="mx-auto max-w-xl rounded-3xl border border-gold/30 bg-cream p-8 text-center shadow-soft">
        <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-rose-soft text-2xl">
          🌸
        </div>
        <h2 className="mb-2 text-lg font-bold text-plum">
          اتصال به فروشگاه برقرار نشد
        </h2>
        <p className="text-sm leading-7 text-muted">
          {message ?? "پایگاه داده در دسترس نیست."}
        </p>
        {hint ? (
          <p className="mt-3 text-xs leading-6 text-muted/80">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}
