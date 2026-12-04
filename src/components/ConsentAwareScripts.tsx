"use client";

import React from "react";
import Script from "next/script";
import { useCookieConsent } from "./CookieConsentContext";
import { analyticsConfig, isGa4Configured, isGtmConfigured } from "@/config/analytics";
import { adsConfig, isAdSenseConfigured } from "@/config/ads";

/**
 * Consent-Gated Third-Party Scripts
 *
 * Strictly enforces that GA4, GTM, Google AdSense, and Social Bar scripts are ONLY loaded:
 * 1. When enabled/configured, AND
 * 2. After the visitor has explicitly consented to the relevant category.
 */
export function ConsentAwareScripts() {
  const { consent } = useCookieConsent();

  const canLoadAnalytics = Boolean(consent?.analytics);
  const canLoadAds = Boolean(consent?.advertising);
  const socialBar = adsConfig.network.socialBar;

  return (
    <>
      {canLoadAnalytics && isGa4Configured() && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${analyticsConfig.ga4MeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${analyticsConfig.ga4MeasurementId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {canLoadAnalytics && isGtmConfigured() && (
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${analyticsConfig.gtmContainerId}');
          `}
        </Script>
      )}

      {canLoadAds && isAdSenseConfigured() && (
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsConfig.publisherId}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}

      {/* 3. Social Bar Ad — rendered immediately before closing body tag when enabled & consented */}
      {canLoadAds && socialBar.enabled && (
        <Script
          id={socialBar.id}
          data-cfasync="false"
          src={socialBar.src}
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
