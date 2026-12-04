"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Menu, Search, Shield, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { CategoryIcon } from "./CategoryIcon";

export function Header() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/guides?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e0d8] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0f2442] hover:opacity-90 transition-opacity shrink-0"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0f2442] text-white">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight">{siteConfig.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            <Link
              href="/"
              className="text-sm font-medium text-[#1e242b] hover:text-[#2b6cb0] transition-colors"
            >
              Home
            </Link>

            {/* Insurance Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-1 text-sm font-medium text-[#1e242b] hover:text-[#2b6cb0] transition-colors py-2 cursor-pointer"
              >
                <span>Insurance</span>
                <ChevronDown className="h-4 w-4 text-[#525d6b]" aria-hidden="true" />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full w-72 rounded-xl border border-[#e5e0d8] bg-white p-2 shadow-lg">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/categories/${cat.slug}`}
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-[#faf8f5] transition-colors"
                    >
                      <span className="mt-0.5 text-[#0f2442]">
                        <CategoryIcon name={cat.iconName} className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[#0f2442]">
                          {cat.name}
                        </span>
                        <span className="block text-xs text-[#525d6b] line-clamp-1">
                          {cat.tagline}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/guides"
              className="text-sm font-medium text-[#1e242b] hover:text-[#2b6cb0] transition-colors"
            >
              Guides
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-[#1e242b] hover:text-[#2b6cb0] transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/editorial-policy"
              className="text-sm font-medium text-[#1e242b] hover:text-[#2b6cb0] transition-colors"
            >
              Editorial Policy
            </Link>
          </nav>

          {/* Desktop Search & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="hidden sm:flex items-center gap-1.5">
                <label htmlFor="header-search" className="sr-only">
                  Search insurance guides
                </label>
                <input
                  id="header-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search guides..."
                  autoFocus
                  className="w-52 rounded-md border border-[#d1cdc4] bg-[#faf8f5] px-3 py-1.5 text-sm text-[#1e242b] placeholder:text-[#6b7280] focus:border-[#0f2442] focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-md bg-[#0f2442] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1b365d] cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-md p-1.5 text-[#525d6b] hover:bg-[#faf8f5] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Open search"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#e5e0d8] bg-[#faf8f5] px-3 py-1.5 text-sm text-[#525d6b] hover:border-[#0f2442] hover:text-[#0f2442] transition-colors cursor-pointer"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Search</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden rounded-md p-2 text-[#0f2442] hover:bg-[#faf8f5] cursor-pointer"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#e5e0d8] bg-white px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <label htmlFor="mobile-search" className="sr-only">
              Search insurance guides
            </label>
            <input
              id="mobile-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search insurance guides..."
              className="flex-1 rounded-md border border-[#d1cdc4] bg-[#faf8f5] px-3 py-2 text-sm text-[#1e242b]"
            />
            <button
              type="submit"
              className="rounded-md bg-[#0f2442] px-3.5 py-2 text-sm font-semibold text-white"
            >
              Go
            </button>
          </form>

          <nav aria-label="Mobile navigation" className="space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-semibold text-[#0f2442] hover:bg-[#faf8f5]"
            >
              Home
            </Link>
            <Link
              href="/guides"
              onClick={() => setMobileOpen(false)}
              className="block rounded-md px-3 py-2 text-sm font-semibold text-[#0f2442] hover:bg-[#faf8f5]"
            >
              All Insurance Guides
            </Link>

            <div className="pt-2 pb-1 px-3 text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
              Categories
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[#1e242b] hover:bg-[#faf8f5]"
                >
                  <CategoryIcon name={cat.iconName} className="h-4 w-4 text-[#0f2442]" />
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>

            <div className="border-t border-[#e5e0d8] pt-2 mt-2 space-y-1">
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-[#1e242b] hover:bg-[#faf8f5]"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2 text-sm text-[#1e242b] hover:bg-[#faf8f5]"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
