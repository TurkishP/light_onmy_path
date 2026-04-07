"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useUiSettings } from "@/components/layout/ui-settings-provider";
import { PanicBanner } from "@/components/privacy/panic-banner";
import { SessionAvatar } from "@/components/ui/session-avatar";
import { getSessionAvatarLabel, getSessionDisplayName } from "@/lib/auth/session-user";
import { comments, communities, getUserById, groups, profiles, qtEntries } from "@/lib/data/mock";
import { cn } from "@/lib/utils";

type NavIconProps = {
  active?: boolean;
};

type SearchItem = {
  id: string;
  kind: "entry" | "community" | "group" | "profile";
  title: string;
  subtitle: string;
  href: string;
};

type NotificationItem = {
  id: string;
  title: string;
  body: string;
  href: string;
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

function PenIcon(_: NavIconProps) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.8 16.7 15.9 5.6a2.1 2.1 0 1 1 3 3L7.8 19.7l-3.8.8z" />
      <path d="m14.7 6.8 2.5 2.5" />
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

function PanelShell({
  open,
  align = "left",
  title,
  onClose,
  children
}: {
  open: boolean;
  align?: "left" | "right";
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <aside
      className={cn(
        "fixed top-4 z-40 flex w-[min(380px,calc(100vw-2rem))] flex-col rounded-[32px] border border-white/80 bg-white p-5 shadow-[0_22px_60px_rgba(15,23,42,0.22)] transition duration-200",
        align === "left" ? "left-4" : "right-4",
        open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0 pointer-events-none"
      )}
      aria-hidden={!open}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <button type="button" onClick={onClose} aria-label="Close panel" className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600">
          Close
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </aside>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const { language } = useUiSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(true);
  const isMarketing = pathname === "/";
  const isAuth = pathname === "/auth";
  const showAppNav = !isMarketing && !isAuth;
  const isKo = language === "ko";
  const sessionName = getSessionDisplayName(session?.user?.name, "Hana Kim");
  const avatarLabel = getSessionAvatarLabel(session?.user?.name, "HK");
  const navItems = [
    { href: "/feed", label: isKo ? "\ud648" : "Home", icon: HomeIcon },
    { href: "/communities", label: isKo ? "\uacf5\ub3d9\uccb4" : "Community", icon: CommunityIcon },
    { href: "/write", label: "QT", icon: PenIcon },
    { href: "/history", label: isKo ? "\uae30\ub85d" : "Archive", icon: BookmarkIcon },
    { href: "/discover", label: isKo ? "\uc624\ud508 QT" : "Open QT", icon: FlameIcon },
    { href: "/settings", label: isKo ? "\uacc4\uc815" : "Account", icon: UserIcon }
  ];

  const searchItems = useMemo<SearchItem[]>(
    () => [
      ...qtEntries.map((entry) => ({
        id: entry.id,
        kind: "entry" as const,
        title: entry.title,
        subtitle: `${entry.passage} • ${entry.tags.join(", ")}`,
        href: `/qt/${entry.slug}`
      })),
      ...communities.map((community) => ({
        id: community.id,
        kind: "community" as const,
        title: community.name,
        subtitle: community.summary,
        href: `/communities/${community.slug}`
      })),
      ...groups.map((group) => ({
        id: group.id,
        kind: "group" as const,
        title: group.name,
        subtitle: group.summary,
        href: `/groups/${group.slug}`
      })),
      ...profiles.map((profile) => ({
        id: profile.id,
        kind: "profile" as const,
        title: profile.displayName,
        subtitle: `${profile.handle} • ${profile.favoriteVerse}`,
        href: `/profile/${profile.handle}`
      }))
    ],
    []
  );

  const filteredSearchItems = useMemo(() => {
    const lowered = searchQuery.trim().toLowerCase();

    if (!lowered) {
      return searchItems.slice(0, 8);
    }

    return searchItems
      .filter((item) => [item.title, item.subtitle, item.kind].join(" ").toLowerCase().includes(lowered))
      .slice(0, 12);
  }, [searchItems, searchQuery]);

  const notifications = useMemo<NotificationItem[]>(() => {
    const recentCommentItems = comments.slice(0, 2).map((comment) => {
      const author = getUserById(comment.authorId);
      const entry = qtEntries.find((item) => item.id === comment.entryId);

      return {
        id: comment.id,
        title: isKo ? `${author?.displayName ?? "Someone"}\ub2d8\uc774 \ub313\uae00\uc744 \ub0a8\uacbc\uc5b4\uc694` : `${author?.displayName ?? "Someone"} left a comment`,
        body: entry ? (isKo ? `${entry.title} \uae00\uc5d0 \uc0c8 \uc751\ub2f5\uc774 \ub3c4\ucc29\ud588\uc5b4\uc694.` : `New response on ${entry.title}.`) : comment.body,
        href: entry ? `/qt/${entry.slug}` : "/feed"
      };
    });

    return [
      ...recentCommentItems,
      {
        id: "notif-group",
        title: isKo ? "\uc0c8\ubcbd \uae30\ub3c4\ud300 \ub9ac\ub9c8\uc778\ub4dc" : "Dawn prayer group reminder",
        body: isKo ? "\uc624\ub298 QT\ub97c \uadf8\ub8f9\uc5d0 \ub098\ub204\uae30 \uc88b\uc740 \uc2dc\uac04\uc774\uc5d0\uc694." : "A good time to share today's reflection with your group.",
        href: "/groups/dawn-prayer"
      },
      {
        id: "notif-open",
        title: isKo ? "\uc624\ud508 QT \uc18c\uc2dd" : "Open QT update",
        body: isKo ? "\uc624\ub298\uc758 \uacf5\uac1c \ubb35\uc0c1\uc744 \ud655\uc778\ud574\ubcf4\uc138\uc694." : "Check today's public reflections in Open QT.",
        href: "/discover"
      }
    ];
  }, [isKo]);

  function closeAllPanels() {
    setMenuOpen(false);
    setSearchOpen(false);
    setNotificationsOpen(false);
  }

  function openSearch() {
    setMenuOpen(false);
    setNotificationsOpen(false);
    setSearchOpen(true);
  }

  function openNotifications() {
    setMenuOpen(false);
    setSearchOpen(false);
    setNotificationsOpen(true);
    setHasUnreadNotifications(false);
  }

  function handleSearchNavigate(href: string) {
    router.push(href);
    setSearchQuery("");
    closeAllPanels();
  }

  useEffect(() => {
    closeAllPanels();
  }, [pathname]);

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
                <button type="button" className="text-slate-900" aria-label="Menu" onClick={() => setMenuOpen(true)}>
                  <MenuIcon />
                </button>
                <div className="flex items-center gap-4 text-slate-900">
                  <button type="button" aria-label="Search" onClick={openSearch} className="transition hover:scale-[1.03]">
                    <SearchIcon />
                  </button>
                  <button type="button" aria-label="Notifications" onClick={openNotifications} className="relative transition hover:scale-[1.03]">
                    <BellIcon />
                    {hasUnreadNotifications ? <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-[#57e1cf]" /> : null}
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link href="/" className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-sm font-semibold text-white">L</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Light On My Path</p>
                    <p className="text-xs text-slate-500">{isKo ? "\uad50\ud68c \uc804\uccb4 QT \ucee4\ubba4\ub2c8\ud2f0" : "church-wide QT community"}</p>
                  </div>
                </Link>
                <Link href="/auth" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800">
                  {isKo ? "\ub85c\uadf8\uc778" : "Sign in"}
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
        <>
          <nav className="fixed bottom-4 left-1/2 z-20 w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 rounded-[26px] border border-white/90 bg-white/96 px-2 py-2 shadow-[0_16px_40px_rgba(0,0,0,0.14)] backdrop-blur">
            <div className="grid grid-cols-6 gap-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn("flex flex-col items-center gap-1 rounded-[18px] px-1 py-2 text-center", active ? "bg-black text-white shadow-[0_10px_24px_rgba(15,23,42,0.18)]" : "bg-transparent")}
                  >
                    <span className={cn("flex h-7 items-center justify-center", active ? "text-white" : "text-slate-500")}>
                      <Icon active={active} />
                    </span>
                    <span className={cn("text-[11px] font-medium", active ? "text-white" : "text-slate-500")}>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <div
            className={cn(
              "fixed inset-0 z-30 bg-slate-950/28 transition",
              menuOpen || searchOpen || notificationsOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            )}
            onClick={closeAllPanels}
            aria-hidden="true"
          />

          <PanelShell open={menuOpen} align="left" title={isKo ? "\uba54\ub274" : "Menu"} onClose={() => setMenuOpen(false)}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <SessionAvatar
                  image={session?.user?.image}
                  name={session?.user?.name}
                  fallbackLabel={avatarLabel}
                  className="h-14 w-14 rounded-[20px]"
                  labelClassName="text-base font-semibold text-slate-700"
                  imageClassName="rounded-[20px]"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">{sessionName}</p>
                  <p className="mt-1 text-xs text-slate-500">{session?.user?.email ?? (status === "authenticated" ? "Signed in with social auth" : "Demo mode active")}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-[28px] bg-[#f6f6f2] p-4 text-sm leading-6 text-slate-600">
              {status === "authenticated"
                ? isKo
                  ? "\uc18c\uc15c \ud504\ub85c\ud544 \uc815\ubcf4\uac00 \uc571 \uc250\uc5d0 \ubc18\uc601\ub418\uc5b4 \uce74\uce74\uc624 \ub2c9\ub124\uc784\uacfc \ud504\ub85c\ud544 \uc774\ubbf8\uc9c0\uac00 \uacc4\uc815 \ud654\uba74\uae4c\uc9c0 \uc774\uc5b4\uc9d1\ub2c8\ub2e4."
                  : "Your social profile is now available in the app shell, so Kakao nickname and profile image can carry into onboarding and account surfaces."
                : isKo
                  ? "\uce74\uce74\uc624, \uad6c\uae00, \uc560\ud50c, \ub124\uc774\ubc84\ub85c \ub85c\uadf8\uc778\ud558\uba74 \ub370\ubaa8 \ud504\ub85c\ud544 \ub300\uc2e0 \uc2e4\uc81c \ud504\ub85c\ud544 \uc815\ubcf4\uac00 \uc571\uc5d0 \ubc18\uc601\ub429\ub2c8\ub2e4."
                  : "Sign in with Kakao, Google, Apple, or Naver to bring your provider identity into the app instead of the demo profile."}
            </div>

            <nav className="mt-5 grid gap-2">
              {navItems.map((item) => {
                const active = pathname === item.href;

                return (
                  <Link key={item.href} href={item.href} className={cn("rounded-[22px] px-4 py-3 text-sm font-medium", active ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-700")}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-5 flex gap-3">
              <Link href="/onboarding" className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white">
                {isKo ? "\uc628\ubcf4\ub529 \ubcf4\uae30" : "Review onboarding"}
              </Link>
              {status === "authenticated" ? (
                <button type="button" onClick={() => signOut({ callbackUrl: "/auth" })} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                  {isKo ? "\ub85c\uadf8\uc544\uc6c3" : "Sign out"}
                </button>
              ) : (
                <Link href="/auth" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                  {isKo ? "\ub85c\uadf8\uc778" : "Sign in"}
                </Link>
              )}
            </div>
          </PanelShell>

          <PanelShell open={searchOpen} align="right" title={isKo ? "\uac80\uc0c9" : "Search"} onClose={() => setSearchOpen(false)}>
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-3">
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={isKo ? "QT, \uacf5\ub3d9\uccb4, \uadf8\ub8f9, \ud504\ub85c\ud544 \uac80\uc0c9" : "Search QT, communities, groups, profiles"}
                className="w-full rounded-2xl bg-white px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="mt-4 space-y-2">
              {filteredSearchItems.length === 0 ? (
                <div className="rounded-[24px] bg-slate-50 px-4 py-5 text-sm leading-6 text-slate-600">
                  {isKo ? "\uac80\uc0c9 \uacb0\uacfc\uac00 \uc5c6\uc2b5\ub2c8\ub2e4. \ub2e4\ub978 \ub2e8\uc5b4\ub85c \uc2dc\ub3c4\ud574\ubcf4\uc138\uc694." : "No results yet. Try a different keyword."}
                </div>
              ) : (
                filteredSearchItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSearchNavigate(item.href)}
                    className="block w-full rounded-[24px] bg-slate-50 px-4 py-4 text-left transition hover:bg-slate-100"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{item.kind}</span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.subtitle}</p>
                  </button>
                ))
              )}
            </div>
          </PanelShell>

          <PanelShell open={notificationsOpen} align="right" title={isKo ? "\uc54c\ub9bc" : "Notifications"} onClose={() => setNotificationsOpen(false)}>
            <div className="space-y-3">
              {notifications.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSearchNavigate(item.href)}
                  className="block w-full rounded-[24px] bg-slate-50 px-4 py-4 text-left transition hover:bg-slate-100"
                >
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                </button>
              ))}
            </div>
          </PanelShell>
        </>
      ) : null}
    </div>
  );
}
