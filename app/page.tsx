import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";
import { authProviders } from "@/lib/auth/providers";
import { communities, guidedPrompts, subscriptionPlans } from "@/lib/data/mock";
import { getRequestLanguage } from "@/lib/i18n/language";

const screenPreviews = [
  {
    title: "Guided QT writing",
    body: "Move from passage to prayer in a few calm prompts instead of facing a blank page alone.",
    metric: "3 min",
    detail: "Fast-start devotional flow"
  },
  {
    title: "Trust-first sharing",
    body: "Every QT clearly says who can see it, starts private by default, and can be edited later.",
    metric: "5 scopes",
    detail: "Privacy built into the writing flow"
  },
  {
    title: "Open QT discovery",
    body: "Trusted leaders and mature believers can intentionally share public reflections that others learn from.",
    metric: "Creator-ready",
    detail: "Future monetization path"
  }
];

export default async function LandingPage() {
  const language = await getRequestLanguage();
  const isKo = language === "ko";
  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr]">
        <div className="panel-strong rounded-[36px] px-6 py-8 sm:px-8 sm:py-10">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-white/80 bg-white/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-pine/80">
              {isKo ? "교회 전체를 위한 QT" : "Quiet time for the whole church"}
            </span>
            <div className="space-y-4">
              <h1 className="display-font max-w-3xl text-5xl leading-none text-slate-900 sm:text-6xl lg:text-7xl">
                {isKo ? "실제 교회 생활에 맞춘 더 차분하고, 더 사회적이며, 더 프라이버시 중심적인 QT 플랫폼." : "A calmer, more social, privacy-first QT platform for real church life."}
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                {isKo
                  ? "Light On My Path는 사람들이 더 빨리 QT를 시작하고, 공동체의 도움으로 꾸준히 이어가며, 정말 원할 때만 나눌 수 있도록 돕습니다. 또 하나의 종이 QT를 들고 다니는 것보다 더 안전하고, 더 따뜻하고, 더 부담 없게 느껴지도록 설계했습니다."
                  : "Light On My Path helps people begin QT faster, stay consistent with community support, and share only when they truly mean to. It is designed to feel safer, warmer, and cheaper than carrying another printed QT subscription."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/auth" className="rounded-full bg-pine px-6 py-3 text-sm font-semibold text-white">
                {isKo ? "로그인 시작하기" : "Start the sign-in flow"}
              </Link>
              <Link href="/feed" className="rounded-full border border-slate-200 bg-white/75 px-6 py-3 text-sm font-semibold text-slate-700">
                {isKo ? "프라이버시 피드 보기" : "View the privacy-aware feed"}
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <StatCard label={isKo ? "시작 장벽" : "Starter friction"} value={isKo ? "낮음" : "Low"} detail={isKo ? "가이드형 흐름이 빈 화면 부담을 줄여줍니다." : "Prompted flow reduces blank-page fatigue."} icon="01" />
              <StatCard label={isKo ? "공유 제어" : "Sharing control"} value={isKo ? "명확함" : "Explicit"} detail={isKo ? "비공개, 그룹, 공동체, 팔로워, 공개 범위를 제공합니다." : "Private, group, community, follower, and public scopes."} icon="02" />
              <StatCard label={isKo ? "수익 모델" : "Monetization"} value={isKo ? "준비됨" : "Ready"} detail={isKo ? "오픈 QT와 교회 플랜이 구조에 포함되어 있습니다." : "Open QT and church plans are part of the model."} icon="03" />
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div className="panel rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{isKo ? "이 제품이 다른 점" : "What makes this different"}</p>
            <div className="mt-5 space-y-4">
              {screenPreviews.map((item) => (
                <div key={item.title} className="rounded-3xl bg-white/75 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-semibold text-slate-900">{item.title}</h3>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">{item.metric}</span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
                  <p className="mt-3 text-sm font-medium text-pine">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel rounded-[32px] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">{isKo ? "소셜 로그인" : "Provider-backed auth"}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {authProviders.map((provider) => (
                <div key={provider.key} className={`rounded-3xl bg-gradient-to-br ${provider.accent} p-4`}>
                  <p className="font-semibold text-slate-900">{provider.label}</p>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{provider.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="panel rounded-[36px] p-6 sm:p-8">
        <SectionHeading
          eyebrow={isKo ? "MVP 기능 구성" : "MVP product surface"}
          title={isKo ? "개인 묵상, 신뢰할 수 있는 공동체, 의도적인 공개 나눔을 모두 지원하도록 만들었습니다." : "Built to support private devotion, trusted community, and intentional public teaching."}
          description={isKo ? "이 MVP는 실제 로그인, 비공개 우선 글쓰기, 선택적 공유, 발견 기능, 오픈 QT 프로필, 집중 세션, 그리고 스타트업 성장 기반까지 전체 흐름을 담고 있습니다." : "The MVP covers the full loop: real auth plumbing, private-first writing, selective sharing, discovery, open QT profiles, focus sessions, and product foundations for startup growth."}
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-pine">{isKo ? "시작 부담 줄이기" : "Friction reduction"}</p>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              {guidedPrompts.map((prompt) => (
                <li key={prompt}>- {prompt}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-pine">{isKo ? "교회 네트워크" : "Church graph"}</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
              {communities.map((community) => (
                <div key={community.id} className="rounded-2xl bg-slate-50 p-4">
                  <p className="font-semibold text-slate-900">{community.name}</p>
                  <p>{community.summary}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] bg-white/80 p-6">
            <p className="text-sm font-semibold text-pine">{isKo ? "수익 경로" : "Revenue path"}</p>
            <div className="mt-4 space-y-3">
              {subscriptionPlans.slice(1).map((plan) => (
                <div key={plan.id} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold text-slate-900">{plan.name}</p>
                    <span className="text-sm font-medium text-pine">{plan.monthlyPrice}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{plan.highlight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
