import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GuidesExplorer } from "@/components/GuidesExplorer";
import { NetworkBannerAd } from "@/components/NetworkBannerAd";

export const metadata: Metadata = {
  title: "Insurance Guides & Educational Library",
  description:
    "Browse all 21 independent insurance guides across health, life, car, home, travel, and business coverage.",
  alternates: {
    canonical: "/guides",
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#e5e0d8] bg-[#faf8f5]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Insurance Guides" }]} />
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f2442] mb-3">
            Insurance Guides &amp; Reference Library
          </h1>
          <p className="max-w-3xl text-base sm:text-lg text-[#4b5563] leading-relaxed">
            Explore plain-language guides covering policy structures, deductibles, exclusions, and
            international market differences across six core insurance categories.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <NetworkBannerAd unitKey="unit728x90" className="hidden md:flex" />
        <NetworkBannerAd unitKey="unit320x50" className="md:hidden" />
      </div>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 pb-16">
        <Suspense
          fallback={
            <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-8 text-sm text-[#525d6b]">
              Loading insurance guides...
            </div>
          }
        >
          <GuidesExplorer />
        </Suspense>
      </section>
    </div>
  );
}
