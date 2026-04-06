import Link from "next/link";
import { authFlowSteps, authImplementationNotes, authProviders } from "@/lib/auth/providers";

export default async function AuthPage({
  searchParams
}: {
  searchParams: Promise<{ provider?: string }>;
}) {
  const { provider } = await searchParams;
  const selected = provider;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Auth MVP</p>
        <h1 className="display-font mt-4 text-5xl leading-none text-slate-900">Choose the sign-in path that already fits church life.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">
          The live repo ships a demo auth shell for local pilots, but the architecture is prepared for Supabase social login with Google,
          Kakao, Apple, and Naver.
        </p>

        <div className="mt-8 grid gap-4">
          {authProviders.map((provider) => (
            <Link
              key={provider.key}
              href={`/onboarding?provider=${provider.key}`}
              className={`rounded-[28px] bg-gradient-to-br ${provider.accent} p-5 transition hover:-translate-y-0.5`}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-lg font-semibold text-slate-900">Continue with {provider.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{provider.subtitle}</p>
                </div>
                <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                  {provider.key}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {selected ? (
          <div className="mt-6 rounded-3xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-900">
            Demo redirect detected: {selected}. In production this is where the OAuth callback would resume onboarding.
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
            {authImplementationNotes.map((note) => (
              <div key={note} className="rounded-3xl bg-white/75 p-4 text-sm leading-7 text-slate-600">
                {note}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
