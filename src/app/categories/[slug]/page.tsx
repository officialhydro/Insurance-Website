import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AlertCircle, CheckCircle2, HelpCircle, Layers, TrendingUp } from "lucide-react";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getArticlesByCategory } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ArticleCard } from "@/components/ArticleCard";
import { NetworkBannerAd } from "@/components/NetworkBannerAd";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: {
      canonical: `/categories/${category.slug}`,
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: `/categories/${category.slug}`,
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const categoryArticles = getArticlesByCategory(category.slug);

  const faqJsonLd =
    category.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: category.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="bg-white">
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      {/* Category Hero */}
      <section className="border-b border-[#e5e0d8] bg-[#faf8f5]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Categories", href: "/guides" },
              { label: category.name },
            ]}
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#eaf2fb] px-3.5 py-1 text-xs font-semibold text-[#0f2442]">
                <CategoryIcon name={category.iconName} className="h-4 w-4 text-[#2b6cb0]" />
                <span>Category Guide</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f2442]">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-[#4b5563] leading-relaxed">
                {category.tagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#e5e0d8] shadow-sm">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Page Advertisement (728x90 Desktop / 320x50 Mobile) */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <NetworkBannerAd unitKey="unit728x90" className="hidden md:flex" />
        <NetworkBannerAd unitKey="unit320x50" className="md:hidden" />
      </div>

      {/* Category Introduction */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h2 className="text-2xl font-bold text-[#0f2442] mb-3">
            Understanding {category.name}
          </h2>
          <p className="text-base text-[#374151] leading-relaxed">{category.intro}</p>
        </div>
      </section>

      {/* Important Insurance Concepts */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 mb-6">
          <Layers className="h-5 w-5 text-[#2b6cb0]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[#0f2442]">Important Insurance Concepts</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {category.keyConcepts.map((concept) => (
            <div
              key={concept.title}
              className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-6"
            >
              <h3 className="text-lg font-bold text-[#0f2442] mb-2">{concept.title}</h3>
              <p className="text-sm text-[#4b5563] leading-relaxed">{concept.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Common Types of Coverage */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2.5 mb-6">
          <CheckCircle2 className="h-5 w-5 text-[#2b6cb0]" aria-hidden="true" />
          <h2 className="text-2xl font-bold text-[#0f2442]">Common Types of Coverage</h2>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {category.coverageTypes.map((cov) => (
            <div key={cov.title} className="rounded-xl border border-[#e5e0d8] bg-white p-6">
              <h3 className="text-lg font-bold text-[#0f2442] mb-2">{cov.title}</h3>
              <p className="text-sm text-[#525d6b] leading-relaxed">{cov.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Factors Affecting Premiums & Important Policy Exclusions */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-4">
              <TrendingUp className="h-5 w-5 text-[#0f2442]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0f2442]">Factors Affecting Premiums</h2>
            </div>
            <ul className="space-y-3 text-sm text-[#374151]">
              {category.premiumFactors.map((factor) => (
                <li key={factor} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#2b6cb0] shrink-0" />
                  <span>{factor}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-4">
              <AlertCircle className="h-5 w-5 text-[#0f2442]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#0f2442]">Important Policy Exclusions</h2>
            </div>
            <ul className="space-y-3 text-sm text-[#374151]">
              {category.commonExclusions.map((excl) => (
                <li key={excl} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0f2442] shrink-0" />
                  <span>{excl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      {category.faqs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 mb-6">
            <HelpCircle className="h-5 w-5 text-[#2b6cb0]" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-[#0f2442]">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4 max-w-4xl">
            {category.faqs.map((faq) => (
              <div key={faq.question} className="rounded-xl border border-[#e5e0d8] bg-white p-6">
                <h3 className="text-base sm:text-lg font-bold text-[#0f2442] mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      <section className="border-t border-[#e5e0d8] bg-[#faf8f5] py-12 mt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0f2442] mb-6">
            {category.name} Guides &amp; Articles
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
