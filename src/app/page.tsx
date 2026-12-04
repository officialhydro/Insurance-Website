import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, CheckCircle2, FileText, Globe2, Scale } from "lucide-react";
import { categories } from "@/data/categories";
import { getFeaturedArticles, getLatestArticles } from "@/data/articles";
import { CategoryIcon } from "@/components/CategoryIcon";
import { ArticleCard } from "@/components/ArticleCard";
import { NetworkBannerAd } from "@/components/NetworkBannerAd";
import { NativeBannerAd } from "@/components/NativeBannerAd";
import { HeroSearchForm } from "@/components/HeroSearchForm";

export default function HomePage() {
  const featuredArticles = getFeaturedArticles().slice(0, 6);
  const latestArticles = getLatestArticles(6);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#e5e0d8] bg-[#faf8f5]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#d8d2c7] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0f2442]">
                <Globe2 className="h-3.5 w-3.5 text-[#2b6cb0]" aria-hidden="true" />
                <span>Independent International Publication</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0f2442] leading-[1.15]">
                Make Smarter Insurance Decisions.
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#4b5563] leading-relaxed">
                Explore straightforward guides, helpful insights and practical information to better
                understand insurance and protect what matters.
              </p>

              <HeroSearchForm />

              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6b7280] mb-2.5">
                  Popular Insurance Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e0d8] bg-white px-3.5 py-1.5 text-xs font-medium text-[#0f2442] hover:border-[#0f2442] hover:bg-[#eaf2fb]/50 transition-colors"
                    >
                      <CategoryIcon name={cat.iconName} className="h-3.5 w-3.5 text-[#2b6cb0]" />
                      <span>{cat.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-[#e5e0d8] shadow-md">
                <Image
                  src="/images/hero-editorial.jpg"
                  alt="Reader reviewing insurance and financial planning documents in a sunlit study"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Homepage Banner Advertisement Below Hero (728x90 Desktop / 320x50 Mobile) */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <NetworkBannerAd unitKey="unit728x90" className="hidden md:flex" />
        <NetworkBannerAd unitKey="unit320x50" className="md:hidden" />
      </div>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2b6cb0] mb-1">
              Coverage Areas
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2442]">
              Explore Insurance by Category
            </h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2442] hover:text-[#2b6cb0]"
          >
            <span>Browse all 21 guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categories/${cat.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e0d8] bg-white transition-all hover:border-[#0f2442]/40 hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f3efe8]">
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf2fb] text-[#0f2442]">
                    <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                  </span>
                  <h3 className="text-lg font-bold text-[#0f2442] group-hover:text-[#2b6cb0] transition-colors">
                    {cat.name}
                  </h3>
                </div>
                <p className="text-sm text-[#525d6b] leading-relaxed flex-1">{cat.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0f2442] group-hover:text-[#2b6cb0]">
                  Explore {cat.shortName} Guides
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Articles */}
      <section className="border-y border-[#e5e0d8] bg-[#faf8f5] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#2b6cb0] mb-1">
                Editorial Picks
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2442]">
                Featured Insurance Guides
              </h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2442] hover:text-[#2b6cb0]"
            >
              <span>View full archive</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Mid-Content Advertising: 468x60 Banner & Native Banner Section */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        <NetworkBannerAd unitKey="unit468x60" className="hidden sm:flex" />
        <NativeBannerAd />
      </div>

      {/* Why Understanding Insurance Matters */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#e5e0d8] bg-[#faf8f5] p-8 sm:p-10 lg:p-12">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2b6cb0] mb-2">
              Financial Literacy
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2442] mb-3">
              Why Understanding Insurance Matters
            </h2>
            <p className="text-base text-[#4b5563] leading-relaxed">
              Insurance contracts are often lengthy and technical, yet the details inside a policy
              wording determine how financial protection works when you actually need to make a
              claim.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-[#e5e0d8] bg-white p-5">
              <FileText className="h-6 w-6 text-[#0f2442] mb-3" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#0f2442] mb-1.5">Policy Terms &amp; Limits</h3>
              <p className="text-sm text-[#525d6b] leading-relaxed">
                Knowing how annual limits, sub-limits, and sum-insured rules work prevents
                unexpected shortfalls during major claims.
              </p>
            </div>

            <div className="rounded-xl border border-[#e5e0d8] bg-white p-5">
              <Scale className="h-6 w-6 text-[#0f2442] mb-3" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#0f2442] mb-1.5">Exclusions &amp; Waiting Periods</h3>
              <p className="text-sm text-[#525d6b] leading-relaxed">
                Every policy defines risks it does not cover. Reading exclusions early avoids
                surprises around pre-existing conditions or excluded perils.
              </p>
            </div>

            <div className="rounded-xl border border-[#e5e0d8] bg-white p-5">
              <CheckCircle2 className="h-6 w-6 text-[#0f2442] mb-3" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#0f2442] mb-1.5">Premiums vs. Deductibles</h3>
              <p className="text-sm text-[#525d6b] leading-relaxed">
                Lower monthly premiums often mean higher deductibles or narrower coverage.
                Understanding cost-sharing helps balance ongoing budgets and emergency risk.
              </p>
            </div>

            <div className="rounded-xl border border-[#e5e0d8] bg-white p-5">
              <BookOpen className="h-6 w-6 text-[#0f2442] mb-3" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#0f2442] mb-1.5">Regional Context</h3>
              <p className="text-sm text-[#525d6b] leading-relaxed">
                Insurance regulations and terminology differ between the US, UK, India, Canada, and
                Australia. We label market-specific rules clearly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Guides Magazine-Style Layout */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2b6cb0] mb-1">
              Recently Updated
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2442]">Latest Guides</h2>
          </div>
          <Link
            href="/guides"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2442] hover:text-[#2b6cb0]"
          >
            <span>Explore all guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {latestArticles[0] && (
            <article className="lg:col-span-6 group flex flex-col overflow-hidden rounded-xl border border-[#e5e0d8] bg-white hover:shadow-md transition-all">
              <Link
                href={`/guides/${latestArticles[0].slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#f3efe8]"
              >
                <Image
                  src={latestArticles[0].image}
                  alt={latestArticles[0].imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="rounded-full bg-[#eaf2fb] px-2.5 py-0.5 text-xs font-semibold text-[#0f2442]">
                    {latestArticles[0].marketLabel}
                  </span>
                  <span className="text-xs text-[#6b7280]">{latestArticles[0].readingTime}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0f2442] group-hover:text-[#2b6cb0] mb-2">
                  <Link href={`/guides/${latestArticles[0].slug}`}>{latestArticles[0].title}</Link>
                </h3>
                <p className="text-sm sm:text-base text-[#525d6b] leading-relaxed mb-4 flex-1">
                  {latestArticles[0].introduction}
                </p>
                <Link
                  href={`/guides/${latestArticles[0].slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2442] hover:text-[#2b6cb0]"
                >
                  <span>Read full guide</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          )}

          <div className="lg:col-span-6 flex flex-col divide-y divide-[#e5e0d8] rounded-xl border border-[#e5e0d8] bg-white">
            {latestArticles.slice(1, 6).map((article) => (
              <article key={article.slug} className="p-5 hover:bg-[#faf8f5]/70 transition-colors">
                <div className="flex items-center gap-2 text-xs text-[#6b7280] mb-1.5">
                  <span className="font-semibold text-[#2b6cb0]">{article.marketLabel}</span>
                  <span>&middot;</span>
                  <span>{article.readingTime}</span>
                  <span>&middot;</span>
                  <time dateTime={article.updatedAt}>
                    Updated{" "}
                    {new Date(article.updatedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#0f2442] hover:text-[#2b6cb0] mb-1">
                  <Link href={`/guides/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="text-sm text-[#525d6b] line-clamp-2">{article.description}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Homepage 300x250 Medium Rectangle & Mobile 320x50 Placement */}
        <div className="mt-10">
          <NetworkBannerAd unitKey="unit300x250" className="hidden md:flex" />
          <NetworkBannerAd unitKey="unit320x50" className="md:hidden" />
        </div>
      </section>
    </div>
  );
}
