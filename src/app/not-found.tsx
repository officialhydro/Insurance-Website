import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2b6cb0]">404</p>
        <h1 className="text-3xl font-bold text-[#0f2442]">Page Not Found</h1>
        <p className="text-base text-[#525d6b]">
          The insurance guide or page you requested could not be found. Browse our main categories
          or return to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2442] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b365d]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/guides"
            className="inline-flex items-center rounded-md border border-[#d1cdc4] px-5 py-2.5 text-sm font-semibold text-[#0f2442] hover:bg-[#faf8f5]"
          >
            Browse All Guides
          </Link>
        </div>
      </div>
    </div>
  );
}
