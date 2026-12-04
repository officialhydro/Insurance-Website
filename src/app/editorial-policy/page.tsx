import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `Editorial standards, fact-checking, regulatory sourcing, and corrections policy at ${siteConfig.name}.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <LegalPageLayout
      title="Editorial Policy"
      subtitle={`How ${siteConfig.name} researches, writes, updates, and labels international insurance guides.`}
      breadcrumbLabel="Editorial Policy"
      lastUpdated="December 2026"
    >
      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">1. Editorial Independence</h2>
        <p>
          Our editorial team produces educational content solely to help readers understand
          insurance concepts. Advertising partners have zero influence over topic selection,
          article structure, or policy explanations.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">2. Sourcing &amp; Accuracy Standards</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            We rely on primary regulatory and consumer-education bodies—such as the NAIC, FCA,
            IRDAI, FCAC, ASIC/Moneysmart, and standard industry glossaries.
          </li>
          <li>
            We do not invent statistics, fabricate testimonials, or publish unverified claims about
            specific insurers.
          </li>
          <li>
            Every article displays a publication date and last updated date so readers know when the
            content was last reviewed.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">3. Global Market Labeling</h2>
        <p>
          Because insurance rules vary dramatically by country, we avoid presenting United States
          regulations as universal. Articles carry clear market labels (such as Global Guide or US
          &amp; North America) and highlight regional differences where relevant.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-2xl font-bold text-[#0f2442]">4. Corrections</h2>
        <p>
          If you spot an error or outdated regulatory reference, please write to{" "}
          <a href={`mailto:${siteConfig.editorialEmail}`} className="text-[#2b6cb0] underline">
            {siteConfig.editorialEmail}
          </a>
          . Verified corrections are applied promptly.
        </p>
      </section>
    </LegalPageLayout>
  );
}
