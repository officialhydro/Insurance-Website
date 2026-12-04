"use client";

import React from "react";
import { adsConfig, type NetworkBannerKey } from "@/config/ads";
import { useCookieConsent } from "./CookieConsentContext";

interface NetworkBannerAdProps {
  unitKey: NetworkBannerKey;
  className?: string;
}

export function NetworkBannerAd({ unitKey, className = "" }: NetworkBannerAdProps) {
  const unit = adsConfig.network[unitKey];
  const { consent } = useCookieConsent();

  if (!unit.enabled) {
    return null;
  }

  const canServeAd = Boolean(consent?.advertising);

  const srcDoc = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; background: transparent; display: flex; align-items: center; justify-content: center; }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${unit.key}',
        'format' : 'iframe',
        'height' : ${unit.height},
        'width' : ${unit.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${unit.src}"></script>
  </body>
</html>`;

  return (
    <aside
      aria-label="Advertisement"
      data-ad-unit={unit.id}
      className={`w-full flex flex-col items-center justify-center ${className}`}
    >
      <div className="flex flex-col items-center max-w-full">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280] mb-1.5">
          {unit.label}
        </span>

        <div
          className="max-w-full overflow-hidden rounded-lg border border-dashed border-[#d8d2c7] bg-[#faf8f5] flex items-center justify-center"
          style={{
            width: `${unit.width}px`,
            height: `${unit.height}px`,
          }}
        >
          {canServeAd ? (
            <iframe
              title={unit.description}
              srcDoc={srcDoc}
              width={unit.width}
              height={unit.height}
              loading="lazy"
              scrolling="no"
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-same-origin"
              className="border-0 block max-w-full"
            />
          ) : (
            <div className="px-3 text-center text-[11px] text-[#64748b] leading-tight">
              <p className="font-medium text-[#475569]">{unit.description}</p>
              <p className="text-[10px] text-[#6b7280] mt-0.5">
                Reserved space &middot; Consent-gated
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
