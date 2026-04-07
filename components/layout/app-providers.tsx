"use client";

import type { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";
import { PrivacyProvider } from "@/components/privacy/privacy-provider";
import { UiSettingsProvider } from "@/components/layout/ui-settings-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <UiSettingsProvider>
        <PrivacyProvider>{children}</PrivacyProvider>
      </UiSettingsProvider>
    </SessionProvider>
  );
}
