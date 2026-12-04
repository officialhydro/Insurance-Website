"use client";

import React, { useEffect } from "react";
import { adsConfig, isAdSenseConfigured, type AdSlotConfig } from "@/config/ads";
import { useCookieConsent } from "./CookieConsentContext";

type SlotKey = keyof typeof adsConfig.slots;

interface AdSlotProps {
  slotKey: SlotKey;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function AdSlot({ slotKey, className = "" }: AdSlotProps) {
  const slot: AdSlotConfig = adsConfig.slots[slotKey];
  const { consent } = useCookieConsent();
  const adsenseReady = isAdSenseConfigured() && Boolean(consent?.advertising);

  useEffect(() => {
    if (adsenseReady) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ignore AdSense push errors before script initialization
      }
    }
  }, [adsenseReady]);

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slot.id}
      className={`w-full flex flex-col items-center justify-center ${className}`}
    >
      <div
        className="w-full mx-auto rounded-lg border border-dashed border-[#d8d2c7] bg-[#faf8f5] flex flex-col items-center justify-center px-4 py-3 text-center transition-colors"
        style={{
          minHeight: `${slot.minHeightPx}px`,
          maxWidth: slot.maxWidthPx ? `${slot.maxWidthPx}px` : undefined,
        }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280] mb-1">
          {slot.label}
        </span>

        {adsenseReady ? (
          <ins
            className="adsbygoogle block w-full"
            data-ad-client={adsConfig.publisherId}
            data-ad-slot={slot.slotId}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : (
          <div className="text-xs text-[#64748b] max-w-md">
            <p className="font-medium text-[#475569]">Reserved Advertising Placement</p>
            <p className="text-[11px] text-[#6b7280] mt-0.5">
              {slot.description} · Slot ID: <code className="font-mono">{slot.slotId}</code>
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
