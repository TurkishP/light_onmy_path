import { notFound } from "next/navigation";
import { getOpenEntriesForUser, getUserByHandle } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default async function ProfilePage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const user = getUserByHandle(handle);

  if (!user) {
    notFound();
  }

  const entries = getOpenEntriesForUser(user.id);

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
        </div>
      </aside>

      <section className="space-y-4">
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
