"use client";

import { signIn } from "next-auth/react";
import { useUiSettings } from "@/components/layout/ui-settings-provider";
import type { AuthProviderMeta } from "@/lib/auth/providers";

type ProviderStatus = AuthProviderMeta & {
  configured: boolean;
};

export function SignInList({ providers }: { providers: ProviderStatus[] }) {
  const { language } = useUiSettings();
  const isKo = language === "ko";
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
            <p className="text-lg font-semibold">{isKo ? "데모 모드로 계속하기" : "Continue in demo mode"}</p>
            <p className="mt-1 text-sm leading-6 text-white/72">{isKo ? "소셜 로그인 키를 설정하는 동안 시드된 교회 데이터를 바로 사용할 수 있습니다." : "Use the seeded church data immediately while you configure social auth keys."}</p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-white/55">
              {configuredCount > 0 ? (isKo ? "로컬 대체 로그인 사용 가능" : "Local fallback remains available") : isKo ? "지금 가장 빠르게 제품을 체험하는 방법" : "Fastest way to test the product right now"}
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
              <p className="text-lg font-semibold text-slate-900">{isKo ? `${provider.label}로 계속하기` : `Continue with ${provider.label}`}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{provider.subtitle}</p>
              <p className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {provider.configured ? (isKo ? "제공자 설정 완료" : "Provider configured") : `${isKo ? "누락됨" : "Missing"}: ${provider.env.join(", ")}`}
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
