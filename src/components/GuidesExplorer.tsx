"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { allArticles } from "@/data/articles";
import { categories } from "@/data/categories";
import { siteConfig } from "@/config/site";
import { ArticleCard } from "./ArticleCard";

export function GuidesExplorer() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMarket, setSelectedMarket] = useState<string>("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allArticles.filter((article) => {
      const matchesCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      const matchesMarket = selectedMarket === "all" || article.market === selectedMarket;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.introduction.toLowerCase().includes(q);
      return matchesCategory && matchesMarket && matchesQuery;
    });
  }, [query, selectedCategory, selectedMarket]);

  return (
    <div className="space-y-8">
      {/* Search and Filter Controls */}
      <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-5 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <label htmlFor="guides-search" className="block text-xs font-semibold text-[#0f2442] mb-1.5">
              Search Guides
            </label>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6b7280]"
                aria-hidden="true"
              />
              <input
                id="guides-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by keyword (e.g., deductible, term life, flood)..."
                className="w-full rounded-md border border-[#d1cdc4] bg-white pl-9 pr-3 py-2 text-sm text-[#1e242b] focus:border-[#0f2442] focus:outline-none"
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="guides-category" className="block text-xs font-semibold text-[#0f2442] mb-1.5">
              Category
            </label>
            <select
              id="guides-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-md border border-[#d1cdc4] bg-white px-3 py-2 text-sm text-[#1e242b] focus:border-[#0f2442] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="guides-market" className="block text-xs font-semibold text-[#0f2442] mb-1.5">
              Region / Market
            </label>
            <select
              id="guides-market"
              value={selectedMarket}
              onChange={(e) => setSelectedMarket(e.target.value)}
              className="w-full rounded-md border border-[#d1cdc4] bg-white px-3 py-2 text-sm text-[#1e242b] focus:border-[#0f2442] focus:outline-none"
            >
              <option value="all">All Markets</option>
              {siteConfig.markets.map((m) => (
                <option key={m.code} value={m.code}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-[#525d6b]">
          <span>
            Showing <strong>{filtered.length}</strong> of {allArticles.length} guides
          </span>
          {(query || selectedCategory !== "all" || selectedMarket !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
                setSelectedMarket("all");
              }}
              className="font-semibold text-[#2b6cb0] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-10 text-center">
          <p className="text-base font-semibold text-[#0f2442] mb-1">No matching guides found</p>
          <p className="text-sm text-[#525d6b]">
            Try clearing your filters or searching a broader term like &ldquo;premium&rdquo; or
            &ldquo;coverage&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
