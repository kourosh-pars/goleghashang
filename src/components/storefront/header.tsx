import Link from "next/link";
import { Logo } from "@/components/storefront/logo";
import { CartButton } from "@/components/storefront/nav-bits";
import { MobileNav } from "@/components/storefront/mobile-nav";
import { safeGet } from "@/components/data-unavailable";
import { getCategories, getStoreSettings } from "@/lib/queries";
import { MEGA_MENU_GROUPS, MEGA_MENU_SPECIAL } from "@/lib/constants";
import type { CategoryRow } from "@/lib/types";

export async function Header() {
  const [{ data: categories }, { data: settings }] = await Promise.all([
    safeGet(async () => getCategories()),
    safeGet(() => getStoreSettings()),
  ]);

  const byGroup = (group: string) =>
    (categories ?? []).filter((c) => c.group === group).slice(0, 8);

  const groups = MEGA_MENU_GROUPS.map((g) => ({
    ...g,
    items: byGroup(g.key),
  }));

  return (
    <header className="sticky top-0 z-50 w-full max-w-full">
      {/* announcement bar */}
      {settings?.announcement ? (
        <div className="bg-plum text-rose-soft">
          <div className="shell flex min-h-9 items-center justify-center gap-2 py-1.5 text-center text-xs font-medium">
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-gold"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 0c1.3 3.2 4.8 4 8 8-3.2 4-4.8 4.8-8 8-3.2-3.2-4.8-4-8-8 3.2-4 4.8-4.8 8-8z" />
            </svg>
            <span className="min-w-0 truncate sm:whitespace-normal">
              {settings.announcement}
            </span>
          </div>
        </div>
      ) : null}

      <div className="border-b border-line/70 bg-ivory/90 backdrop-blur-lg">
        <div className="shell flex h-[4.5rem] min-w-0 items-center justify-between gap-2 sm:gap-4">
          <div className="min-w-0 shrink-0">
            <Logo />
          </div>

          {/* desktop nav */}
          <nav
            aria-label="ناوبری اصلی"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            <NavLink href="/">صفحه اصلی</NavLink>
            <MegaMenu label="محصولات" groups={groups} />
            <NavLink href="/gol-shiraz">گل شیراز</NavLink>
            <NavLink href="/subscriptions">گل اشتراکی</NavLink>
            <NavLink href="/custom">گل سفارشی</NavLink>
            <NavLink href="/contact">تماس با ما</NavLink>
            <NavLink href="/about">درباره ما</NavLink>
            <NavLink href="/blog">قشنگ جان</NavLink>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <Link
              href="/contact#consult"
              className="hidden h-11 items-center rounded-full bg-gold px-6 text-sm font-bold text-plum-deep shadow-card transition-all hover:-translate-y-px hover:bg-gold-deep hover:text-ivory hover:shadow-soft md:inline-flex"
            >
              مشاوره رایگان
            </Link>
            <CartButton />
            <MobileNav groups={groups} />
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group relative py-2 text-sm font-medium text-charcoal/80 transition-colors hover:text-plum"
    >
      {children}
      <span className="absolute -bottom-0.5 start-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
    </Link>
  );
}

interface MenuGroup {
  key: string;
  title: string;
  description: string;
  items: CategoryRow[];
}

function MegaMenu({ label, groups }: { label: string; groups: MenuGroup[] }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1.5 py-2 text-sm font-medium text-charcoal/80 transition-colors hover:text-plum"
        aria-haspopup="true"
      >
        {label}
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5 text-muted transition-transform duration-300 group-hover:rotate-180"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* panel */}
      <div className="invisible absolute start-1/2 top-full z-50 w-[min(44rem,calc(100vw-2rem))] translate-x-1/2 translate-y-3 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 xl:w-[min(46rem,calc(100vw-2rem))]">
        <div className="overflow-hidden rounded-2xl border border-line bg-ivory shadow-lift">
          <div className="grid grid-cols-3 gap-px bg-line/60">
            {groups.map((g) => (
              <div key={g.key} className="bg-ivory p-6">
                <p className="eyebrow mb-1">{g.title}</p>
                <p className="mb-4 text-[11px] leading-5 text-muted">
                  {g.description}
                </p>
                <ul className="space-y-1">
                  {g.items.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/category/${c.slug}`}
                        className="group/item flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-charcoal/85 transition-colors hover:bg-rose-soft/40 hover:text-plum"
                      >
                        <svg
                          aria-hidden="true"
                          className="h-3 w-3 shrink-0 text-gold transition-transform duration-300 group-hover/item:-translate-x-0.5"
                          viewBox="0 0 12 12"
                          fill="currentColor"
                        >
                          <path d="M6 0c1 2.4 3.6 4 6 6-2.4 2-4 3.6-6 6-2-2.4-3.6-4-6-6 2.4-2 4-3.6 6-6z" />
                        </svg>
                        {c.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link
            href={MEGA_MENU_SPECIAL.href}
            className="group/special flex items-center justify-between gap-4 border-t border-line bg-gradient-to-l from-rose-soft/60 to-cream px-6 py-4 transition-colors hover:from-rose-soft"
          >
            <span>
              <span className="block text-sm font-bold text-wine">
                {MEGA_MENU_SPECIAL.title}
              </span>
              <span className="mt-0.5 block text-xs text-muted">
                {MEGA_MENU_SPECIAL.description}
              </span>
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-plum text-ivory transition-transform duration-300 group-hover/special:-translate-x-1">
              <svg
                aria-hidden="true"
                className="h-4 w-4 rotate-180"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M6 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
