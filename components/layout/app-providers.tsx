"use client";

import type { ReactNode } from "react";
import { PrivacyProvider } from "@/components/privacy/privacy-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return <PrivacyProvider>{children}</PrivacyProvider>;
}
