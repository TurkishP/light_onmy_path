import { notFound } from "next/navigation";
import { getCommentsForEntry, getEntryBySlug, getUserById, visibilityLabels } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default async function QtDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const author = getUserById(entry.authorId)!;
  const comments = getCommentsForEntry(entry.id);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.66fr_0.34fr]">
      <article className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>{formatDate(entry.date)}</span>
          <span>{entry.passage}</span>
          <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700">{visibilityLabels[entry.visibility]}</span>
        </div>
        <h1 className="display-font mt-4 text-5xl leading-none text-slate-900">{entry.title}</h1>
        <p className="mt-4 text-sm leading-8 text-slate-600">{entry.reflection}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">What stood out</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{entry.standout}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">What this reveals about God</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{entry.revealAboutGod}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">How life changes today</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{entry.nextStep}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Prayer</p>
            <p className="mt-3 text-sm leading-7 text-slate-700">{entry.prayer}</p>
          </div>
        </div>
      </article>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Author</p>
          <div className="mt-5 flex items-start gap-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${author.avatarTone} text-sm font-semibold text-slate-700`}>
              {author.avatarLabel}
            </div>
            <div>
              <p className="font-semibold text-slate-900">{author.displayName}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{author.bio}</p>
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
