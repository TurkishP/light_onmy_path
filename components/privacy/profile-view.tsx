"use client";

import { usePrivacy } from "@/components/privacy/privacy-provider";
import { decorateEntry, demoUserId, getUserByHandle, qtEntries } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export function ProfileView({ handle }: { handle: string }) {
  const privacy = usePrivacy();
  const user = getUserByHandle(handle)!;

  const entries = qtEntries
    .filter((entry) => entry.authorId === user.id)
    .filter((entry) => {
      const resolvedVisibility = privacy.getResolvedVisibility(entry);

      if (user.id === demoUserId) {
        return privacy.isOpenQtProfileLive(user.id) && resolvedVisibility === "public";
      }

      return user.isOpenAccount && resolvedVisibility === "public";
    })
    .sort((left, right) => right.date.localeCompare(left.date))
    .map((entry) => decorateEntry({ ...entry, visibility: privacy.getResolvedVisibility(entry) }));

  const publicProfileLive = privacy.isOpenQtProfileLive(user.id);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.38fr_0.62fr]">
      <aside className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className={`flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br ${user.avatarTone} text-2xl font-semibold text-slate-700`}>
          {user.avatarLabel}
        </div>
        <h1 className="display-font mt-6 text-4xl text-slate-900">{user.displayName}</h1>
        <p className="mt-2 text-sm text-pine">@{user.handle}</p>
        <p className="mt-4 text-sm leading-7 text-slate-600">{user.bio}</p>
        <div className="mt-6 space-y-3 rounded-[30px] bg-white/80 p-5 text-sm leading-7 text-slate-600">
          <p>Favorite verse: {user.favoriteVerse}</p>
          {user.churchVisible && user.churchName ? <p>Church: {user.churchName}</p> : null}
          {user.spiritualRole ? <p>Role: {user.spiritualRole}</p> : null}
          <p>Open QT profile: {publicProfileLive ? "Live" : "Hidden"}</p>
        </div>
      </aside>

      <section className="space-y-4">
        {entries.length === 0 ? (
          <div className="panel rounded-[30px] p-6 text-sm leading-7 text-slate-600">
            This profile is not currently showing any public QT entries. Public sharing remains opt-in and can be hidden instantly with panic
            mode.
          </div>
        ) : null}

        {entries.map((entry) => (
          <article key={entry.id} className="panel rounded-[30px] p-6">
            <p className="text-sm text-slate-500">
              {formatDate(entry.date)} · {entry.passage}
            </p>
            <h2 className="display-font mt-3 text-3xl text-slate-900">{entry.title}</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{entry.reflection}</p>
            <div className="mt-5 rounded-3xl bg-white/80 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Prayer focus</p>
              <p className="mt-2 text-sm leading-6 text-slate-700">{entry.prayerFocus}</p>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
