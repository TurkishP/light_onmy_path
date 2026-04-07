"use client";

import { useState } from "react";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import type { VisibilityScope } from "@/lib/db/schema";
import { guidedPrompts, visibilityDescriptions, visibilityLabels } from "@/lib/data/mock";
import { cn } from "@/lib/utils";

export default function WritePage() {
  const { defaultVisibility, setDefaultVisibility } = usePrivacy();
  const [selectedVisibility, setSelectedVisibility] = useState<VisibilityScope>(defaultVisibility);
  const [confirmPublic, setConfirmPublic] = useState(false);

  function handleVisibilitySelect(nextVisibility: VisibilityScope) {
    if (nextVisibility === "public" && selectedVisibility !== "public") {
      setConfirmPublic(true);
      return;
    }

    setSelectedVisibility(nextVisibility);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Guided composer</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Write honestly first. Share intentionally second.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Privacy defaults to private here on purpose. Public sharing is available, but it should always feel deliberate rather than easy to
          do by accident.
        </p>

        <form className="mt-8 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Passage</span>
              <input defaultValue="Psalm 119:105" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Visibility</span>
              <div className="rounded-[24px] border border-white/80 bg-white/85 p-3">
                <div className="grid gap-2">
                  {(Object.keys(visibilityLabels) as VisibilityScope[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleVisibilitySelect(option)}
                      className={cn(
                        "rounded-2xl border px-4 py-3 text-left",
                        selectedVisibility === option ? "border-pine bg-pine/5" : "border-slate-200 bg-white"
                      )}
                    >
                      <p className="text-sm font-semibold text-slate-900">{visibilityLabels[option]}</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">{visibilityDescriptions[option]}</p>
                    </button>
                  ))}
                </div>
              </div>
            </label>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Title</span>
            <input defaultValue="A lamp for the commute" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
          </label>

          <div className="grid gap-4">
            {guidedPrompts.map((prompt, index) => (
              <label key={prompt} className="grid gap-2">
                <span className="text-sm font-medium text-slate-700">
                  {index + 1}. {prompt}
                </span>
                <textarea rows={4} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
              </label>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Mood</span>
              <select className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none">
                <option>Peaceful</option>
                <option>Grateful</option>
                <option>Hopeful</option>
                <option>Restless</option>
                <option>Heavy</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Tags</span>
              <input defaultValue="commute, obedience, habit" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
          </div>

          <div className="rounded-[28px] border border-white/80 bg-white/85 p-5 text-sm leading-6 text-slate-600">
            <p className="font-semibold text-slate-900">Current audience</p>
            <p className="mt-2">{visibilityLabels[selectedVisibility]}</p>
            <p className="mt-1">{visibilityDescriptions[selectedVisibility]}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
              Save QT entry
            </button>
            <button type="button" onClick={() => setDefaultVisibility(selectedVisibility)} className="rounded-full border border-white/80 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700">
              Make this my default
            </button>
          </div>
        </form>

        {confirmPublic ? (
          <div className="mt-6 rounded-[28px] border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <p className="font-semibold">Confirm fully public sharing</p>
            <p className="mt-2 leading-6">
              Public QT entries appear on your open profile and may be discovered by people who do not know you personally. Continue only if
              that is your intent for this reflection.
            </p>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedVisibility("public");
                  setConfirmPublic(false);
                }}
                className="rounded-full bg-amber-600 px-4 py-2 font-semibold text-white"
              >
                Confirm public
              </button>
              <button type="button" onClick={() => setConfirmPublic(false)} className="rounded-full border border-amber-200 bg-white px-4 py-2 font-semibold text-amber-900">
                Cancel
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Why this lowers anxiety</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <div className="rounded-3xl bg-white/75 p-4">Private is preselected, so honest reflection is never punished by a careless tap.</div>
            <div className="rounded-3xl bg-white/75 p-4">Public sharing requires a second explicit confirmation step.</div>
            <div className="rounded-3xl bg-white/75 p-4">The same clarity language appears here, in the feed, and in settings.</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
