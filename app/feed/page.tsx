import Link from "next/link";
import { PostCard } from "@/components/feed/post-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { feedFilters, getCurrentUser, getFeedEntries } from "@/lib/data/mock";
import { cn } from "@/lib/utils";

export default async function FeedPage({
  searchParams
}: {
  searchParams: Promise<{ scope?: "all" | "group" | "community" | "following" | "public" }>;
}) {
  const { scope = "all" } = await searchParams;
  const entries = getFeedEntries(scope);
  const currentUser = getCurrentUser();

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[0.68fr_0.32fr]">
        <div className="panel-strong rounded-[36px] p-6 sm:p-8">
          <SectionHeading
            eyebrow="Today"
            title={`김하나님, ${currentUser.streakDays}일째 말씀의 리듬을 이어가고 있어요.`}
            description="The feed only shows QT entries you are allowed to see. In a production build this is enforced again with row-level security, not just UI filtering."
            action={
              <Link href="/write" className="rounded-full bg-pine px-5 py-3 text-sm font-semibold text-white">
                Write today&apos;s QT
              </Link>
            }
          />

          <div className="mt-6 flex flex-wrap gap-2">
            {feedFilters.map((filter) => (
              <Link
                key={filter.key}
                href={`/feed?scope=${filter.key}`}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium",
                  scope === filter.key ? "bg-pine text-white" : "border border-white/80 bg-white/75 text-slate-700"
                )}
              >
                {filter.label}
              </Link>
            ))}
          </div>

          <div className="mt-8 space-y-4">
            {entries.map((entry) => (
              <PostCard key={entry.id} entry={entry} />
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="panel rounded-[32px] p-6">
            <p className="text-sm font-semibold text-slate-900">Today&apos;s rhythm</p>
            <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
              <div className="rounded-3xl bg-white/75 p-4">
                <p className="font-semibold text-slate-900">1. Read</p>
                <p>Open the passage and sit with one highlighted sentence.</p>
              </div>
              <div className="rounded-3xl bg-white/75 p-4">
                <p className="font-semibold text-slate-900">2. Respond</p>
                <p>Use the guided prompts instead of trying to write a perfect devotional essay.</p>
              </div>
              <div className="rounded-3xl bg-white/75 p-4">
                <p className="font-semibold text-slate-900">3. Share wisely</p>
                <p>Keep it private, send it to your group, or open it to followers.</p>
              </div>
            </div>
          </div>

          <div className="panel rounded-[32px] p-6">
            <p className="text-sm font-semibold text-slate-900">Fast actions</p>
            <div className="mt-5 grid gap-3">
              <Link href="/session" className="rounded-3xl bg-white/75 p-4 text-sm font-medium text-slate-700">
                Start a 10-minute focus session
              </Link>
              <Link href="/history" className="rounded-3xl bg-white/75 p-4 text-sm font-medium text-slate-700">
                Review your recent entries
              </Link>
              <Link href="/discover" className="rounded-3xl bg-white/75 p-4 text-sm font-medium text-slate-700">
                Browse open QT mentors
              </Link>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
