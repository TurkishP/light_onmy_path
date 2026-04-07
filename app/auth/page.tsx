import { SignInList } from "@/components/auth/sign-in-list";
import { authFlowSteps, authImplementationNotes, getAuthProviderStatuses } from "@/lib/auth/providers";

export default async function AuthPage({
  searchParams
}: {
  searchParams: Promise<{ provider?: string }>;
}) {
  const { provider } = await searchParams;
  const selected = provider;
  const providerStatuses = getAuthProviderStatuses();

  return (
    <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Real social auth</p>
        <h1 className="display-font mt-4 text-5xl leading-none text-slate-900">Sign in with the providers your church users already trust.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
          This screen uses real OAuth plumbing through provider APIs with NextAuth. If social credentials are not configured yet, you can
          still enter the app with the demo sign-in button.
        </p>

        <SignInList providers={providerStatuses} />

        <div className="mt-5 rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-6 text-slate-600">
          Social sign-in buttons are enabled only after their client IDs and secrets are added to `.env.local`.
        </div>

        {selected ? (
          <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            Auth callback detected for {selected}. If this provider is configured, the session will continue through the real callback flow.
          </div>
        ) : null}
      </section>

      <section className="space-y-6">
        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Production auth flow</p>
          <div className="mt-5 space-y-3">
            {authFlowSteps.map((step, index) => (
              <div key={step} className="flex gap-4 rounded-3xl bg-white/75 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pine text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <p className="text-sm leading-7 text-slate-600">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel rounded-[32px] p-6">
          <p className="text-sm font-semibold text-slate-900">Provider notes</p>
          <div className="mt-5 space-y-3">
            {providerStatuses.map((provider) => (
              <div key={provider.key} className="rounded-3xl bg-white/75 p-4 text-sm leading-7 text-slate-600">
                <p className="font-semibold text-slate-900">{provider.label}</p>
                <p className="mt-1">{provider.notes[0]}</p>
                <p className="mt-1">{provider.notes[1]}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-500">{provider.callbackPath}</p>
              </div>
            ))}
            {authImplementationNotes.map((note) => (
              <div key={note} className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-600">
                {note}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
