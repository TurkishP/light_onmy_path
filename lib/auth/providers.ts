import type { AuthProviderKey } from "@/lib/db/schema";

export const authProviders: Array<{
  key: AuthProviderKey;
  label: string;
  subtitle: string;
  accent: string;
}> = [
  {
    key: "google",
    label: "Google",
    subtitle: "Fastest onboarding for most users",
    accent: "from-rose-100 to-orange-100"
  },
  {
    key: "kakao",
    label: "Kakao",
    subtitle: "Critical for Korean mobile adoption",
    accent: "from-amber-100 to-yellow-100"
  },
  {
    key: "apple",
    label: "Apple",
    subtitle: "Privacy-forward iPhone sign in",
    accent: "from-slate-100 to-zinc-100"
  },
  {
    key: "naver",
    label: "Naver",
    subtitle: "Korean identity option for broader reach",
    accent: "from-emerald-100 to-lime-100"
  }
];

export const authFlowSteps = [
  "User taps a social provider on mobile or web.",
  "Supabase Auth receives the OAuth callback and creates an identity row.",
  "A profile record is created if it does not exist, then the user is sent to onboarding.",
  "Onboarding collects church, verse, profile privacy, and default QT visibility.",
  "All feed and profile reads are gated by row-level security based on the chosen scope."
] as const;

export const authImplementationNotes = [
  "Google and Apple can be configured directly with Supabase social auth.",
  "Kakao and Naver should be added through OIDC/OpenID provider configuration or a thin auth proxy.",
  "Keep provider metadata in a single registry so adding future Korean providers does not touch UI code.",
  "Persist a normalized provider profile payload before creating church/community memberships."
] as const;
