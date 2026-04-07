"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type AppLanguage = "ko" | "en";

type UiSettingsContextValue = {
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
};

const storageKey = "light-on-my-path-ui-settings";
const UiSettingsContext = createContext<UiSettingsContextValue | null>(null);

export function UiSettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<AppLanguage>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);

    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as { language?: AppLanguage };
      if (parsed.language === "ko" || parsed.language === "en") {
        setLanguage(parsed.language);
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify({ language }));
    document.cookie = `light-on-my-path-language=${language}; path=/; max-age=31536000; samesite=lax`;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage
    }),
    [language]
  );

  return <UiSettingsContext.Provider value={value}>{children}</UiSettingsContext.Provider>;
}

export function useUiSettings() {
  const context = useContext(UiSettingsContext);

  if (!context) {
    throw new Error("useUiSettings must be used within a UiSettingsProvider");
  }

  return context;
}
