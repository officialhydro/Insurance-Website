"use client";

import React from "react";
import Link from "next/link";
import { Shield } from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { useCookieConsent } from "./CookieConsentContext";

export function Footer() {
  const { openPreferences } = useCookieConsent();

  return (
    <footer className="border-t border-[#e5e0d8] bg-[#0f2442] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/10">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight">{siteConfig.name}</span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              An independent international publication dedicated to explaining insurance policies,
              exclusions, and coverage principles in plain language.
            </p>
          </div>

          {/* Insurance Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Insurance Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="text-slate-200 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Publication & Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Publication
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-200 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/guides" className="text-slate-200 hover:text-white transition-colors">
                  All Insurance Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-200 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/editorial-policy"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/advertising-disclosure"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  Advertising Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-4">
              Legal &amp; Privacy
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="text-slate-200 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Cookie Settings
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="mt-10 border-t border-white/15 pt-8 space-y-3 text-xs text-slate-300">
          <p className="leading-relaxed">{siteConfig.disclaimer}</p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-1 text-slate-400">
            <p>
              &copy; {siteConfig.foundedYear} {siteConfig.name}. All rights reserved.
            </p>
            <p>Educational information only — not an insurance broker or provider.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
