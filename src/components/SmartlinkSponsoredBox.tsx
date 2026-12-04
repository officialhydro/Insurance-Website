import React from "react";
import { ExternalLink } from "lucide-react";
import { adsConfig } from "@/config/ads";

/**
 * Smartlink Sponsored Placement
 *
 * Strictly renders only when `adsConfig.network.smartlink.enabled` is true.
 * Never auto-redirects visitors and always identifies itself as a sponsored link.
 */
export function SmartlinkSponsoredBox({ className = "" }: { className?: string }) {
  const smartlink = adsConfig.network.smartlink;

  if (!smartlink.enabled) {
    return null;
  }

  return (
    <aside
      aria-label="Sponsored Link"
      data-ad-unit={smartlink.id}
      className={`rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-4 ${className}`}
    >
      <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b7280] mb-1.5">
        {smartlink.label}
      </span>
      <a
        href={smartlink.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0f2442] hover:text-[#2b6cb0] underline underline-offset-4"
      >
        <span>{smartlink.title}</span>
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </aside>
  );
}
