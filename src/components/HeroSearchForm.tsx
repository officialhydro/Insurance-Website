"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function HeroSearchForm() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/guides?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/guides");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search insurance guides"
      className="flex w-full max-w-xl items-center rounded-lg border border-[#d1cdc4] bg-white p-1.5 shadow-sm focus-within:border-[#0f2442] focus-within:ring-2 focus-within:ring-[#0f2442]/10"
    >
      <label htmlFor="hero-search-input" className="sr-only">
        Search insurance topics, terms, or guides
      </label>
      <Search className="ml-3 h-5 w-5 text-[#6b7280] shrink-0" aria-hidden="true" />
      <input
        id="hero-search-input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search guides (e.g., deductibles, term life, travel medical)..."
        className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base text-[#1e242b] placeholder:text-[#6b7280] focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-md bg-[#0f2442] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b365d] transition-colors cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}
