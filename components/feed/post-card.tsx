import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { DecoratedEntry } from "@/lib/data/mock";
import { visibilityLabels } from "@/lib/data/mock";
import { clip, formatCompactNumber, formatDate } from "@/lib/utils";

export function PostCard({ entry }: { entry: DecoratedEntry }) {
  return (
    <article className="panel rounded-card p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${entry.author.avatarTone} text-sm font-semibold text-slate-700`}>
            {entry.author.avatarLabel}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-semibold text-slate-900">{entry.author.displayName}</p>
              <Badge variant="neutral">@{entry.author.handle}</Badge>
              <Badge variant={entry.visibility === "public" ? "warm" : entry.visibility === "followers" ? "plum" : "pine"}>
                {visibilityLabels[entry.visibility]}
              </Badge>
            </div>
            <p className="text-sm text-slate-500">
              {formatDate(entry.date)}
              {entry.group ? ` · ${entry.group.name}` : entry.community ? ` · ${entry.community.name}` : ""}
            </p>
          </div>
        </div>

        <Link href={`/qt/${entry.slug}`} className="text-sm font-semibold text-pine">
          자세히 보기
        </Link>
      </div>

      <div className="mt-5 space-y-4">
        <div className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">{entry.passage}</p>
          <h3 className="display-font text-2xl text-slate-900">{entry.title}</h3>
          <p className="text-sm leading-7 text-slate-600">{clip(entry.reflection, 220)}</p>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-3xl bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">오늘 남은 문장</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{entry.standout}</p>
          </div>
          <div className="rounded-3xl bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">오늘의 기도</p>
            <p className="mt-2 text-sm leading-6 text-slate-700">{clip(entry.prayer, 120)}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
          <span>좋아요 {formatCompactNumber(entry.likeCount)}</span>
          <span>댓글 {formatCompactNumber(entry.commentCount)}</span>
          <span>저장 {formatCompactNumber(entry.bookmarkCount)}</span>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
