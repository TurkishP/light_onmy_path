"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/feed", label: "Feed" },
  { href: "/write", label: "Write" },
  { href: "/communities", label: "Community" },
  { href: "/discover", label: "Open QT" },
  { href: "/session", label: "Session" }
];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isMarketing = pathname === "/";
  const isAuth = pathname === "/auth";
  const showAppNav = !isMarketing && !isAuth;

  return (
    <div className="page-glow">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-28 pt-4 sm:px-6 lg:px-8">
        <header
          className={cn(
            "flex items-center justify-between rounded-[28px] px-4 py-4 sm:px-6",
            isMarketing ? "bg-transparent" : "panel"
          )}
        >
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pine text-sm font-semibold text-white shadow-soft">
              L
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Light On My Path</p>
              <p className="text-xs text-slate-500">church-wide QT community</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition",
                  pathname === item.href ? "bg-pine text-white" : "text-slate-600 hover:bg-white/70"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={showAppNav ? "/profile/hana-kim" : "/auth"}
              className="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700"
            >
              {showAppNav ? "My profile" : "Sign in"}
            </Link>
          </div>
        </header>

        <main className="safe-bottom flex-1 pt-6">{children}</main>
      </div>

      {showAppNav ? (
        <nav className="fixed bottom-4 left-1/2 z-20 w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 rounded-full border border-white/80 bg-white/88 px-2 py-2 shadow-soft backdrop-blur md:hidden">
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-2 py-3 text-center text-xs font-semibold",
                    active ? "bg-pine text-white" : "text-slate-600"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
