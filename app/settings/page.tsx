import { getCurrentUser, subscriptionPlans, visibilityLabels } from "@/lib/data/mock";

export default function SettingsPage() {
  const currentUser = getCurrentUser();

  return (
    <div className="grid gap-6 xl:grid-cols-[0.58fr_0.42fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Settings</p>
        <h1 className="display-font mt-3 text-5xl leading-none text-slate-900">Privacy first, business ready.</h1>

        <div className="mt-8 space-y-5">
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Profile visibility</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">Current setting: {currentUser.profileVisibility}</p>
          </div>
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Default QT visibility</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {Object.values(visibilityLabels).map((label) => (
                <span key={label} className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-600">
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-slate-900">Church visibility</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              The church name can remain hidden publicly while still powering community matching and access controls.
            </p>
          </div>
        </div>
      </section>

      <aside className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Plan roadmap</p>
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
