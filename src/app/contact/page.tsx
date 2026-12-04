import React from "react";
import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Editorial, advertising, and privacy contact information for ${siteConfig.name}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalPageLayout
      title="Contact Us"
      subtitle={`Reach the ${siteConfig.name} editorial, advertising, or privacy teams.`}
      breadcrumbLabel="Contact Us"
    >
      <div className="rounded-xl border border-[#dce6f2] bg-[#eaf2fb]/60 p-5 text-sm text-[#1b365d]">
        <strong>Please Note:</strong> {siteConfig.name} does not sell insurance, issue quotes, or
        process insurance claims. For policy-specific questions or claims, please contact your
        licensed insurer or local insurance regulator directly.
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 pt-2">
        <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
          <Mail className="h-5 w-5 text-[#0f2442]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0f2442]">Editorial &amp; Corrections</h2>
          <p className="text-xs text-[#525d6b]">
            For factual corrections, topic suggestions, or regulatory reference updates:
          </p>
          <a
            href={`mailto:${siteConfig.editorialEmail}`}
            className="block text-sm font-semibold text-[#2b6cb0] break-all hover:underline"
          >
            {siteConfig.editorialEmail}
          </a>
        </div>

        <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
          <Mail className="h-5 w-5 text-[#0f2442]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0f2442]">Advertising Inquiries</h2>
          <p className="text-xs text-[#525d6b]">
            For display advertising partnerships and ad-placement questions:
          </p>
          <a
            href={`mailto:${siteConfig.advertisingEmail}`}
            className="block text-sm font-semibold text-[#2b6cb0] break-all hover:underline"
          >
            {siteConfig.advertisingEmail}
          </a>
        </div>

        <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
          <Mail className="h-5 w-5 text-[#0f2442]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0f2442]">Privacy &amp; Data Requests</h2>
          <p className="text-xs text-[#525d6b]">
            For GDPR, US state privacy requests, or cookie inquiries:
          </p>
          <a
            href={`mailto:${siteConfig.privacyEmail}`}
            className="block text-sm font-semibold text-[#2b6cb0] break-all hover:underline"
          >
            {siteConfig.privacyEmail}
          </a>
        </div>
      </div>

      <section className="space-y-3 pt-4">
        <h2 className="text-xl font-bold text-[#0f2442]">Corrections Policy</h2>
        <p className="text-sm text-[#4b5563]">
          We strive for accuracy across all guides. If you notice an outdated regulatory reference
          or unclear explanation, please email our editorial desk with the article URL and supporting
          documentation so we can review and update the page.
        </p>
      </section>
    </LegalPageLayout>
  );
}
