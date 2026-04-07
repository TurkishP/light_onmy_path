import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AppProviders } from "@/components/layout/app-providers";
import { SiteShell } from "@/components/layout/site-shell";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Light On My Path",
  description: "Church-wide QT platform MVP with journaling, selective sharing, open QT discovery, and focus sessions."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <AppProviders>
          <SiteShell>{children}</SiteShell>
        </AppProviders>
      </body>
    </html>
  );
}
