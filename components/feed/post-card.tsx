"use client";

import Link from "next/link";
import type { DecoratedEntry } from "@/lib/data/mock";
import { VisibilityControl } from "@/components/privacy/visibility-control";
import { formatCompactNumber } from "@/lib/utils";

export function PostCard({ entry }: { entry: DecoratedEntry }) {
  return (
    <article className="rounded-[24px] bg-[#fafaf7] p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className={`flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br ${entry.author.avatarTone} text-sm font-semibold text-slate-800`}>
              {entry.author.avatarLabel}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{entry.author.displayName}</p>
              <p className="text-xs text-slate-500">@{entry.author.handle}</p>
            </div>
          </div>
          <VisibilityControl entry={entry} compact />
        </div>

        <Link href={`/qt/${entry.slug}`} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
          Detail
        </Link>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span>Likes {formatCompactNumber(entry.likeCount)}</span>
        <span>Comments {formatCompactNumber(entry.commentCount)}</span>
        <span>Saves {formatCompactNumber(entry.bookmarkCount)}</span>
      </div>
    </article>
  );
}
