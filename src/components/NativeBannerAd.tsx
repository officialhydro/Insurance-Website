"use client";

import React, { useEffect } from "react";
import { adsConfig } from "@/config/ads";
import { useCookieConsent } from "./CookieConsentContext";

export function NativeBannerAd({ className = "" }: { className?: string }) {
  const nativeConfig = adsConfig.network.nativeBanner;
  const { consent } = useCookieConsent();
  const canServeAd = nativeConfig.enabled && Boolean(consent?.advertising);

  useEffect(() => {
    if (!canServeAd) return;

    const existing = document.querySelector(`script[src="${nativeConfig.src}"]`);
    if (existing) return;

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");
    script.src = nativeConfig.src;
    document.body.appendChild(script);
  }, [canServeAd, nativeConfig.src]);

  if (!nativeConfig.enabled) {
    return null;
  }

  return (
    <aside
      aria-label="Sponsored Content"
      data-ad-unit={nativeConfig.id}
      className={`w-full ${className}`}
    >
      <div className="w-full rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-4 sm:p-5 min-h-[250px] flex flex-col justify-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280] mb-3 block">
          {nativeConfig.label}
        </span>

        {/* Exact container ID required by the ad network — never duplicated on a page */}
        <div id={nativeConfig.containerId} className="w-full" />

        {!canServeAd && (
          <div className="text-center py-6 text-xs text-[#64748b]">
            <p className="font-medium text-[#475569]">Reserved Native Advertisement Section</p>
            <p className="text-[11px] text-[#6b7280] mt-1">
              Container ID: <code className="font-mono">{nativeConfig.containerId}</code> &middot;
              Consent-gated
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
