import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDiscoveryCreators, subscriptionPlans } from "@/lib/data/mock";
import { getRequestLanguage } from "@/lib/i18n/language";

export default async function DiscoverPage() {
  const language = await getRequestLanguage();
  const isKo = language === "ko";
  const creators = getDiscoveryCreators();

  return (
    <div className="space-y-6">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <SectionHeading
          eyebrow={isKo ? "오픈 QT 발견" : "Open QT discovery"}
          title={isKo ? "제품이 가벼운 소셜미디어가 되지 않으면서도 영적으로 신뢰할 수 있는 사람들을 팔로우하세요." : "Follow spiritually trusted people without turning the product into shallow social media."}
          description={isKo ? "오픈 계정은 선택적으로만 활성화되며, 묵상 중심으로 설계되어 있고, 나중에는 창작자·목회자·멘토를 위한 수익화 레이어가 될 수 있습니다." : "Open accounts are opt-in, reflective by design, and built to be a later monetization layer for creators, pastors, and mentors."}
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          {creators.map((creator) => (
            <Link key={creator.id} href={`/profile/${creator.handle}`} className="panel rounded-[30px] p-6">
              <div className="flex items-start gap-4">
                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${creator.avatarTone} text-sm font-semibold text-slate-700`}>
                  {creator.avatarLabel}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-900">{creator.displayName}</p>
                    {creator.isVerifiedCreator ? <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">{isKo ? "인증됨" : "Verified"}</span> : null}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{creator.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span>{creator.publicEntryCount} {isKo ? "오픈 글" : "open entries"}</span>
                    <span>{creator.followerCount} {isKo ? "팔로워" : "followers"}</span>
                    {creator.spiritualRole ? <span>{creator.spiritualRole}</span> : null}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="panel rounded-[36px] p-6 sm:p-8">
        <SectionHeading
          eyebrow={isKo ? "비즈니스 방향" : "Business direction"}
          title={isKo ? "구독 구조는 이미 제품 언어 안에 포함되어 있습니다." : "Subscription structure is already part of the product language."}
          description={isKo ? "이 MVP에는 아직 결제가 들어가 있지 않지만, 종이 큐티책보다 더 합리적인 비용 구조와 교회·창작자용 프리미엄 기능의 방향을 분명하게 보여줍니다." : "The MVP does not ship billing yet, but it clearly signals how the business can become cheaper than paper devotionals while still unlocking premium church and creator features."}
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-4">
          {subscriptionPlans.map((plan) => (
            <div key={plan.id} className="rounded-[30px] bg-white/80 p-5">
              <p className="font-semibold text-slate-900">{plan.name}</p>
              <p className="mt-2 text-sm font-medium text-pine">{plan.monthlyPrice}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{plan.highlight}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
