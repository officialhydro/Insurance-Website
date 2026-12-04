import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Advertising Disclosure",
  description: `How ${siteConfig.name} uses display advertising networks such as Google AdSense while maintaining strict editorial independence.`,
  alternates: { canonical: "/advertising-disclosure" },
};

export default function AdvertisingDisclosurePage() {
  return (
    <LegalPageLayout
      title="Advertising Disclosure"
      subtitle={`Transparency about how ${siteConfig.name} funds free educational content through display advertising.`}
      breadcrumbLabel="Advertising Disclosure"
      lastUpdated="December 2026"
      reviewNotice="Customize this disclosure before launch if you add additional advertising networks or affiliate partnerships."
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">1. Display Advertising Model</h2>
        <p>
          {siteConfig.name} is an independent informational publication. To keep all guides free for
          visitors worldwide, we display advertisements in clearly designated containers via
          third-party advertising networks such as Google AdSense.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">2. Clear Separation From Editorial Content</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Every advertising container is clearly labeled &ldquo;Advertisement&rdquo;.</li>
          <li>Advertisements are visually separated from article text and navigation links.</li>
          <li>
            Advertisers do not review, approve, or influence our educational guides, exclusions
            explanations, or coverage comparisons.
          </li>
          <li>
            We do not sell insurance policies, operate a brokerage, or collect lead-generation
            enquiries on behalf of insurers.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">3. Questions</h2>
        <p>
          If you have questions about advertising on this publication, please contact{" "}
          <a href={`mailto:${siteConfig.advertisingEmail}`} className="text-[#2b6cb0] underline">
            {siteConfig.advertisingEmail}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
