import React from "react";
import { Breadcrumbs } from "./Breadcrumbs";

interface LegalPageLayoutProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  lastUpdated?: string;
  reviewNotice?: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  title,
  subtitle,
  breadcrumbLabel,
  lastUpdated,
  reviewNotice,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="bg-white">
      <section className="border-b border-[#e5e0d8] bg-[#faf8f5]">
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: breadcrumbLabel }]} />
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f2442] mb-3">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#4b5563] leading-relaxed">{subtitle}</p>
          {lastUpdated && (
            <p className="mt-3 text-xs font-medium text-[#6b7280]">Last updated: {lastUpdated}</p>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6">
        {reviewNotice && (
          <div className="rounded-lg border border-amber-300 bg-amber-50/70 p-4 text-xs sm:text-sm text-amber-950">
            <strong>Pre-Launch Legal Review Notice:</strong> {reviewNotice}
          </div>
        )}

        <div className="space-y-6 text-base text-[#374151] leading-[1.75]">{children}</div>
      </div>
    </div>
  );
}
