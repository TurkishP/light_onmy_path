import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { getDiscoveryCreators, subscriptionPlans } from "@/lib/data/mock";

export default function DiscoverPage() {
  const creators = getDiscoveryCreators();

  return (
    <div className="space-y-6">
      <section className="panel-strong rounded-[36px] p-6 sm:p-8">
        <SectionHeading
          eyebrow="Open QT discovery"
          title="Follow spiritually trusted people without turning the product into shallow social media."
          description="Open accounts are opt-in, reflective by design, and built to be a later monetization layer for creators, pastors, and mentors."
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
                    {creator.isVerifiedCreator ? <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">Verified</span> : null}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{creator.bio}</p>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span>{creator.publicEntryCount} open entries</span>
                    <span>{creator.followerCount} followers</span>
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
          eyebrow="Business direction"
          title="Subscription structure is already part of the product language."
          description="The MVP does not ship billing yet, but it clearly signals how the business can become cheaper than paper devotionals while still unlocking premium church and creator features."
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
