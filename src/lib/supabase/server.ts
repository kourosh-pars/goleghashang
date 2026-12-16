import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/** Fail fast (instead of hanging) when the Supabase gateway is unreachable. */
function makeFetchWithTimeout(timeoutMs: number) {
  return function fetchWithTimeout(
    input: RequestInfo | URL,
    init?: RequestInit,
  ) {
    const signal = init?.signal ?? AbortSignal.timeout(timeoutMs);
    return fetch(input, { ...init, signal });
  };
}

export function getSupabaseEnv() {
  // Strip trailing slashes so URL joins never produce `//storage/...`.
  const publicUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!publicUrl || !anonKey) {
    throw new Error(
      "پیکربندی Supabase یافت نشد. لطفاً NEXT_PUBLIC_SUPABASE_URL و NEXT_PUBLIC_SUPABASE_ANON_KEY را در فایل .env تنظیم کنید.",
    );
  }
  // Server-side URL (e.g. the Docker network alias) — defaults to the public one.
  const internalUrl = (process.env.SUPABASE_INTERNAL_URL || publicUrl).replace(
    /\/+$/,
    "",
  );
  return { url: internalUrl, publicUrl, anonKey };
}

/**
 * Server-side Supabase client bound to the request cookies.
 * All usages are async because Next.js 16 request APIs are async.
 *
 * Pass `timeoutMs` to override the default fetch timeout (e.g. for file
 * uploads, which can take much longer than a normal DB query).
 */
export async function createClient(options?: { timeoutMs?: number }) {
  const { url, anonKey } = getSupabaseEnv();
  const cookieStore = await cookies();
  const timeoutMs =
    options?.timeoutMs ?? Number(process.env.SUPABASE_FETCH_TIMEOUT_MS ?? 5000);

  return createServerClient(url, anonKey, {
    global: {
      fetch: makeFetchWithTimeout(timeoutMs),
    },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Called from a Server Component — safe to ignore when middleware/action
          // is refreshing sessions (e.g. cookie set from render).
        }
      },
    },
  });
}

/** Get the current authenticated user, or null. */
export async function getUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** Get the current user's profile with their role, or null. */
export async function getUserProfile() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("profiles")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();
  return data ?? null;
}

/** True when the signed-in user is an admin. */
export async function isAdmin(): Promise<boolean> {
  const profile = await getUserProfile();
  return profile?.role === "admin";
}
