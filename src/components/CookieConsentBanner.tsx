"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Shield, X } from "lucide-react";
import { useCookieConsent } from "./CookieConsentContext";

export function CookieConsentBanner() {
  const {
    consent,
    hasResponded,
    isPreferencesOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    rejectNonEssential,
    savePreferences,
  } = useCookieConsent();

  const [draftAnalytics, setDraftAnalytics] = useState<boolean | null>(null);
  const [draftAdvertising, setDraftAdvertising] = useState<boolean | null>(null);

  const analyticsEnabled = draftAnalytics ?? consent?.analytics ?? false;
  const advertisingEnabled = draftAdvertising ?? consent?.advertising ?? false;

  const handleClose = () => {
    setDraftAnalytics(null);
    setDraftAdvertising(null);
    closePreferences();
  };

  const handleSave = () => {
    savePreferences({
      analytics: analyticsEnabled,
      advertising: advertisingEnabled,
    });
    setDraftAnalytics(null);
    setDraftAdvertising(null);
  };

  const showBanner = !hasResponded && !isPreferencesOpen;

  return (
    <>
      {showBanner && (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-0 inset-x-0 z-50 border-t border-[#e5e0d8] bg-white/95 backdrop-blur-sm shadow-lg"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl text-sm text-[#374151]">
              <p className="font-semibold text-[#0f2442] mb-1">Your Privacy Choices</p>
              <p>
                We use essential cookies to keep this publication functioning. With your consent, we
                also use analytics and advertising cookies (such as Google Analytics and Google
                AdSense) to measure readership and support free educational guides. Non-essential
                tracking does not load until you choose. Read our{" "}
                <Link href="/cookie-policy" className="underline text-[#1b365d] hover:text-[#2b6cb0]">
                  Cookie Policy
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy" className="underline text-[#1b365d] hover:text-[#2b6cb0]">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0f2442] border border-[#d1cdc4] rounded-md hover:bg-[#faf8f5] transition-colors cursor-pointer"
              >
                Manage Preferences
              </button>
              <button
                type="button"
                onClick={rejectNonEssential}
                className="px-3.5 py-2 text-xs sm:text-sm font-medium text-[#0f2442] bg-[#f3efe8] rounded-md hover:bg-[#e8e2d7] transition-colors cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0f2442] rounded-md hover:bg-[#1b365d] transition-colors cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </aside>
      )}

      {isPreferencesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f2442]/45 p-4"
        >
          <div className="w-full max-w-lg rounded-xl bg-white border border-[#e5e0d8] shadow-xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#e5e0d8] px-6 py-4 bg-[#faf8f5]">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#0f2442]" aria-hidden="true" />
                <h2 id="cookie-modal-title" className="text-lg font-semibold text-[#0f2442]">
                  Privacy &amp; Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close privacy preferences"
                className="rounded-md p-1 text-[#525d6b] hover:bg-[#e5e0d8]/50 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-5 space-y-4 text-sm text-[#374151]">
              <p className="text-[#525d6b]">
                Manage how cookies and similar technologies are used on this site in accordance with
                GDPR and applicable US state privacy laws.
              </p>

              <div className="rounded-lg border border-[#e5e0d8] p-4 bg-[#faf8f5]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#0f2442]">Essential Cookies</p>
                    <p className="text-xs text-[#525d6b] mt-0.5">
                      Required for storing your consent preferences and core site security.
                    </p>
                  </div>
                  <span className="text-xs font-medium text-[#0f2442] bg-[#eaf2fb] px-2.5 py-1 rounded-full">
                    Always Active
                  </span>
                </div>
              </div>

              <label className="flex items-start justify-between gap-4 rounded-lg border border-[#e5e0d8] p-4 cursor-pointer hover:bg-[#faf8f5]/60">
                <div>
                  <span className="font-semibold text-[#0f2442] block">Analytics Cookies</span>
                  <span className="text-xs text-[#525d6b] block mt-0.5">
                    Helps us understand which insurance guides are most useful (e.g., Google
                    Analytics 4).
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0f2442] cursor-pointer"
                />
              </label>

              <label className="flex items-start justify-between gap-4 rounded-lg border border-[#e5e0d8] p-4 cursor-pointer hover:bg-[#faf8f5]/60">
                <div>
                  <span className="font-semibold text-[#0f2442] block">Advertising Cookies</span>
                  <span className="text-xs text-[#525d6b] block mt-0.5">
                    Allows display advertising networks such as Google AdSense to serve relevant ads
                    and measure ad performance.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={advertisingEnabled}
                  onChange={(e) => setDraftAdvertising(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0f2442] cursor-pointer"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#e5e0d8] px-6 py-4 bg-[#faf8f5]">
              <button
                type="button"
                onClick={() => {
                  setDraftAnalytics(null);
                  setDraftAdvertising(null);
                  rejectNonEssential();
                }}
                className="px-3.5 py-2 text-sm font-medium text-[#0f2442] border border-[#d1cdc4] rounded-md hover:bg-white cursor-pointer"
              >
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#0f2442] rounded-md hover:bg-[#1b365d] cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
