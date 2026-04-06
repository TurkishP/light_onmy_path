import Link from "next/link";
import { notFound } from "next/navigation";
import { getCommunityBySlug, getEntriesForCommunity, getGroupsForCommunity } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default async function CommunityDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = getCommunityBySlug(slug);

  if (!community) {
    notFound();
  }

  const communityGroups = getGroupsForCommunity(community.id);
  const entries = getEntriesForCommunity(community.id);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.64fr_0.36fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{community.kind}</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">{community.name}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">{community.summary}</p>
        <p className="mt-6 rounded-3xl bg-white/75 px-5 py-4 text-sm text-slate-700">This week&apos;s theme: {community.weeklyTheme}</p>

        <div className="mt-8 space-y-4">
          {entries.map((entry) => (
            <Link key={entry.id} href={`/qt/${entry.slug}`} className="panel rounded-[30px] p-5">
              <p className="font-semibold text-slate-900">{entry.title}</p>
              <p className="mt-2 text-sm text-slate-500">
                {entry.author.displayName} · {formatDate(entry.date)} · {entry.passage}
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{entry.standout}</p>
            </Link>
          ))}
        </div>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Groups in this community</p>
          <div className="mt-5 space-y-3">
            {communityGroups.map((group) => (
              <Link key={group.id} href={`/groups/${group.slug}`} className="block rounded-3xl bg-white/75 p-4">
                <p className="font-semibold text-slate-900">{group.name}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{group.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
