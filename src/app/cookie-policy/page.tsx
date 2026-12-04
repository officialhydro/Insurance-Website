import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `How ${siteConfig.name} uses essential, analytics, and advertising cookies, and how to manage your consent.`,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      subtitle={`How cookies and local storage technologies work on ${siteConfig.name}, and how to control them.`}
      breadcrumbLabel="Cookie Policy"
      lastUpdated="December 2026"
      reviewNotice="Review and customize this Cookie Policy before launch to reflect the exact analytics and advertising vendors active in your production environment."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">1. How We Use Cookies</h2>
        <p>
          Cookies and browser local storage help us remember your privacy choices and, when
          permitted, measure readership and display advertisements. Non-essential scripts (analytics
          and advertising) are blocked by default until you explicitly opt in.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">2. Cookie Categories</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Essential:</strong> Stores your consent decision in browser storage so we
            respect your preferences across page visits.
          </li>
          <li>
            <strong>Analytics (Optional):</strong> Used only with your consent for aggregate traffic
            measurement (e.g., Google Analytics 4 with IP anonymization).
          </li>
          <li>
            <strong>Advertising (Optional):</strong> Used only with your consent by display
            advertising networks such as Google AdSense to serve and measure ads.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-[#0f2442]">3. Change Your Preferences Anytime</h2>
        <p>
          You can update or withdraw your consent at any time using the button below or the
          &ldquo;Cookie Settings&rdquo; link in the site footer.
        </p>
        <div>
          <CookieSettingsButton />
        </div>
      </section>
    </LegalPageLayout>
  );
}
