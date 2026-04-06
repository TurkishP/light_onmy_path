import type { Metadata } from "next";
import type { ReactNode } from "react";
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
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
