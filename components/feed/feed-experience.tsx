"use client";

import Link from "next/link";
import { useUiSettings } from "@/components/layout/ui-settings-provider";
import { PostCard } from "@/components/feed/post-card";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import { SectionHeading } from "@/components/ui/section-heading";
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

function ThumbCard({ title, palette }: { title: string; palette: string }) {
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
  const { language } = useUiSettings();
  const isKo = language === "ko";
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
          title={isKo ? "\ub2f9\uc2e0\uc758 QT \uc138\uacc4 \uc18c\uc2dd" : "News of your QT world"}
          description={
            isKo
              ? "\ub0b4 \ubb35\uc0c1, \uad50\ud68c \uacf5\ub3d9\uccb4, \uadf8\ub9ac\uace0 \uc758\ub3c4\uc801\uc73c\ub85c \ud314\ub85c\uc6b0\ud55c \uc624\ud508 QT\ub97c \ud55c \ud750\ub984\uc73c\ub85c \uc0b4\ud3b4\ubcf4\uc138\uc694."
              : "Stay close to what God is doing in your own reflections, your church community, and the open QT voices you intentionally follow."
          }
        />

        <div className="flex flex-wrap gap-2">
          {feedFilters.map((filter) => (
            <Link
              key={filter.key}
              href={`/feed?scope=${filter.key}`}
              className={cn("rounded-full px-4 py-2 text-sm", initialScope === filter.key ? "bg-black text-white" : "bg-[#f3f4f1] text-slate-500")}
            >
              {isKo
                ? filter.key === "all"
                  ? "\uc804\uccb4"
                  : filter.key === "group"
                    ? "\uadf8\ub8f9"
                    : filter.key === "community"
                      ? "\uacf5\ub3d9\uccb4"
                      : filter.key === "following"
                        ? "\ud314\ub85c\uc789"
                        : "\uacf5\uac1c"
                : filter.label}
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
                {isKo ? "\uc8fc\ubaa9\ud560 \ubb35\uc0c1" : "Featured reflection"}
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br ${featured.author.avatarTone} text-sm font-semibold text-slate-800`}>
                {featured.author.avatarLabel}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-white/80">
                {featured.visibility === "public" ? (isKo ? "\uacf5\uac1c QT" : "Public QT") : isKo ? "\uc548\uc804 \uacf5\uc720" : "Safe share"} 쨌 {formatDate(featured.date)}
              </p>
              <h2 className="display-font max-w-[290px] text-[44px] leading-[0.95]">{featured.title}</h2>
              <p className="max-w-[290px] text-sm leading-6 text-white/76">{featured.standout}</p>
              <div className="pt-3">
                <Link href={`/qt/${featured.slug}`} className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
                  {isKo ? "\ubb35\uc0c1 \uc5f4\uae30" : "Open reflection"}
                </Link>
              </div>
            </div>
          </div>
        </article>
      ) : null}

      <section className="space-y-5">
        <div className="rounded-[26px] bg-[#f6f6f2] p-4 text-sm leading-6 text-slate-600">
          {isKo
            ? "\uae30\ubcf8\uac12\uc740 \ube44\uacf5\uac1c\uc785\ub2c8\ub2e4. \uacf5\uac1c \uacf5\uc720\ub294 \ub354 \uc2e0\uc911\ud55c \ud750\ub984\uc73c\ub85c \uc124\uacc4\ub418\uc5b4 \uc788\uace0, \ub0b4 \uce74\ub4dc\uc5d0\uc11c \uc5b8\uc81c\ub4e0 \ub2e4\uc2dc \ubc14\uafc0 \uc218 \uc788\uc2b5\ub2c8\ub2e4."
            : "Private remains the default. Public sharing is intentionally slower, clearly labeled, and always reversible from your own cards."}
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
                    {entry.visibility === "public" ? (isKo ? "\uacf5\uac1c QT" : "Public QT") : entry.visibility === "followers" ? (isKo ? "\ud314\ub85c\uc6cc \uc804\uc6a9" : "Followers only") : isKo ? "\uc548\uc804 \uacf5\uc720" : "Shared safely"} 쨌{" "}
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
