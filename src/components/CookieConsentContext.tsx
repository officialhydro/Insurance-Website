"use client";

import React, { createContext, useCallback, useContext, useState, useSyncExternalStore } from "react";

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

interface CookieConsentContextValue {
  consent: ConsentPreferences | null;
  hasResponded: boolean;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: { analytics: boolean; advertising: boolean }) => void;
}

const STORAGE_KEY = "ig_cookie_consent_v1";
const CONSENT_EVENT = "ig-consent-change";

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

let cachedRaw: string | null = null;
let cachedParsed: ConsentPreferences | null = null;

function readConsentSnapshot(): ConsentPreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = null;
      return null;
    }
    const parsed = JSON.parse(raw) as ConsentPreferences;
    if (typeof parsed.analytics === "boolean" && typeof parsed.advertising === "boolean") {
      cachedParsed = {
        essential: true,
        analytics: parsed.analytics,
        advertising: parsed.advertising,
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
      return cachedParsed;
    }
  } catch {
    // Ignore storage read errors
  }
  cachedParsed = null;
  return null;
}

function subscribeConsent(callback: () => void): () => void {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CONSENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CONSENT_EVENT, handler);
  };
}

const SERVER_FALLBACK = undefined;

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    readConsentSnapshot,
    () => SERVER_FALLBACK
  );
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  const persist = useCallback((next: ConsentPreferences) => {
    setIsPreferencesOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const acceptAll = useCallback(() => {
    persist({
      essential: true,
      analytics: true,
      advertising: true,
      updatedAt: new Date().toISOString(),
    });
  }, [persist]);

  const rejectNonEssential = useCallback(() => {
    persist({
      essential: true,
      analytics: false,
      advertising: false,
      updatedAt: new Date().toISOString(),
    });
  }, [persist]);

  const savePreferences = useCallback(
    (prefs: { analytics: boolean; advertising: boolean }) => {
      persist({
        essential: true,
        analytics: prefs.analytics,
        advertising: prefs.advertising,
        updatedAt: new Date().toISOString(),
      });
    },
    [persist]
  );

  // During SSR (`snapshot === undefined`), hide the banner until client hydration completes.
  const hasResponded = snapshot === undefined ? true : snapshot !== null;
  const consent = snapshot ?? null;

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        hasResponded,
        isPreferencesOpen,
        openPreferences: () => setIsPreferencesOpen(true),
        closePreferences: () => setIsPreferencesOpen(false),
        acceptAll,
        rejectNonEssential,
        savePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return ctx;
}
