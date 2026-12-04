import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms of use, educational disclaimers, and jurisdictional notices for ${siteConfig.name}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms and Conditions"
      subtitle={`Rules and disclaimers governing your use of ${siteConfig.name}.`}
      breadcrumbLabel="Terms and Conditions"
      lastUpdated="December 2026"
      reviewNotice="This Terms and Conditions document is a template for review and customization by qualified legal counsel before commercial launch, including insertion of your governing law and legal entity name."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">1. Educational Purpose Only</h2>
        <p>
          All articles, guides, and reference materials published on {siteConfig.name} are provided
          solely for general educational and informational purposes. {siteConfig.name} is not an
          insurance carrier, licensed broker, financial advisor, or legal counsel.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">2. No Professional Advice &amp; Regional Differences</h2>
        <p>
          Insurance statutes, mandatory minimums, tax treatment, and standard policy forms vary
          widely between countries and states or provinces. Always review your actual policy
          schedule and consult a licensed professional in your jurisdiction before making coverage
          decisions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">3. Intellectual Property</h2>
        <p>
          Unless otherwise noted, all original text, layout, and editorial materials on{" "}
          {siteConfig.name} are protected by applicable copyright laws. You may read, print, or
          share links for personal, non-commercial educational use.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">4. Limitation of Liability</h2>
        <p>
          While we strive to keep information accurate and up to date, {siteConfig.name} makes no
          warranties regarding completeness or suitability for any specific situation and shall not
          be liable for losses arising from reliance on general educational content.
        </p>
      </section>
    </LegalPageLayout>
  );
}
