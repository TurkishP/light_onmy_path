export default function WritePage() {
  return (
    <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Guided composer</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Write a meaningful QT without fighting the blank page.</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          This MVP keeps the most helpful prompt structure visible, because many users struggle not with desire but with simply getting
          started.
        </p>

        <form className="mt-8 space-y-5">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Passage</span>
              <input defaultValue="시편 119:105" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-medium text-slate-700">Visibility</span>
              <select className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none">
                <option>Selected group only</option>
                <option>Private</option>
                <option>Community-wide</option>
                <option>Followers only</option>
                <option>Public</option>
              </select>
            </label>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-700">Title</span>
            <input defaultValue="출근길을 비추는 작은 등불" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
          </label>

          <div className="grid gap-4">
            {[
              "무엇이 가장 마음에 남았나요?",
              "이 말씀은 하나님에 대해 무엇을 보여주나요?",
              "오늘 삶에서 어떻게 순종할 수 있을까요?",
              "무엇을 위해 기도해야 하나요?"
            ].map((prompt, index) => (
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
              <input defaultValue="출근길, 순종, 습관" className="rounded-2xl border border-white/80 bg-white/85 px-4 py-3 outline-none" />
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
              Save QT entry
            </button>
            <button type="button" className="rounded-full border border-white/80 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700">
              Save draft
            </button>
          </div>
        </form>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Why this flow works</p>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <div className="rounded-3xl bg-white/75 p-4">A short structure is more approachable than a blank journal.</div>
            <div className="rounded-3xl bg-white/75 p-4">Sharing settings live beside the writing flow, so privacy is not an afterthought.</div>
            <div className="rounded-3xl bg-white/75 p-4">The same entry can power your archive, group encouragement, and future creator streams.</div>
          </div>
        </div>
      </aside>
    </div>
  );
}
