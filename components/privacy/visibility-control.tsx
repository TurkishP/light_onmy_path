"use client";

import { useMemo, useState } from "react";
import type { QtEntry, VisibilityScope } from "@/lib/db/schema";
import { visibilityDescriptions, visibilityLabels } from "@/lib/data/mock";
import { cn } from "@/lib/utils";
import { usePrivacy } from "@/components/privacy/privacy-provider";

const visibilityOrder: VisibilityScope[] = ["private", "group", "community", "followers", "public"];

function getAudienceHint(entry: QtEntry, visibility: VisibilityScope) {
  if (visibility === "group" && entry.groupId) {
    return "Shared only with the selected group.";
  }

  if (visibility === "community" && entry.communityId) {
    return "Shared across the selected church or ministry space.";
  }

  return visibilityDescriptions[visibility];
}

export function VisibilityControl({
  entry,
  compact = false
}: {
  entry: QtEntry;
  compact?: boolean;
}) {
  const { getResolvedVisibility, isEntryEditable, setEntryVisibility } = usePrivacy();
  const [expanded, setExpanded] = useState(false);
  const [confirmPublic, setConfirmPublic] = useState(false);
  const visibility = getResolvedVisibility(entry);
  const editable = isEntryEditable(entry);

  const tone = useMemo(() => {
    if (visibility === "public") {
      return "bg-amber-50 text-amber-900 border-amber-200";
    }

    if (visibility === "followers") {
      return "bg-fuchsia-50 text-fuchsia-900 border-fuchsia-200";
    }

    if (visibility === "private") {
      return "bg-slate-100 text-slate-800 border-slate-200";
    }

    return "bg-emerald-50 text-emerald-900 border-emerald-200";
  }, [visibility]);

  function handleSelect(nextVisibility: VisibilityScope) {
    if (nextVisibility === "public" && visibility !== "public") {
      setConfirmPublic(true);
      return;
    }

    setEntryVisibility(entry.id, nextVisibility);
    setExpanded(false);
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-semibold", tone)}>{visibilityLabels[visibility]}</span>
        <span className="text-xs text-slate-500">{getAudienceHint(entry, visibility)}</span>
        {editable ? (
          <button type="button" onClick={() => setExpanded((current) => !current)} className="text-xs font-semibold text-pine">
            {expanded ? "Hide controls" : compact ? "Quick edit" : "Edit visibility"}
          </button>
        ) : null}
      </div>

      {editable && expanded ? (
        <div className="rounded-[24px] border border-white/80 bg-white/85 p-4">
          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelect(visibility === "public" ? "private" : "public")}
              className="rounded-full bg-pine px-4 py-2 text-xs font-semibold text-white"
            >
              {visibility === "public" ? "Make private" : "Quick share publicly"}
            </button>
            <button
              type="button"
              onClick={() => handleSelect("private")}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700"
            >
              Quick lock to private
            </button>
          </div>

          <div className="grid gap-2">
            {visibilityOrder.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleSelect(option)}
                className={cn(
                  "rounded-2xl border px-4 py-3 text-left",
                  visibility === option ? "border-pine bg-pine/5" : "border-slate-200 bg-white"
                )}
              >
                <p className="text-sm font-semibold text-slate-900">{visibilityLabels[option]}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">{getAudienceHint(entry, option)}</p>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {confirmPublic ? (
        <div className="rounded-[24px] border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          <p className="font-semibold">Make this QT fully public?</p>
          <p className="mt-2 leading-6">
            Public QT entries appear on your open profile and can be discovered by people outside your immediate church circles. This
            should always be an intentional choice.
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => {
                setEntryVisibility(entry.id, "public");
                setConfirmPublic(false);
                setExpanded(false);
              }}
              className="rounded-full bg-amber-600 px-4 py-2 font-semibold text-white"
            >
              Confirm public sharing
            </button>
            <button type="button" onClick={() => setConfirmPublic(false)} className="rounded-full border border-amber-200 bg-white px-4 py-2 font-semibold text-amber-900">
              Cancel
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
