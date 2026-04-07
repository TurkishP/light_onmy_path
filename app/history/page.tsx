"use client";

import Link from "next/link";
import { useState } from "react";
import { VisibilityControl } from "@/components/privacy/visibility-control";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import { decorateEntry, demoUserId, qtEntries } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default function HistoryPage() {
  const privacy = usePrivacy();
  const [query, setQuery] = useState("");
  const lowered = query.trim().toLowerCase();

  const entries = qtEntries
    .filter((entry) => entry.authorId === demoUserId)
    .map((entry) => decorateEntry({ ...entry, visibility: privacy.getResolvedVisibility(entry) }))
    .filter((entry) => {
      if (!lowered) {
        return true;
      }

      return [entry.title, entry.passage, entry.reflection, entry.tags.join(" ")].join(" ").toLowerCase().includes(lowered);
    })
    .sort((left, right) => right.date.localeCompare(left.date));

  return (
    <div className="space-y-6">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Archive</p>
            <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Review your QT history with privacy controls close by.</h1>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by verse, tag, or reflection"
            className="w-full max-w-sm rounded-full border border-white/80 bg-white/85 px-5 py-3 outline-none"
          />
        </div>

        <div className="mt-6 rounded-[28px] border border-white/80 bg-white/80 p-4 text-sm leading-6 text-slate-600">
          Bulk privacy changes live in Settings, but you can still adjust any single entry right here before sharing more widely.
        </div>

        <div className="mt-8 grid gap-4">
          {entries.map((entry) => (
            <article key={entry.id} className="panel rounded-[30px] p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="space-y-3">
                  <div>
                    <Link href={`/qt/${entry.slug}`} className="font-semibold text-slate-900">
                      {entry.title}
                    </Link>
                    <p className="mt-2 text-sm text-slate-500">
                      {formatDate(entry.date)} · {entry.passage}
                    </p>
                  </div>
                  <VisibilityControl entry={entry} />
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
