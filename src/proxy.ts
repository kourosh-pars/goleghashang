import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabaseEnv } from "@/lib/supabase/server";

const PUBLIC_PATHS = [
  "/contact",
  "/contact-us",
  "/subscriptions",
  "/checkout",
  "/order",
  "/developer",
  "/dev",
];

function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname === "/soon" ||
    pathname.startsWith("/admin") ||
    isPublicPath(pathname)
  ) {
    return NextResponse.next();
  }

  const { url, anonKey } = getSupabaseEnv();
  let response = NextResponse.next({ request });
  const supabase = createServerClient(url, anonKey, {
    global: {
      fetch(input, init) {
        const timeoutMs = Number(process.env.SUPABASE_FETCH_TIMEOUT_MS ?? 5000);
        return fetch(input, {
          ...init,
          signal: init?.signal ?? AbortSignal.timeout(timeoutMs),
        });
      },
    },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    const { data: profile, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (error) throw error;
    if (profile?.role === "admin") return response;
  }

  const destination = pathname === "/" ? "/subscriptions" : "/soon";
  const redirectResponse = NextResponse.redirect(
    new URL(destination, request.url),
  );
  response.cookies
    .getAll()
    .forEach((cookie) => redirectResponse.cookies.set(cookie));
  return redirectResponse;
}

export const config = {
  matcher: [
    "/((?!api/|_next/|favicon.ico$|robots.txt$|sitemap.xml$|opengraph-image$|logo.svg$|logo/|images/).*)",
  ],
};
