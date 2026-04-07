"use client";

import { useEffect, useMemo, useState } from "react";
import { useSession } from "next-auth/react";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import { useUiSettings } from "@/components/layout/ui-settings-provider";
import { SessionAvatar } from "@/components/ui/session-avatar";
import { getSessionAvatarLabel, getSessionDisplayName } from "@/lib/auth/session-user";
import type { VisibilityScope } from "@/lib/db/schema";
import { getCurrentUser, subscriptionPlans, visibilityDescriptions, visibilityLabels } from "@/lib/data/mock";
import { cn } from "@/lib/utils";

type SettingsSection = "account" | "language" | "privacy" | "sharing";
type AppLanguage = "ko" | "en";

function SectionButton({
  active,
  label,
  description,
  onClick
}: {
  active: boolean;
  label: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("rounded-[24px] border px-4 py-4 text-left", active ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-900")}
    >
      <p className="text-sm font-semibold">{label}</p>
      <p className={cn("mt-1 text-xs leading-5", active ? "text-white/72" : "text-slate-500")}>{description}</p>
    </button>
  );
}

export default function SettingsPage() {
  const currentUser = getCurrentUser();
  const { data: session } = useSession();
  const privacy = usePrivacy();
  const { language, setLanguage } = useUiSettings();
  const [confirmPublicBulk, setConfirmPublicBulk] = useState(false);
  const [activeSection, setActiveSection] = useState<SettingsSection>("account");
  const [savedNotice, setSavedNotice] = useState(false);
  const [draftLanguage, setDraftLanguage] = useState<AppLanguage>(language);
  const [draftDefaultVisibility, setDraftDefaultVisibility] = useState<VisibilityScope>(privacy.defaultVisibility);
  const [draftOpenQtProfileEnabled, setDraftOpenQtProfileEnabled] = useState(privacy.openQtProfileEnabled);
  const [draftPanicModeEnabled, setDraftPanicModeEnabled] = useState(privacy.panicModeEnabled);
  const [draftBulkVisibility, setDraftBulkVisibility] = useState<VisibilityScope | null>(null);
  const displayName = getSessionDisplayName(session?.user?.name, currentUser.displayName);
  const avatarLabel = getSessionAvatarLabel(session?.user?.name, currentUser.avatarLabel);

  useEffect(() => {
    setDraftLanguage(language);
    setDraftDefaultVisibility(privacy.defaultVisibility);
    setDraftOpenQtProfileEnabled(privacy.openQtProfileEnabled);
    setDraftPanicModeEnabled(privacy.panicModeEnabled);
  }, [language, privacy.defaultVisibility, privacy.openQtProfileEnabled, privacy.panicModeEnabled]);

  const hasUnsavedChanges = useMemo(
    () =>
      draftLanguage !== language ||
      draftDefaultVisibility !== privacy.defaultVisibility ||
      draftOpenQtProfileEnabled !== privacy.openQtProfileEnabled ||
      draftPanicModeEnabled !== privacy.panicModeEnabled ||
      draftBulkVisibility !== null,
    [draftBulkVisibility, draftDefaultVisibility, draftLanguage, draftOpenQtProfileEnabled, draftPanicModeEnabled, language, privacy.defaultVisibility, privacy.openQtProfileEnabled, privacy.panicModeEnabled]
  );

  function saveSettings() {
    setLanguage(draftLanguage);
    privacy.setDefaultVisibility(draftDefaultVisibility);
    privacy.setOpenQtProfileEnabled(draftOpenQtProfileEnabled);
    privacy.setPanicModeEnabled(draftPanicModeEnabled);

    if (draftBulkVisibility) {
      privacy.bulkUpdateOwnEntries(draftBulkVisibility);
    }

    setDraftBulkVisibility(null);
    setConfirmPublicBulk(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.58fr_0.42fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Account settings</p>
            <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Tune your account without exposing every control at once.</h1>
          </div>
          <div className="flex items-center gap-3">
            {savedNotice ? <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Saved</span> : null}
            <button
              type="button"
              onClick={saveSettings}
              disabled={!hasUnsavedChanges}
              className={cn("rounded-full px-5 py-3 text-sm font-semibold", hasUnsavedChanges ? "bg-black text-white" : "cursor-not-allowed bg-slate-200 text-slate-500")}
            >
              Save settings
            </button>
          </div>
        </div>

        <div className="mt-4 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">
          Changes in this screen stay as draft values until you click Save.
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[0.34fr_0.66fr]">
          <aside className="space-y-3">
            <div className="flex items-center gap-4 rounded-[30px] bg-white/80 p-5">
              <SessionAvatar
                image={session?.user?.image}
                name={session?.user?.name}
                fallbackLabel={avatarLabel}
                className="h-16 w-16 rounded-[22px]"
                labelClassName="text-lg font-semibold text-slate-700"
                imageClassName="rounded-[22px]"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900">{displayName}</p>
                <p className="mt-1 text-sm text-slate-500">{session?.user?.email ?? "Demo profile active"}</p>
              </div>
            </div>

            <div className="grid gap-2">
              <SectionButton active={activeSection === "account"} label="Account" description="Profile identity and sign-in context" onClick={() => setActiveSection("account")} />
              <SectionButton active={activeSection === "language"} label="Language" description="Korean or English interface preference" onClick={() => setActiveSection("language")} />
              <SectionButton active={activeSection === "privacy"} label="Privacy defaults" description="How new QT entries and your profile behave" onClick={() => setActiveSection("privacy")} />
              <SectionButton active={activeSection === "sharing"} label="Sharing controls" description="Bulk updates and panic protection" onClick={() => setActiveSection("sharing")} />
            </div>
          </aside>

          <div className="space-y-5">
            {activeSection === "account" ? (
              <div className="rounded-[30px] bg-white/80 p-6">
                <p className="text-sm font-semibold text-slate-900">Account overview</p>
                <div className="mt-4 grid gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Display name</p>
                    <p className="mt-2 text-sm font-medium text-slate-900">{displayName}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Email</p>
                    <p className="mt-2 text-sm font-medium text-slate-900">{session?.user?.email ?? "Not available in demo mode"}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Auth source</p>
                    <p className="mt-2 text-sm text-slate-600">
                      {session ? "Social login is active. Provider profile data like nickname and image can flow into the product shell." : "Demo mode is active."}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}

            {activeSection === "language" ? (
              <div className="rounded-[30px] bg-white/80 p-6">
                <p className="text-sm font-semibold text-slate-900">Language</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Start with Korean as the primary church-facing experience, while keeping English available for mixed-language communities.</p>
                <div className="mt-4 grid gap-3">
                  <button
                    type="button"
                    onClick={() => setDraftLanguage("ko")}
                    className={cn("rounded-2xl border px-4 py-4 text-left", draftLanguage === "ko" ? "border-pine bg-pine/5" : "border-slate-200 bg-white")}
                  >
                    <p className="text-sm font-semibold text-slate-900">Korean</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Use Korean labels and church-first local wording.</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftLanguage("en")}
                    className={cn("rounded-2xl border px-4 py-4 text-left", draftLanguage === "en" ? "border-pine bg-pine/5" : "border-slate-200 bg-white")}
                  >
                    <p className="text-sm font-semibold text-slate-900">English</p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">Keep the current English-first prototype copy.</p>
                  </button>
                </div>
                <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600">
                  Pending language: <span className="font-semibold text-slate-900">{draftLanguage === "ko" ? "Korean" : "English"}</span>. This will apply across the shell after Save.
                </div>
              </div>
            ) : null}

            {activeSection === "privacy" ? (
              <>
                <div className="rounded-[30px] bg-white/80 p-6">
                  <p className="text-sm font-semibold text-slate-900">Default visibility for new QT entries</p>
                  <div className="mt-4 grid gap-2">
                    {(Object.keys(visibilityLabels) as VisibilityScope[]).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setDraftDefaultVisibility(option)}
                        className={cn("rounded-2xl border px-4 py-3 text-left", draftDefaultVisibility === option ? "border-pine bg-pine/5" : "border-slate-200 bg-white")}
                      >
                        <p className="text-sm font-semibold text-slate-900">{visibilityLabels[option]}</p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">{visibilityDescriptions[option]}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[30px] bg-white/80 p-6">
                  <p className="text-sm font-semibold text-slate-900">Open QT profile</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Public profile status for {displayName}: {draftOpenQtProfileEnabled && !draftPanicModeEnabled ? "Live" : "Hidden"}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDraftOpenQtProfileEnabled(!draftOpenQtProfileEnabled)}
                    className="mt-4 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
                  >
                    {draftOpenQtProfileEnabled ? "Hide public profile" : "Enable public profile"}
                  </button>
                </div>
              </>
            ) : null}

            {activeSection === "sharing" ? (
              <>
                <div className="rounded-[30px] border border-rose-200 bg-rose-50 p-6">
                  <p className="text-sm font-semibold text-rose-950">Panic private mode</p>
                  <p className="mt-2 text-sm leading-6 text-rose-900">
                    Instantly treat all of your QT entries as private. This is designed for moments when you need trust and safety more than visibility.
                  </p>
                  <button
                    type="button"
                    onClick={() => setDraftPanicModeEnabled(!draftPanicModeEnabled)}
                    className="mt-4 rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white"
                  >
                    {draftPanicModeEnabled ? "Turn panic mode off" : "Turn panic mode on"}
                  </button>
                </div>

                <div className="rounded-[30px] bg-white/80 p-6">
                  <p className="text-sm font-semibold text-slate-900">Bulk update past QT visibility</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">Useful when you want to tighten privacy quickly, such as moving every past reflection back to private.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button type="button" onClick={() => setDraftBulkVisibility("private")} className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white">
                      Make all past entries private
                    </button>
                    <button type="button" onClick={() => setDraftBulkVisibility("followers")} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                      Move all to followers only
                    </button>
                    <button type="button" onClick={() => setConfirmPublicBulk(true)} className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">
                      Share all publicly
                    </button>
                  </div>
                  {draftBulkVisibility ? <p className="mt-4 text-sm text-slate-600">Pending bulk change: {visibilityLabels[draftBulkVisibility]}</p> : null}
                </div>
              </>
            ) : null}
          </div>
        </div>

        {confirmPublicBulk ? (
          <div className="mt-6 rounded-[28px] border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <p className="font-semibold">Make every past QT entry public?</p>
            <p className="mt-2 leading-6">
              This is intentionally hard to do by accident. Public QT entries appear on your open profile and can be discovered outside your immediate group context.
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setDraftBulkVisibility("public");
                  setConfirmPublicBulk(false);
                }}
                className="rounded-full bg-amber-600 px-4 py-2 font-semibold text-white"
              >
                Queue bulk public sharing
              </button>
              <button type="button" onClick={() => setConfirmPublicBulk(false)} className="rounded-full border border-amber-200 bg-white px-4 py-2 font-semibold text-amber-900">
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Product direction</p>
          <div className="mt-5 space-y-3">
            {subscriptionPlans.map((plan) => (
              <div key={plan.id} className="rounded-3xl bg-white/75 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{plan.name}</p>
                  <span className="text-sm font-medium text-pine">{plan.monthlyPrice}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{plan.target}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
