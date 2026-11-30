import { getUserProfile } from "@/lib/supabase/server";
import { adminLogoutAction } from "@/actions/auth";

export async function AdminTopbar() {
  const profile = await getUserProfile();
  const name = profile?.full_name || "مدیر";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-ivory/90 px-4 backdrop-blur md:px-8">
      <p className="text-sm font-bold text-plum">پنل مدیریت گل قشنگ</p>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-wine text-sm font-bold text-ivory">
            {name.slice(0, 1)}
          </span>
          <span className="hidden text-sm font-medium text-charcoal sm:block">
            {name}
          </span>
        </div>
        <form action={adminLogoutAction}>
          <button
            type="submit"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-white px-4 text-xs font-bold text-plum transition-colors hover:border-danger hover:text-danger"
          >
            خروج
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path
                d="M9 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3M16 17l5-5-5-5M21 12H9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </form>
      </div>
    </header>
  );
}
