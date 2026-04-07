"use client";

import { useState } from "react";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import type { VisibilityScope } from "@/lib/db/schema";
import { getCurrentUser, subscriptionPlans, visibilityDescriptions, visibilityLabels } from "@/lib/data/mock";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const currentUser = getCurrentUser();
  const privacy = usePrivacy();
  const [confirmPublicBulk, setConfirmPublicBulk] = useState(false);

  function handleBulkUpdate(nextVisibility: VisibilityScope) {
    if (nextVisibility === "public") {
      setConfirmPublicBulk(true);
      return;
    }

    privacy.bulkUpdateOwnEntries(nextVisibility);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.58fr_0.42fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Privacy controls</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">You stay in control of who sees your QT.</h1>

        <div className="mt-8 space-y-5">
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Default visibility for new QT entries</p>
            <div className="mt-4 grid gap-2">
              {(Object.keys(visibilityLabels) as VisibilityScope[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => privacy.setDefaultVisibility(option)}
                  className={cn(
                    "rounded-2xl border px-4 py-3 text-left",
                    privacy.defaultVisibility === option ? "border-pine bg-pine/5" : "border-slate-200 bg-white"
                  )}
                >
                  <p className="text-sm font-semibold text-slate-900">{visibilityLabels[option]}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{visibilityDescriptions[option]}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-rose-200 bg-rose-50 p-6">
            <p className="text-sm font-semibold text-rose-950">Panic private mode</p>
            <p className="mt-2 text-sm leading-6 text-rose-900">
              Instantly treat all of your QT entries as private. This is designed for moments when you need trust and safety more than
              visibility.
            </p>
            <button
              type="button"
              onClick={() => privacy.setPanicModeEnabled(!privacy.panicModeEnabled)}
              className="mt-4 rounded-full bg-rose-600 px-5 py-3 text-sm font-semibold text-white"
            >
              {privacy.panicModeEnabled ? "Turn panic mode off" : "Turn panic mode on"}
            </button>
          </div>

          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Bulk update past QT visibility</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Useful when you want to tighten privacy quickly, such as moving every past reflection back to private.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={() => handleBulkUpdate("private")} className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white">
                Make all past entries private
              </button>
              <button type="button" onClick={() => handleBulkUpdate("followers")} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
                Move all to followers only
              </button>
              <button type="button" onClick={() => handleBulkUpdate("public")} className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900">
                Share all publicly
              </button>
            </div>
          </div>

          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Open QT profile</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Public profile status for {currentUser.displayName}: {privacy.openQtProfileEnabled && !privacy.panicModeEnabled ? "Live" : "Hidden"}
            </p>
            <button
              type="button"
              onClick={() => privacy.setOpenQtProfileEnabled(!privacy.openQtProfileEnabled)}
              className="mt-4 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700"
            >
              {privacy.openQtProfileEnabled ? "Hide public profile" : "Enable public profile"}
            </button>
          </div>
        </div>

        {confirmPublicBulk ? (
          <div className="mt-6 rounded-[28px] border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <p className="font-semibold">Make every past QT entry public?</p>
            <p className="mt-2 leading-6">
              This is intentionally hard to do by accident. Public QT entries appear on your open profile and can be discovered outside your
              immediate group context.
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  privacy.bulkUpdateOwnEntries("public");
                  setConfirmPublicBulk(false);
                }}
                className="rounded-full bg-amber-600 px-4 py-2 font-semibold text-white"
              >
                Confirm bulk public sharing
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
