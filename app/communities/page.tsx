import Link from "next/link";
import { communities, groups } from "@/lib/data/mock";

export default function CommunitiesPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.65fr_0.35fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Church graph</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">From the whole church down to one trusted group.</h1>
        <div className="mt-8 grid gap-4">
          {communities.map((community) => (
            <Link key={community.id} href={`/communities/${community.slug}`} className="panel rounded-[30px] p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{community.name}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{community.summary}</p>
                </div>
                <div className="rounded-3xl bg-white/80 px-4 py-3 text-sm text-slate-600">{community.memberCount} members</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Active groups</p>
          <div className="mt-5 space-y-3">
            {groups.map((group) => (
              <Link key={group.id} href={`/groups/${group.slug}`} className="block rounded-3xl bg-white/75 p-4">
                <p className="font-semibold text-slate-900">{group.name}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{group.summary}</p>
                <p className="mt-3 text-sm font-medium text-pine">{group.cadence}</p>
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
