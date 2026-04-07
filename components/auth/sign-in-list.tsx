"use client";

import { signIn } from "next-auth/react";
import type { AuthProviderMeta } from "@/lib/auth/providers";

type ProviderStatus = AuthProviderMeta & {
  configured: boolean;
};

export function SignInList({ providers }: { providers: ProviderStatus[] }) {
  const configuredCount = providers.filter((provider) => provider.configured).length;

  return (
    <div className="mt-8 grid gap-4">
      <button
        type="button"
        onClick={() => signIn("demo", { callbackUrl: "/feed" })}
        className="rounded-[28px] bg-black p-5 text-left text-white transition hover:-translate-y-0.5"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold">Continue in demo mode</p>
            <p className="mt-1 text-sm leading-6 text-white/72">Use the seeded church data immediately while you configure social auth keys.</p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-white/55">
              {configuredCount > 0 ? "Local fallback remains available" : "Fastest way to test the product right now"}
            </p>
          </div>
          <span className="rounded-full bg-white/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            Demo
          </span>
        </div>
      </button>

      {providers.map((provider) => (
        <button
          key={provider.key}
          type="button"
          disabled={!provider.configured}
          onClick={() => signIn(provider.key, { callbackUrl: "/feed" })}
          className={`rounded-[28px] bg-gradient-to-br ${provider.accent} p-5 text-left transition ${provider.configured ? "hover:-translate-y-0.5" : "cursor-not-allowed opacity-60"}`}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-lg font-semibold text-slate-900">Continue with {provider.label}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{provider.subtitle}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {provider.configured ? "Provider configured" : `Missing: ${provider.env.join(", ")}`}
              </p>
            </div>
            <span className="rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
              {provider.key}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
}
