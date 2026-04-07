"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanicBanner } from "@/components/privacy/panic-banner";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/feed", label: "Home", icon: HomeIcon },
  { href: "/communities", label: "Community", icon: CommunityIcon },
  { href: "/history", label: "Archive", icon: BookmarkIcon },
  { href: "/discover", label: "Open QT", icon: FlameIcon },
  { href: "/profile/hana-kim", label: "Account", icon: UserIcon }
];

type NavIconProps = {
  active?: boolean;
};

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h11" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4 4" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6.8 16.8h10.4l-1.3-1.8v-3.7a3.9 3.9 0 0 0-7.8 0V15z" />
      <path d="M10 18.5a2.3 2.3 0 0 0 4 0" />
    </svg>
  );
}

function HomeIcon({ active }: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 10.5L12 4l8 6.5" />
      <path d="M6.5 10.5V20h11v-9.5" />
      {active ? <path d="M9.5 20v-4.5h5V20" /> : null}
    </svg>
  );
}

function CommunityIcon(_: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5.5 16.8c0-2.3 2.4-4.1 5.4-4.1s5.4 1.8 5.4 4.1" />
      <path d="M10.9 11.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
      <path d="M18.6 17.1c0-1.5-1-2.7-2.5-3.4" />
    </svg>
  );
}

function BookmarkIcon(_: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 4.8h10a1 1 0 0 1 1 1V20l-6-3.7L6 20V5.8a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function FlameIcon(_: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13.6 4.6c.3 2.2-1 3.3-2.2 4.7-1.1 1.2-2 2.4-2 4.3a4.6 4.6 0 0 0 9.2.1c0-3.3-2.1-4.6-3.3-6.4-.8-1.1-1.4-1.8-1.7-2.7Z" />
    </svg>
  );
}

function UserIcon(_: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 19c1.7-2.8 4.1-4.2 7-4.2s5.3 1.4 7 4.2" />
    </svg>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isMarketing = pathname === "/";
  const isAuth = pathname === "/auth";
  const showAppNav = !isMarketing && !isAuth;

  return (
    <div className="app-stage">
      <div
        className={cn(
          "mx-auto min-h-screen",
          showAppNav ? "w-full max-w-6xl px-4 pb-28 pt-4 sm:px-6 lg:px-8" : "w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6 lg:px-8"
        )}
      >
        <div className={cn(showAppNav ? "panel-strong min-h-[calc(100vh-2rem)] rounded-[36px] px-5 pb-28 pt-4 sm:px-7" : "min-h-screen")}>
          <header className={cn("flex items-center justify-between", showAppNav ? "pb-7 pt-2" : "rounded-[28px] px-2 py-4")}>
            {showAppNav ? (
              <>
                <button type="button" className="text-slate-900" aria-label="Menu">
                  <MenuIcon />
                </button>
                <div className="flex items-center gap-4 text-slate-900">
                  <button type="button" aria-label="Search">
                    <SearchIcon />
                  </button>
                  <button type="button" aria-label="Notifications" className="relative">
                    <BellIcon />
                    <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-[#57e1cf]" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/" className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-semibold text-white">
                    L
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Light On My Path</p>
                    <p className="text-xs text-slate-500">church-wide QT community</p>
                  </div>
                </Link>
                <Link href="/auth" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800">
                  Sign in
                </Link>
              </>
            )}
          </header>

          <main className={cn("safe-bottom", showAppNav ? "" : "pt-6")}>
            <PanicBanner />
            {children}
          </main>
        </div>
      </div>

      {showAppNav ? (
        <nav className="fixed bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 rounded-[26px] border border-white/90 bg-white/96 px-2 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.14)] backdrop-blur">
          <div className="grid grid-cols-5 gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 rounded-[18px] px-1 py-2 text-center">
                  <span className={cn("flex h-7 items-center justify-center", active ? "text-[#37d6c2]" : "text-slate-500")}>
                    <Icon active={active} />
                  </span>
                  <span className={cn("text-[11px] font-medium", active ? "text-[#37d6c2]" : "text-slate-500")}>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </div>
  );
}
