import Link from "next/link";
import { notFound } from "next/navigation";
import { getEntriesForGroup, getGroupBySlug } from "@/lib/data/mock";
import { formatDate } from "@/lib/utils";

export default async function GroupDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const group = getGroupBySlug(slug);

  if (!group) {
    notFound();
  }

  const entries = getEntriesForGroup(group.id);

  return (
    <div className="grid gap-6 xl:grid-cols-[0.68fr_0.32fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{group.privacy} group</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">{group.name}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">{group.summary}</p>
        <div className="mt-6 rounded-3xl bg-white/75 px-5 py-4 text-sm text-slate-700">{group.cadence}</div>

        <div className="mt-8 space-y-4">
          {entries.map((entry) => (
            <Link key={entry.id} href={`/qt/${entry.slug}`} className="panel rounded-[30px] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-slate-900">{entry.title}</p>
                  <p className="mt-2 text-sm text-slate-500">
                    {entry.author.displayName} · {formatDate(entry.date)}
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{entry.mood ?? "steady"}</span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{entry.nextStep}</p>
            </Link>
          ))}
        </div>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Why groups matter</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <div className="rounded-3xl bg-white/75 p-4">Consistency rises when people know someone will gently notice their absence.</div>
            <div className="rounded-3xl bg-white/75 p-4">A group feed makes QT practical by connecting reflection to prayer and accountability.</div>
            <div className="rounded-3xl bg-white/75 p-4">This is a healthier early retention loop than generic streak gamification.</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
