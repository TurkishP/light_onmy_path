import { getServerSession } from "next-auth";
import Link from "next/link";
import { SessionAvatar } from "@/components/ui/session-avatar";
import { authOptions } from "@/lib/auth/options";
import { getSessionAvatarLabel, getSessionDisplayName } from "@/lib/auth/session-user";
import { communities, getCurrentUser, groups, visibilityLabels } from "@/lib/data/mock";

export default async function OnboardingPage({
  searchParams
}: {
  searchParams: Promise<{ provider?: string }>;
}) {
  const { provider = "google" } = await searchParams;
  const session = await getServerSession(authOptions);
  const currentUser = getCurrentUser();
  const displayName = getSessionDisplayName(session?.user?.name, currentUser.displayName);
  const avatarLabel = getSessionAvatarLabel(session?.user?.name, currentUser.avatarLabel);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Step 1 of 2</p>
            <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Set up a profile that still feels safe.</h1>
          </div>
          <span className="rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
            {provider}
          </span>
        </div>

        <form className="mt-8 space-y-5">
          <div className="grid gap-5 md:grid-cols-[0.4fr_0.6fr]">
            <div className="rounded-[30px] bg-white/75 p-6">
              <SessionAvatar
                image={session?.user?.image}
                name={session?.user?.name}
                fallbackLabel={avatarLabel}
                className="h-24 w-24 rounded-[28px]"
                labelClassName="text-2xl font-semibold text-slate-700"
                imageClassName="rounded-[28px]"
              />
              <p className="mt-4 text-sm font-semibold text-slate-900">Profile photo</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Social login profile images are used immediately when available. If a provider does not return one, the pilot falls back to initials.
              </p>
            </div>

            <div className="grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-700">Display name</span>
                <input defaultValue={displayName} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
              </label>
              <label className="grid gap-2">
                <span className="text-sm font-medium text-slate-700">Short bio</span>
                <textarea
                  rows={4}
                  defaultValue={currentUser.bio}
                  className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none"
                />
              </label>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Favorite verse</span>
              <input defaultValue={currentUser.favoriteVerse} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Church</span>
              <input defaultValue={currentUser.churchName} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
          </div>

          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Default sharing preference</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Private is preselected so new users never feel accidentally exposed.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {Object.entries(visibilityLabels).map(([scope, label]) => (
                <label key={scope} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-sm text-slate-700">
                  <input type="radio" name="visibility" defaultChecked={scope === "private"} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/feed" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
              Finish and enter feed
            </Link>
            <Link href="/session" className="rounded-full border border-white/80 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700">
              Preview focus session
            </Link>
          </div>
        </form>
      </section>

      <section className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Suggested communities</p>
          <div className="mt-5 space-y-3">
            {communities.map((community) => (
              <div key={community.id} className="rounded-3xl bg-white/75 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{community.name}</p>
                  <span className="text-sm text-pine">{community.memberCount} members</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{community.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Starter groups for consistency</p>
          <div className="mt-5 space-y-3">
            {groups.map((group) => (
              <div key={group.id} className="rounded-3xl bg-white/75 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{group.name}</p>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{group.cadence}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{group.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
