import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import AppleProvider from "next-auth/providers/apple";
import GoogleProvider from "next-auth/providers/google";
import KakaoProvider from "next-auth/providers/kakao";
import NaverProvider from "next-auth/providers/naver";

function hasEnv(...keys: string[]) {
  return keys.every((key) => Boolean(process.env[key]));
}

const providers: NonNullable<NextAuthOptions["providers"]> = [];

providers.push(
  CredentialsProvider({
    id: "demo",
    name: "Demo",
    credentials: {},
    async authorize() {
      return {
        id: "demo-user",
        name: "Demo User",
        email: "demo@lightonmypath.local"
      };
    }
  })
);

if (hasEnv("GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET")) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!
    })
  );
}

if (hasEnv("APPLE_CLIENT_ID", "APPLE_CLIENT_SECRET")) {
  providers.push(
    AppleProvider({
      clientId: process.env.APPLE_CLIENT_ID!,
      clientSecret: process.env.APPLE_CLIENT_SECRET!
    })
  );
}

if (hasEnv("KAKAO_CLIENT_ID", "KAKAO_CLIENT_SECRET")) {
  providers.push(
    KakaoProvider({
      clientId: process.env.KAKAO_CLIENT_ID!,
      clientSecret: process.env.KAKAO_CLIENT_SECRET!
    })
  );
}

if (hasEnv("NAVER_CLIENT_ID", "NAVER_CLIENT_SECRET")) {
  providers.push(
    NaverProvider({
      clientId: process.env.NAVER_CLIENT_ID!,
      clientSecret: process.env.NAVER_CLIENT_SECRET!
    })
  );
}

export const authOptions: NextAuthOptions = {
  providers,
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/auth"
  },
  secret: process.env.NEXTAUTH_SECRET ?? "dev-only-secret-change-me",
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.name = user.name;
        token.email = user.email;
        token.picture = user.image;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.image = typeof token.picture === "string" ? token.picture : null;
      }

      return session;
    }
  }
};
