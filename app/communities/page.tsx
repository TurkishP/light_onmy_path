import Link from "next/link";
import { communities, groups } from "@/lib/data/mock";
import { getRequestLanguage } from "@/lib/i18n/language";

export default async function CommunitiesPage() {
  const language = await getRequestLanguage();
  const isKo = language === "ko";
  return (
    <div className="grid gap-6 xl:grid-cols-[0.65fr_0.35fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{isKo ? "교회 네트워크" : "Church graph"}</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">{isKo ? "교회 전체부터 신뢰하는 한 그룹까지 자연스럽게 연결됩니다." : "From the whole church down to one trusted group."}</h1>
        <div className="mt-8 grid gap-4">
          {communities.map((community) => (
            <Link key={community.id} href={`/communities/${community.slug}`} className="panel rounded-[30px] p-6">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{community.name}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{community.summary}</p>
                </div>
                <div className="rounded-3xl bg-white/80 px-4 py-3 text-sm text-slate-600">{community.memberCount} {isKo ? "명" : "members"}</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">{isKo ? "활성 그룹" : "Active groups"}</p>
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
