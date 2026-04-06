import { AmbientPlayer } from "@/components/session/ambient-player";
import { musicTracks } from "@/lib/data/mock";

export default function SessionPage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.62fr_0.38fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Focus session</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">A peaceful space for reading, journaling, and prayer.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          The MVP uses a built-in Web Audio ambient engine instead of external media files, so the session experience is self-contained and
          ready for local demos.
        </p>

        <div className="mt-8">
          <AmbientPlayer tracks={musicTracks} />
        </div>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Focus checklist</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <div className="rounded-3xl bg-white/75 p-4">Put the phone face down except for the passage and journal.</div>
            <div className="rounded-3xl bg-white/75 p-4">Choose one guided prompt instead of forcing a long reflection.</div>
            <div className="rounded-3xl bg-white/75 p-4">End with one concrete prayer and one act of obedience.</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
