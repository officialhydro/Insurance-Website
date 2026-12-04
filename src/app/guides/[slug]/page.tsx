import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BookOpen, Calendar, Clock, Globe, HelpCircle, List, UserCheck } from "lucide-react";
import { allArticles, getArticleBySlug, getRelatedArticles } from "@/data/articles";
import { getCategoryMap } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { NetworkBannerAd } from "@/components/NetworkBannerAd";
import { NativeBannerAd } from "@/components/NativeBannerAd";
import { SmartlinkSponsoredBox } from "@/components/SmartlinkSponsoredBox";
import { ArticleCard } from "@/components/ArticleCard";
import { JsonLd } from "@/components/JsonLd";

export function generateStaticParams() {
  return allArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const title = article.seoTitle || article.title;
  const description = article.seoDescription || article.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/guides/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/guides/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const categoryMap = getCategoryMap();
  const category = categoryMap[article.category];
  const related = getRelatedArticles(article, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    image: `${siteConfig.url}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/guides/${article.slug}`,
    },
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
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
      <JsonLd data={articleJsonLd} />
      {faqJsonLd && <JsonLd data={faqJsonLd} />}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: category?.name ?? "Guides", href: `/categories/${article.category}` },
            { label: article.title },
          ]}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Main Article Column */}
          <article className="lg:col-span-8 min-w-0">
            {/* Category & Market Labels */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <Link
                href={`/categories/${article.category}`}
                className="rounded-full bg-[#eaf2fb] px-3 py-1 text-xs font-semibold text-[#0f2442] hover:bg-[#dce9f8]"
              >
                {category?.name}
              </Link>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#e5e0d8] bg-[#faf8f5] px-3 py-1 text-xs font-medium text-[#525d6b]">
                <Globe className="h-3.5 w-3.5 text-[#2b6cb0]" aria-hidden="true" />
                {article.marketLabel}
              </span>
            </div>

            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f2442] leading-[1.2] mb-5">
              {article.title}
            </h1>

            {/* Author & Dates Metadata */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#e5e0d8] py-3.5 text-xs sm:text-sm text-[#525d6b] mb-6">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0f2442]">
                <UserCheck className="h-4 w-4 text-[#2b6cb0]" aria-hidden="true" />
                {article.author.name}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#6b7280]" aria-hidden="true" />
                Published:{" "}
                <time dateTime={article.publishedAt}>
                  {new Date(article.publishedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span>
                Updated:{" "}
                <time dateTime={article.updatedAt}>
                  {new Date(article.updatedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#6b7280]" aria-hidden="true" />
                {article.readingTime}
              </span>
            </div>

            {/* Featured Image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#e5e0d8] bg-[#f3efe8] mb-7">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-[#1e242b] leading-relaxed font-normal mb-6">
              {article.introduction}
            </p>

            {/* Article Advertisement Below Introduction (468x60 Desktop / 320x50 Mobile) */}
            <div className="my-7">
              <NetworkBannerAd unitKey="unit468x60" className="hidden sm:flex" />
              <NetworkBannerAd unitKey="unit320x50" className="sm:hidden" />
            </div>

            {/* Table of Contents */}
            <nav
              aria-label="Table of contents"
              className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5 sm:p-6 mb-8"
            >
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0f2442] mb-3">
                <List className="h-4 w-4 text-[#2b6cb0]" aria-hidden="true" />
                <span>In This Guide</span>
              </div>
              <ol className="space-y-2 text-sm">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="font-medium text-[#1b365d] hover:text-[#2b6cb0] hover:underline"
                    >
                      {idx + 1}. {section.heading}
                    </a>
                    {section.subsections && section.subsections.length > 0 && (
                      <ul className="mt-1.5 ml-5 space-y-1 text-xs sm:text-sm text-[#525d6b]">
                        {section.subsections.map((sub) => (
                          <li key={sub.id}>
                            <a href={`#${sub.id}`} className="hover:text-[#2b6cb0] hover:underline">
                              {sub.heading}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                {article.faqs && article.faqs.length > 0 && (
                  <li>
                    <a
                      href="#article-faqs"
                      className="font-medium text-[#1b365d] hover:text-[#2b6cb0] hover:underline"
                    >
                      {article.sections.length + 1}. Frequently Asked Questions
                    </a>
                  </li>
                )}
              </ol>
            </nav>

            {/* Article Body Sections */}
            <div className="editorial-prose space-y-8">
              {article.sections.map((section, index) => (
                <React.Fragment key={section.id}>
                  <section aria-labelledby={section.id} className="space-y-4">
                    <h2
                      id={section.id}
                      className="text-2xl font-bold text-[#0f2442] pt-2 border-t border-[#f0ece4]"
                    >
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-base text-[#374151] leading-[1.75]">
                        {p}
                      </p>
                    ))}

                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 rounded-lg bg-[#faf8f5] border border-[#e5e0d8] p-5 text-sm sm:text-base text-[#374151]">
                        {section.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#2b6cb0] shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subsections &&
                      section.subsections.map((sub) => (
                        <div key={sub.id} className="space-y-3 pt-2 pl-0 sm:pl-4 sm:border-l-2 sm:border-[#e5e0d8]">
                          <h3 id={sub.id} className="text-xl font-bold text-[#0f2442]">
                            {sub.heading}
                          </h3>
                          {sub.paragraphs.map((sp, spIdx) => (
                            <p key={spIdx} className="text-base text-[#374151] leading-[1.75]">
                              {sp}
                            </p>
                          ))}
                          {sub.bullets && sub.bullets.length > 0 && (
                            <ul className="space-y-2 text-sm sm:text-base text-[#374151]">
                              {sub.bullets.map((sb, sbIdx) => (
                                <li key={sbIdx} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#0f2442] shrink-0" />
                                  <span>{sb}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                  </section>

                  {/* Mid-Article Ad Placement (300x250) after the first section */}
                  {index === 0 && (
                    <div className="my-8">
                      <NetworkBannerAd unitKey="unit300x250" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Article FAQs */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="article-faqs" className="mt-10 pt-8 border-t border-[#e5e0d8]">
                <div className="flex items-center gap-2 mb-5">
                  <HelpCircle className="h-5 w-5 text-[#2b6cb0]" aria-hidden="true" />
                  <h2 className="text-2xl font-bold text-[#0f2442]">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-4">
                  {article.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5">
                      <h3 className="text-base font-bold text-[#0f2442] mb-1.5">{faq.question}</h3>
                      <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sources & References */}
            {article.sources && article.sources.length > 0 && (
              <section className="mt-10 rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0f2442] mb-3">
                  <BookOpen className="h-4 w-4 text-[#2b6cb0]" aria-hidden="true" />
                  <span>Sources &amp; Regulatory References</span>
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#525d6b]">
                  {article.sources.map((src) => (
                    <li key={src.label}>&bull; {src.label}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Educational Disclaimer Box */}
            <div className="mt-8 rounded-lg border border-[#dce6f2] bg-[#eaf2fb]/60 p-4 text-xs sm:text-sm text-[#1b365d]">
              <strong>Editorial Note:</strong> This guide is provided for general educational
              purposes. {siteConfig.name} does not sell or underwrite insurance. Policy terms,
              definitions, and statutory requirements differ by country and insurer.
            </div>

            {/* Dedicated Native Banner Section Near End of Article */}
            <div className="mt-8">
              <NativeBannerAd />
            </div>
          </article>

          {/* Desktop Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="lg:sticky lg:top-24 space-y-6">
              {/* Sidebar Ad Placements on Desktop (160x600 Skyscraper & 160x300) */}
              <div className="hidden lg:flex flex-col items-center gap-6">
                <NetworkBannerAd unitKey="unit160x600" />
                <NetworkBannerAd unitKey="unit160x300" />
              </div>

              {/* Optional Sponsored Smartlink (renders only if enabled in adsConfig) */}
              <SmartlinkSponsoredBox />

              {/* Mobile Responsive Ad Placement (320x50) */}
              <div className="lg:hidden">
                <NetworkBannerAd unitKey="unit320x50" />
              </div>

              {/* Category Hub Link Box */}
              {category && (
                <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#2b6cb0] mb-1">
                    Topic Hub
                  </p>
                  <h2 className="text-lg font-bold text-[#0f2442] mb-2">{category.name}</h2>
                  <p className="text-sm text-[#525d6b] leading-relaxed mb-4">
                    {category.description}
                  </p>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="inline-block rounded-md bg-[#0f2442] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1b365d] transition-colors"
                  >
                    Explore {category.shortName} Hub
                  </Link>
                </div>
              )}

              {/* Editorial Standards Link */}
              <div className="rounded-xl border border-[#e5e0d8] bg-white p-6 text-sm">
                <h2 className="font-bold text-[#0f2442] mb-2">How We Research Guides</h2>
                <p className="text-[#525d6b] leading-relaxed mb-3">
                  Our editorial desk reviews public regulatory guidance and standard policy wordings
                  without accepting commission from insurance providers.
                </p>
                <Link
                  href="/editorial-policy"
                  className="text-xs font-semibold text-[#2b6cb0] hover:underline"
                >
                  Read our Editorial Policy &rarr;
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-14 border-t border-[#e5e0d8] pt-10">
            <h2 className="text-2xl font-bold text-[#0f2442] mb-6">Related Insurance Guides</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <ArticleCard key={rel.slug} article={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
