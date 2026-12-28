"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Floating version switcher — a build-time preview affordance for browsing
// the design explorations side by side. Should be removed before production.
//
// Lives bottom-right, stacked directly above the CoachLauncher pill (which
// is 97px tall at md, 12/24px off the bottom edge) so the two never collide.
// The offset is fixed rather than measured so the switcher stays put when
// you hop to a version that doesn't mount the launcher.
//
// Route-aware: /product has its own V1/V4 pair, so switching there keeps you
// on the product page instead of yanking you back to the homepage. Any route
// without explorations renders nothing.
type Version = { label: string; href: string };

const SETS: ReadonlyArray<{
  name: string;
  matches: (pathname: string) => boolean;
  versions: readonly Version[];
}> = [
  {
    name: "Product",
    matches: (p) => p === "/product" || p.startsWith("/product/"),
    versions: [
      { label: "V1", href: "/product" },
      { label: "V4", href: "/product/v4" },
    ],
  },
  {
    name: "Home",
    matches: (p) => p === "/" || /^\/v[234](\/|$)/.test(p),
    versions: [
      { label: "V1", href: "/" },
      { label: "V2", href: "/v2" },
      { label: "V3", href: "/v3" },
      { label: "V4", href: "/v4" },
    ],
  },
];

export function VersionToggle() {
  const pathname = usePathname() ?? "/";
  const set = SETS.find((s) => s.matches(pathname));
  if (!set) return null;

  // Exact match wins; otherwise the deepest href this path sits under.
  const activeHref =
    set.versions.find((v) => v.href === pathname)?.href ??
    set.versions
      .filter((v) => v.href !== "/" && pathname.startsWith(`${v.href}/`))
      .sort((a, b) => b.href.length - a.href.length)[0]?.href ??
    set.versions[0].href;

  return (
    <div
      className="pointer-events-auto fixed bottom-[76px] right-3 z-[60] md:bottom-[132px] md:right-6"
      aria-label={`${set.name} design version switcher`}
    >
      <div className="inline-flex items-center gap-1 rounded-full border border-ink/10 bg-white/85 p-1 pl-2.5 shadow-[0_6px_24px_-8px_rgba(15,20,25,0.25)] backdrop-blur">
        <span className="mr-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-ink-subtle">
          {set.name}
        </span>
        {set.versions.map((v) => {
          const active = v.href === activeHref;
          return (
            <Link
              key={v.href}
              href={v.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-2.5 py-1 text-[12px] font-medium tracking-[-0.005em] transition-colors ${
                active ? "bg-ink text-white" : "text-ink-soft hover:bg-ink/5 hover:text-ink"
              }`}
            >
              {v.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
