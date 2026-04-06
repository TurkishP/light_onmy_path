"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { getHistoryEntries, visibilityLabels } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default function HistoryPage() {
  const entries = getHistoryEntries();
  const [query, setQuery] = useState("");

  const lowered = query.trim().toLowerCase();
  const filtered = !lowered
    ? entries
    : entries.filter((entry) => [entry.title, entry.passage, entry.reflection, entry.tags.join(" ")].join(" ").toLowerCase().includes(lowered));

  return (
    <div className="space-y-6">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Archive</p>
            <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Revisit your QT history without digging through notebooks.</h1>
          </div>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by verse, tag, or reflection"
            className="w-full max-w-sm rounded-full border border-white/80 bg-white/85 px-5 py-3 outline-none"
          />
        </div>

        <div className="mt-8 grid gap-4">
          {filtered.map((entry) => (
            <Link key={entry.id} href={`/qt/${entry.slug}`} className="panel rounded-[30px] p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-900">{entry.title}</p>
                    <Badge variant="pine">{visibilityLabels[entry.visibility]}</Badge>
                  </div>
                  <p className="text-sm text-slate-500">
                    {formatDate(entry.date)} · {entry.passage}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
