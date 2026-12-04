import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy template for ${siteConfig.name} covering analytics, advertising cookies, GDPR, and US state privacy rights.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      subtitle={`How ${siteConfig.name} handles visitor data, privacy preferences, analytics, and advertising technologies.`}
      breadcrumbLabel="Privacy Policy"
      lastUpdated="December 2026"
      reviewNotice="This Privacy Policy is a structured template prepared for publication setup. Have qualified legal counsel review and customize entity details, jurisdiction-specific disclosures, and contact addresses prior to public launch."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">1. Overview</h2>
        <p>
          {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) operates an
          informational website about insurance topics. We do not sell insurance, request financial
          underwriting details, or operate user accounts.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">2. Information We Collect</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Essential Consent State:</strong> We store your cookie consent choices locally
            in your browser so we remember whether you accepted or declined non-essential scripts.
          </li>
          <li>
            <strong>Analytics Data (Consent-Gated):</strong> If you opt in to Analytics cookies,
            tools such as Google Analytics 4 may collect anonymized or pseudonymous usage data such
            as pages visited, device type, approximate region, and referral source.
          </li>
          <li>
            <strong>Advertising Data (Consent-Gated):</strong> If you opt in to Advertising cookies,
            display advertising networks such as Google AdSense may use cookies or device
            identifiers to serve and measure advertisements.
          </li>
          <li>
            <strong>Direct Correspondence:</strong> If you email us at {siteConfig.editorialEmail}{" "}
            or {siteConfig.privacyEmail}, we retain your message only as needed to respond.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">3. Your Privacy Rights (GDPR &amp; US State Laws)</h2>
        <p>
          Depending on where you live—including the European Economic Area, the United Kingdom,
          California, and other US states with privacy legislation—you may have the right to
          access, correct, or delete personal data, or to opt out of targeted advertising. You can
          update your cookie consent at any time via the{" "}
          <Link href="/cookie-policy" className="text-[#2b6cb0] underline">
            Cookie Policy
          </Link>{" "}
          page or the &ldquo;Cookie Settings&rdquo; button in the footer, or contact{" "}
          <a href={`mailto:${siteConfig.privacyEmail}`} className="text-[#2b6cb0] underline">
            {siteConfig.privacyEmail}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">4. Third-Party Links</h2>
        <p>
          Our articles cite official regulatory bodies and public resources. We are not responsible
          for the privacy practices of external websites.
        </p>
      </section>
    </LegalPageLayout>
  );
}
