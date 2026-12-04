"use client";

import React, { createContext, useCallback, useContext, useState, useSyncExternalStore } from "react";

export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

interface CookieConsentContextValue {
  consent: ConsentPreferences;
  isPreferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: { analytics: boolean; advertising: boolean }) => void;
}

const STORAGE_KEY = "ig_cookie_consent_v1";
const CONSENT_EVENT = "ig-consent-change";

const DEFAULT_CONSENT: ConsentPreferences = {
  essential: true,
  analytics: true,
  advertising: true,
  updatedAt: "2026-12-04T00:00:00.000Z",
};

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

let cachedRaw: string | null = null;
let cachedParsed: ConsentPreferences = DEFAULT_CONSENT;

function readConsentSnapshot(): ConsentPreferences {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedParsed;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_CONSENT;
      return DEFAULT_CONSENT;
    }
    const parsed = JSON.parse(raw) as ConsentPreferences;
    if (typeof parsed.analytics === "boolean" && typeof parsed.advertising === "boolean") {
      cachedParsed = {
        essential: true,
        analytics: parsed.analytics,
        advertising: parsed.advertising,
        updatedAt: parsed.updatedAt || DEFAULT_CONSENT.updatedAt,
      };
      return cachedParsed;
    }
  } catch {
    // Ignore storage read errors
  }
  cachedParsed = DEFAULT_CONSENT;
  return DEFAULT_CONSENT;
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

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsentSnapshot,
    () => DEFAULT_CONSENT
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

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        isPreferencesOpen,
        openPreferences: () => setIsPreferencesOpen(true),
        closePreferences: () => setIsPreferencesOpen(false),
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
