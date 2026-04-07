import type { AuthProviderKey } from "@/lib/db/schema";

export type AuthProviderMeta = {
  key: AuthProviderKey;
  label: string;
  subtitle: string;
  accent: string;
  env: string[];
  docsUrl: string;
  officialDocsUrl: string;
  callbackPath: string;
  notes: string[];
};

export const authProviders: AuthProviderMeta[] = [
  {
    key: "google",
    label: "Google",
    subtitle: "Fastest low-friction sign in for most church members.",
    accent: "from-rose-100 to-orange-100",
    env: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
    docsUrl: "https://authjs.dev/reference/core/providers/google",
    officialDocsUrl: "https://developers.google.com/identity/protocols/oauth2",
    callbackPath: "/api/auth/callback/google",
    notes: ["Uses the standard Google OAuth flow.", "Best default for broad web adoption."]
  },
  {
    key: "apple",
    label: "Apple",
    subtitle: "Important for privacy-conscious iPhone users.",
    accent: "from-slate-100 to-zinc-100",
    env: ["APPLE_CLIENT_ID", "APPLE_CLIENT_SECRET"],
    docsUrl: "https://authjs.dev/reference/core/providers/apple",
    officialDocsUrl: "https://developer.apple.com/documentation/sign_in_with_apple",
    callbackPath: "/api/auth/callback/apple",
    notes: ["Apple requires an HTTPS callback URL.", "The client secret must be a JWT generated from Apple developer credentials."]
  },
  {
    key: "kakao",
    label: "Kakao",
    subtitle: "Critical for Korean mobile-first sign in behavior.",
    accent: "from-amber-100 to-yellow-100",
    env: ["KAKAO_CLIENT_ID", "KAKAO_CLIENT_SECRET"],
    docsUrl: "https://authjs.dev/reference/core/providers/kakao",
    officialDocsUrl: "https://developers.kakao.com/docs/latest/en/kakaologin/common",
    callbackPath: "/api/auth/callback/kakao",
    notes: ["Configure the Kakao Login redirect URI in the Kakao developer console.", "Best paired with profile and email consent scopes."]
  },
  {
    key: "naver",
    label: "Naver",
    subtitle: "Strong local identity option for Korean church users.",
    accent: "from-emerald-100 to-lime-100",
    env: ["NAVER_CLIENT_ID", "NAVER_CLIENT_SECRET"],
    docsUrl: "https://authjs.dev/reference/core/providers/naver",
    officialDocsUrl: "https://developers.naver.com/docs/login/api/",
    callbackPath: "/api/auth/callback/naver",
    notes: ["Naver uses OAuth 2.0.", "Register the callback URL exactly in the Naver developer console."]
  }
];

export function getAuthProviderStatuses() {
  return authProviders.map((provider) => ({
    ...provider,
    configured: provider.env.every((envKey) => Boolean(process.env[envKey]))
  }));
}

export const authFlowSteps = [
  "A user chooses a provider from the custom church-friendly sign-in page.",
  "NextAuth redirects to the provider OAuth API using the configured client credentials.",
  "The provider callback returns to /api/auth/callback/{provider} and the session cookie is created.",
  "The app can then provision or hydrate the church profile and privacy defaults.",
  "Entry visibility still controls who can read content, even after successful sign in."
] as const;

export const authImplementationNotes = [
  "Google, Apple, Kakao, and Naver are all wired through real OAuth providers rather than mock redirects.",
  "Providers are enabled only when their client credentials exist, so the repo still runs locally without secrets.",
  "Apple requires a JWT client secret and a live HTTPS redirect URI, even for testing beyond local mock UI.",
  "Kakao and Naver are kept first-class because Korean churches need regional auth behavior, not just global defaults."
] as const;
