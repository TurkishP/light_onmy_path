"use client";

import { VisibilityControl } from "@/components/privacy/visibility-control";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import { decorateEntry, getCommentsForEntry, getEntryBySlug } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export function QtDetailView({ slug }: { slug: string }) {
  const privacy = usePrivacy();
  const entry = getEntryBySlug(slug)!;
  const resolvedEntry = decorateEntry({ ...entry, visibility: privacy.getResolvedVisibility(entry) });
  const comments = getCommentsForEntry(entry.id);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.66fr_0.34fr]">
      <article className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>{formatDate(resolvedEntry.date)}</span>
          <span>{resolvedEntry.passage}</span>
        </div>
        <h1 className="display-font mt-4 text-5xl leading-none text-slate-900">{resolvedEntry.title}</h1>
        <div className="mt-4">
          <VisibilityControl entry={resolvedEntry} />
        </div>
        <p className="mt-6 text-sm leading-8 text-slate-600">{resolvedEntry.reflection}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">What stood out</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{resolvedEntry.standout}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">What this reveals about God</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{resolvedEntry.revealAboutGod}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">How life changes today</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{resolvedEntry.nextStep}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Prayer</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{resolvedEntry.prayer}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Author</p>
          <div className="mt-5 flex items-start gap-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${resolvedEntry.author.avatarTone} text-sm font-semibold text-slate-700`}>
              {resolvedEntry.author.avatarLabel}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{resolvedEntry.author.displayName}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{resolvedEntry.author.bio}</p>
            </div>
          </div>
        </div>

        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Comments</p>
          <div className="mt-5 space-y-3">
            {comments.map((comment) => (
              <div key={comment.id} className="rounded-3xl bg-white/75 p-4">
                <p className="font-semibold text-slate-900">{comment.author.displayName}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{comment.body}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
