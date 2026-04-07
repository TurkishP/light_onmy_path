"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { QtEntry, VisibilityScope } from "@/lib/db/schema";
import { demoUserId, getCurrentUser, profiles, qtEntries } from "@/lib/data/mock";

type PrivacyState = {
  defaultVisibility: VisibilityScope;
  panicModeEnabled: boolean;
  openQtProfileEnabled: boolean;
  entryVisibilityOverrides: Record<string, VisibilityScope>;
};

type PrivacyContextValue = PrivacyState & {
  getResolvedVisibility: (entry: QtEntry) => VisibilityScope;
  isEntryEditable: (entry: QtEntry) => boolean;
  isOpenQtProfileLive: (userId: string) => boolean;
  setDefaultVisibility: (visibility: VisibilityScope) => void;
  setEntryVisibility: (entryId: string, visibility: VisibilityScope) => void;
  bulkUpdateOwnEntries: (visibility: VisibilityScope) => void;
  setPanicModeEnabled: (enabled: boolean) => void;
  setOpenQtProfileEnabled: (enabled: boolean) => void;
};

const storageKey = "light-on-my-path-privacy";

const initialState: PrivacyState = {
  defaultVisibility: getCurrentUser().privacy.defaultEntryVisibility,
  panicModeEnabled: false,
  openQtProfileEnabled: getCurrentUser().privacy.openQtProfileEnabled,
  entryVisibilityOverrides: {}
};

const PrivacyContext = createContext<PrivacyContextValue | null>(null);

export function PrivacyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PrivacyState>(initialState);

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored) as PrivacyState;
      setState(parsed);
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state]);

  const value = useMemo<PrivacyContextValue>(() => {
    function getResolvedVisibility(entry: QtEntry): VisibilityScope {
      if (entry.authorId !== demoUserId) {
        return entry.visibility;
      }

      if (state.panicModeEnabled) {
        return "private";
      }

      return state.entryVisibilityOverrides[entry.id] ?? entry.visibility;
    }

    return {
      ...state,
      getResolvedVisibility,
      isEntryEditable: (entry) => entry.authorId === demoUserId,
      isOpenQtProfileLive: (userId) => {
        if (userId === demoUserId) {
          return state.openQtProfileEnabled && !state.panicModeEnabled;
        }

        return profiles.find((profile) => profile.id === userId)?.isOpenAccount ?? false;
      },
      setDefaultVisibility: (visibility) => {
        setState((current) => ({
          ...current,
          defaultVisibility: visibility
        }));
      },
      setEntryVisibility: (entryId, visibility) => {
        setState((current) => ({
          ...current,
          entryVisibilityOverrides: {
            ...current.entryVisibilityOverrides,
            [entryId]: visibility
          }
        }));
      },
      bulkUpdateOwnEntries: (visibility) => {
        const nextOverrides = Object.fromEntries(qtEntries.filter((entry) => entry.authorId === demoUserId).map((entry) => [entry.id, visibility]));
        setState((current) => ({
          ...current,
          entryVisibilityOverrides: nextOverrides
        }));
      },
      setPanicModeEnabled: (enabled) => {
        setState((current) => ({
          ...current,
          panicModeEnabled: enabled
        }));
      },
      setOpenQtProfileEnabled: (enabled) => {
        setState((current) => ({
          ...current,
          openQtProfileEnabled: enabled
        }));
      }
    };
  }, [state]);

  return <PrivacyContext.Provider value={value}>{children}</PrivacyContext.Provider>;
}

export function usePrivacy() {
  const context = useContext(PrivacyContext);

  if (!context) {
    throw new Error("usePrivacy must be used within a PrivacyProvider");
  }

  return context;
}
