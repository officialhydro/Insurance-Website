"use client";

import React from "react";
import { useCookieConsent } from "./CookieConsentContext";

export function CookieSettingsButton() {
  const { openPreferences } = useCookieConsent();
  return (
    <button
      type="button"
      onClick={openPreferences}
      className="inline-flex items-center rounded-md bg-[#0f2442] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1b365d] transition-colors cursor-pointer"
    >
      Manage Cookie Preferences
    </button>
  );
}
