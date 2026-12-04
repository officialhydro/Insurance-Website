import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, our independent insurance education mission, editorial standards, and international coverage.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <LegalPageLayout
      title={`About ${siteConfig.name}`}
      subtitle="An independent international publication dedicated to helping readers understand insurance policies, terminology, and coverage principles."
      breadcrumbLabel="About Us"
      lastUpdated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">Our Purpose</h2>
        <p>
          Insurance contracts play a critical role in household and business resilience, yet policy
          wordings are frequently filled with technical jargon, exclusions, and regional variations.{" "}
          {siteConfig.name} exists to explain how insurance works in clear, accessible language so
          readers can ask better questions and read policy documents with greater confidence.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">What We Are Not</h2>
        <p>
          {siteConfig.name} is strictly an educational publisher. We are{" "}
          <strong>not an insurance company, insurance broker, agent, or lead-generation service</strong>
          . We do not underwrite policies, issue insurance quotes, collect personal underwriting data,
          or sell financial products. Nothing published on this website constitutes personalized
          financial, legal, tax, or medical advice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">International Perspective</h2>
        <p>
          Our readership spans India, the United States, the United Kingdom, Canada, Australia, and
          other English-speaking markets. Because insurance laws, healthcare systems, and statutory
          minimums differ significantly across borders, we write currency-neutral explanations
          wherever possible and explicitly label country-specific rules.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">How Our Publication Is Funded</h2>
        <p>
          All guides on {siteConfig.name} are free to read. We sustain our editorial operations
          through clearly labeled display advertising networks such as Google AdSense. Read more in
          our{" "}
          <Link href="/advertising-disclosure" className="text-[#2b6cb0] underline">
            Advertising Disclosure
          </Link>{" "}
          and{" "}
          <Link href="/editorial-policy" className="text-[#2b6cb0] underline">
            Editorial Policy
          </Link>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
