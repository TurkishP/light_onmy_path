"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useUiSettings } from "@/components/layout/ui-settings-provider";
import { usePrivacy } from "@/components/privacy/privacy-provider";
import { getDailyQtPlan } from "@/lib/data/qt-plan";
import type { VisibilityScope } from "@/lib/db/schema";
import { visibilityDescriptions, visibilityLabels } from "@/lib/data/mock";
import { cn, formatDate } from "@/lib/utils";

export default function WritePage() {
  const { language } = useUiSettings();
  const isKo = language === "ko";
  const { defaultVisibility, setDefaultVisibility } = usePrivacy();
  const [selectedVisibility, setSelectedVisibility] = useState<VisibilityScope>(defaultVisibility);
  const [confirmPublic, setConfirmPublic] = useState(false);
  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const selectedDate = new Date(today.getFullYear(), selectedMonth, selectedDay);
  const dailyPlan = getDailyQtPlan(selectedDate);
  const todayLabel = formatDate(selectedDate.toISOString());
  const daysInMonth = new Date(today.getFullYear(), selectedMonth + 1, 0).getDate();
  const monthOptions = Array.from({ length: 12 }, (_, index) => index);
  const dayOptions = Array.from({ length: daysInMonth }, (_, index) => index + 1);

  useEffect(() => {
    if (selectedDay > daysInMonth) {
      setSelectedDay(daysInMonth);
    }
  }, [daysInMonth, selectedDay]);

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
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{isKo ? "\uc624\ub298\uc758 QT" : "QT of the day"}</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">
          {isKo ? "\uc624\ub298\uc758 QT \uacc4\ud68d\uc744 \ub530\ub77c\uac00\uba70 \ud558\ub098\ub2d8\uc774 \uc0b6\uc5d0 \uc8fc\uc2dc\ub294 \uc6b8\ub9bc\uc744 \uc801\uc5b4\ubcf4\uc138\uc694." : "Follow today&apos;s QT plan, then write what God is pressing into your life."}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          {isKo
            ? "\uc774 \ud398\uc774\uc9c0\ub294 \ube48 \ud654\uba74 \ub300\uc2e0 \uc624\ub298\uc758 \ubcf8\ubb38\uc73c\ub85c \uc2dc\uc791\ud569\ub2c8\ub2e4. \uae00\uc4f0\uae30 \ud750\ub984\uc740 \uc5ec\uc804\ud788 \ube44\uacf5\uac1c \uc6b0\uc120\uc774\uc9c0\ub9cc, \uba3c\uc800 \ud568\uaed8 \uc77d\uc744 \ub9d0\uc500\uc744 \uc81c\uc2dc\ud574 \ub354 \ud3b8\uc548\ud558\uac8c \uc2dc\uc791\ud560 \uc218 \uc788\uc2b5\ub2c8\ub2e4."
            : "This page starts from a daily reading instead of a blank composer. The writing flow still stays private-first, but the top of the page gives users a shared Scripture rhythm and a calmer place to begin."}
        </p>

        <div className="hero-night relative mt-8 overflow-hidden rounded-[32px] px-6 pb-6 pt-5 text-white">
          <div className="orbital-horizon" />
          <div className="relative z-10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">{todayLabel}</p>
                <h2 className="display-font mt-2 text-[36px] leading-[0.98]">{dailyPlan.title}</h2>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                {dailyPlan.sourceName}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">{isKo ? "\uc6d4" : "Month"}</span>
                <select
                  value={selectedMonth}
                  onChange={(event) => setSelectedMonth(Number(event.target.value))}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none backdrop-blur-sm"
                >
                  {monthOptions.map((month) => (
                    <option key={month} value={month} className="text-slate-900">
                      {month + 1}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">{isKo ? "\uc77c" : "Day"}</span>
                <select
                  value={selectedDay}
                  onChange={(event) => setSelectedDay(Number(event.target.value))}
                  className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none backdrop-blur-sm"
                >
                  {dayOptions.map((day) => (
                    <option key={day} value={day} className="text-slate-900">
                      {day}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{isKo ? "\uc624\ub298\uc758 \ubcf8\ubb38" : "Today's passage"}</p>
              <p className="mt-2 text-2xl font-semibold">{dailyPlan.passage}</p>
              <p className="mt-4 text-sm leading-7 text-white/80">{dailyPlan.summary}</p>
            </div>

            <div className="rounded-[28px] bg-black/20 p-5 text-sm leading-7 text-white/88">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{isKo ? "\uc131\uacbd \ubcf8\ubb38" : "Scripture text"}</p>
              <p className="mt-3">{dailyPlan.scriptureText}</p>
            </div>
          </div>
        </div>

        <form className="mt-8 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">{isKo ? "\ubcf8\ubb38" : "Passage"}</span>
              <input defaultValue={dailyPlan.passage} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">{isKo ? "\uacf5\uac1c \ubc94\uc704" : "Visibility"}</span>
              <div className="rounded-[24px] border border-white/80 bg-white/85 p-3">
                <div className="grid gap-2">
                  {(Object.keys(visibilityLabels) as VisibilityScope[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handleVisibilitySelect(option)}
                      className={cn("rounded-2xl border px-4 py-3 text-left", selectedVisibility === option ? "border-pine bg-pine/5" : "border-slate-200 bg-white")}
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
            <span className="text-sm font-medium text-slate-700">{isKo ? "\ubb35\uc0c1 \uc81c\ubaa9" : "Reflection title"}</span>
            <input defaultValue={dailyPlan.title} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
          </label>

          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">{isKo ? "\uc624\ub298\uc758 \uc778\uc0ac\uc774\ud2b8" : "Plan insight"}</p>
            <p className="mt-3 text-sm leading-7 text-slate-600">{dailyPlan.insight}</p>
            <div className="mt-5 grid gap-3">
              {dailyPlan.questions.map((question, index) => (
                <div key={question} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700">
                  <span className="font-semibold text-slate-900">{index + 1}.</span> {question}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {dailyPlan.questions.map((prompt, index) => (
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
              <span className="text-sm font-medium text-slate-700">{isKo ? "\ub9c8\uc74c \uc0c1\ud0dc" : "Mood"}</span>
              <select className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none">
                <option>{isKo ? "\ud3c9\uc548\ud568" : "Peaceful"}</option>
                <option>{isKo ? "\uac10\uc0ac\ud568" : "Grateful"}</option>
                <option>{isKo ? "\uc18c\ub9dd \uc788\uc74c" : "Hopeful"}</option>
                <option>{isKo ? "\ubd88\uc548\ud568" : "Restless"}</option>
                <option>{isKo ? "\ubb34\uac70\uc6c0" : "Heavy"}</option>
              </select>
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">{isKo ? "\ud0dc\uadf8" : "Tags"}</span>
              <input defaultValue="daily-qt, reflection, scripture" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">{isKo ? "\uae30\ub3c4" : "Prayer"}</span>
            <textarea rows={4} defaultValue={dailyPlan.prayerPrompt} className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
          </label>

          <div className="rounded-[28px] border border-white/80 bg-white/85 p-5 text-sm leading-6 text-slate-600">
            <p className="font-semibold text-slate-900">{isKo ? "\ud604\uc7ac \uacf5\uac1c \ubc94\uc704" : "Current audience"}</p>
            <p className="mt-2">{visibilityLabels[selectedVisibility]}</p>
            <p className="mt-1">{visibilityDescriptions[selectedVisibility]}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
              {isKo ? "QT \uc800\uc7a5\ud558\uae30" : "Save QT entry"}
            </button>
            <button type="button" onClick={() => setDefaultVisibility(selectedVisibility)} className="rounded-full border border-white/80 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700">
              {isKo ? "\uc774 \uc124\uc815\uc744 \uae30\ubcf8\uac12\uc73c\ub85c" : "Make this my default"}
            </button>
          </div>
        </form>

        {confirmPublic ? (
          <div className="mt-6 rounded-[28px] border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <p className="font-semibold">{isKo ? "\uc804\uccb4 \uacf5\uac1c\ub97c \ud655\uc778\ud558\uc138\uc694" : "Confirm fully public sharing"}</p>
            <p className="mt-2 leading-6">
              {isKo
                ? "\uacf5\uac1c QT \uae00\uc740 \uc624\ud508 \ud504\ub85c\ud544\uc5d0 \ub178\ucd9c\ub418\uace0, \ub098\ub97c \uac1c\uc778\uc801\uc73c\ub85c \ubaa8\ub974\ub294 \uc0ac\ub78c\uc5d0\uac8c\ub3c4 \ubc1c\uacac\ub420 \uc218 \uc788\uc2b5\ub2c8\ub2e4. \uc815\ub9d0 \uadf8\ub807\uac8c \uacf5\uc720\ud558\ub824\ub294 \uc758\ub3c4\uc77c \ub54c\ub9cc \uc9c4\ud589\ud558\uc138\uc694."
                : "Public QT entries appear on your open profile and may be discovered by people who do not know you personally. Continue only if that is your intent for this reflection."}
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
                {isKo ? "\uacf5\uac1c\ub85c \ud655\uc778" : "Confirm public"}
              </button>
              <button type="button" onClick={() => setConfirmPublic(false)} className="rounded-full border border-amber-200 bg-white px-4 py-2 font-semibold text-amber-900">
                {isKo ? "\ucde8\uc18c" : "Cancel"}
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">{isKo ? "\uacc4\ud68d \ucd9c\ucc98" : "Plan source"}</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <div className="rounded-3xl bg-white/75 p-4">
              {isKo
                ? "\uc774 \ud30c\uc77c\ub7ff\uc740 \ud37c\ube14\ub9ad \ub3c4\uba54\uc778 \uc131\uaca9\uc758 M'Cheyne \uc77d\uae30 \uc804\ud1b5\uc5d0\uc11c \uc601\uac10\uc744 \ubc1b\uc740 \uc77c\uc77c QT \uce74\ub4dc\ub97c \uc21c\ud658\ud574 \ubcf4\uc5ec\uc90d\ub2c8\ub2e4."
                : "This pilot rotates a daily QT card inspired by the public-domain M'Cheyne reading-plan tradition."}
            </div>
            <div className="rounded-3xl bg-white/75 p-4">
              {isKo
                ? "\uac00\uc7a5 \uc548\uc804\ud55c \ubc29\uc2dd\uc740 \uacf5\uac1c \uc77d\uae30 \uc77c\uc815\uc744 \uc0ac\uc6a9\ud558\uace0, \uc694\uc57d\uacfc \uc9c8\ubb38\uc740 \uc81c\ud488 \uc548\uc5d0\uc11c \uc9c1\uc811 \uc0dd\uc131\ud558\ub294 \uac83\uc785\ub2c8\ub2e4."
                : "The safest implementation is to use an open reading schedule and generate our own summaries and reflection questions inside the product."}
            </div>
            <Link href={dailyPlan.sourceUrl} className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">
              {isKo ? "\ucd9c\ucc98 \ubcf4\uae30" : "View plan source"}
            </Link>
          </div>
        </div>

        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">{isKo ? "\uc65c \ubd80\ub2f4\uc774 \uc904\uc5b4\ub4dc\ub294\uac00" : "Why this lowers anxiety"}</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <div className="rounded-3xl bg-white/75 p-4">{isKo ? "\uae30\ubcf8\uac12\uc774 \ube44\uacf5\uac1c\ub77c\uc11c \uc194\uc9c1\ud55c \ubb35\uc0c1\uc774 \uc2e4\uc218 \ud55c \ubc88\uc73c\ub85c \ub178\ucd9c\ub418\uc9c0 \uc54a\uc2b5\ub2c8\ub2e4." : "Private is preselected, so honest reflection is never punished by a careless tap."}</div>
            <div className="rounded-3xl bg-white/75 p-4">{isKo ? "\uacf5\uac1c \uacf5\uc720\ub294 \ud55c \ubc88 \ub354 \uba85\uc2dc\uc801\uc73c\ub85c \ud655\uc778\ud574\uc57c \ud569\ub2c8\ub2e4." : "Public sharing requires a second explicit confirmation step."}</div>
            <div className="rounded-3xl bg-white/75 p-4">{isKo ? "\uc624\ub298\uc758 \uacc4\ud68d\uc774 \ube48 \ud654\uba74 \ubd80\ub2f4\uc744 \uc904\uc774\uace0, \ubc14\ub85c \uc2dc\uc791\ud560 \uad6c\uccb4\uc801\uc778 \ucd9c\ubc1c\uc810\uc744 \uc90d\ub2c8\ub2e4." : "A daily plan removes blank-page pressure by giving users a concrete place to begin."}</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
