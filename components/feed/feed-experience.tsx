"use client";

import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { PostCard } from "@/components/feed/post-card";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import { decorateEntry, feedFilters, getCurrentUser, getFollowingIds, memberships, qtEntries } from "@/lib/data/mock";
import type { QtEntry, VisibilityScope } from "@/lib/db/schema";
import { cn, formatDate } from "@/lib/utils";

function viewerCanSee(entry: QtEntry, resolvedVisibility: (entry: QtEntry) => VisibilityScope) {
  const visibility = resolvedVisibility(entry);

  if (entry.authorId === getCurrentUser().id) {
    return true;
  }

  if (visibility === "public") {
    return true;
  }

  if (visibility === "followers") {
    return getFollowingIds(getCurrentUser().id).includes(entry.authorId);
  }

  if (visibility === "community") {
    return memberships.some((membership) => membership.userId === getCurrentUser().id && membership.communityId === entry.communityId);
  }

  if (visibility === "group") {
    return memberships.some((membership) => membership.userId === getCurrentUser().id && membership.groupId === entry.groupId);
  }

  return false;
}

function ThumbCard({
  title,
  palette
}: {
  title: string;
  palette: string;
}) {
  return (
    <div className={cn("thumb-glow h-[110px] w-[120px] rounded-[20px] bg-gradient-to-br", palette)}>
      <div className="flex h-full items-end p-3">
        <span className="max-w-[84px] text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90">{title}</span>
      </div>
    </div>
  );
}

export function FeedExperience({
  initialScope
}: {
  initialScope: "all" | "group" | "community" | "following" | "public";
}) {
  const privacy = usePrivacy();
  const currentUser = getCurrentUser();

  const entries = qtEntries
    .filter((entry) => viewerCanSee(entry, privacy.getResolvedVisibility))
    .filter((entry) => {
      const visibility = privacy.getResolvedVisibility(entry);

      if (initialScope === "all") {
        return true;
      }

      if (initialScope === "group") {
        return visibility === "group";
      }

      if (initialScope === "community") {
        return visibility === "community";
      }

      if (initialScope === "following") {
        return visibility === "followers" || getFollowingIds(currentUser.id).includes(entry.authorId);
      }

      return visibility === "public";
    })
    .sort((left, right) => right.date.localeCompare(left.date))
    .map((entry) => decorateEntry({ ...entry, visibility: privacy.getResolvedVisibility(entry) }));

  const [featured, ...rest] = entries;

  return (
    <div className="space-y-8">
      <section className="space-y-5">
        <SectionHeading
          title="News of your QT world"
          description="Stay close to what God is doing in your own reflections, your church community, and the open QT voices you intentionally follow."
        />

        <div className="flex flex-wrap gap-2">
          {feedFilters.map((filter) => (
            <Link
              key={filter.key}
              href={`/feed?scope=${filter.key}`}
              className={cn(
                "rounded-full px-4 py-2 text-sm",
                initialScope === filter.key ? "bg-black text-white" : "bg-[#f3f4f1] text-slate-500"
              )}
            >
              {filter.label}
            </Link>
          ))}
        </div>
      </section>

      {featured ? (
        <article className="relative overflow-hidden rounded-[32px] hero-night px-6 pb-7 pt-6 text-white">
          <div className="orbital-horizon" />
          <div className="relative z-10 flex min-h-[380px] flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.22em] text-white/80">
                Featured reflection
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br ${featured.author.avatarTone} text-sm font-semibold text-slate-800`}>
                {featured.author.avatarLabel}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-white/80">
                {featured.visibility === "public" ? "Public QT" : "Safe share"} · {formatDate(featured.date)}
              </p>
              <h2 className="display-font max-w-[290px] text-[44px] leading-[0.95]">{featured.title}</h2>
              <p className="max-w-[290px] text-sm leading-6 text-white/76">{featured.standout}</p>
              <div className="pt-3">
                <Link href={`/qt/${featured.slug}`} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
                  Open reflection
                </Link>
              </div>
            </div>
          </div>
        </article>
      ) : null}

      <section className="space-y-5">
        <div className="rounded-[26px] bg-[#f6f6f2] p-4 text-sm leading-6 text-slate-600">
          Private remains the default. Public sharing is intentionally slower, clearly labeled, and always reversible from your own cards.
        </div>

        <div className="space-y-6">
          {rest.map((entry, index) => (
            <div key={entry.id} className="border-b border-slate-100 pb-6 last:border-b-0">
              <div className="flex gap-4">
                <ThumbCard
                  title={entry.passage}
                  palette={
                    index % 3 === 0
                      ? "from-amber-200 via-orange-300 to-rose-300"
                      : index % 3 === 1
                        ? "from-sky-200 via-cyan-300 to-teal-300"
                        : "from-slate-200 via-slate-400 to-slate-700"
                  }
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-500">
                    {entry.visibility === "public" ? "Public QT" : entry.visibility === "followers" ? "Followers only" : "Shared safely"} ·{" "}
                    {formatDate(entry.date)}
                  </p>
                  <h3 className="display-font mt-2 text-[28px] leading-[1.02] text-black">{entry.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{entry.standout}</p>
                </div>
              </div>
              <div className="mt-4">
                <PostCard entry={entry} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
