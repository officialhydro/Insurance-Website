export interface AdSlotConfig {
  id: string;
  slotId: string;
  label: string;
  format: "horizontal" | "rectangle" | "vertical" | "auto";
  minHeightPx: number;
  maxWidthPx?: number;
  description: string;
}

/**
 * Centralized Advertising Configuration
 *
 * Replace the placeholder values below with your verified Google AdSense
 * publisher ID and ad unit slot IDs before deploying to production.
 *
 * IMPORTANT:
 * - AdSense scripts will NOT load while `publisherId` starts with "ca-pub-0000"
 *   or when `enabled` is false.
 * - Scripts also wait for explicit user advertising consent via CookieConsent.
 */
export const adsConfig = {
  enabled: false,
  publisherId: process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || "ca-pub-0000000000000000",
  showPlaceholdersInDev: true,
  slots: {
    homeHeroBanner: {
      id: "home-hero-banner",
      slotId: "1000000001",
      label: "Advertisement",
      format: "horizontal",
      minHeightPx: 90,
      maxWidthPx: 970,
      description: "Homepage Leaderboard Banner (728x90 / 970x90 / Mobile 320x100)",
    },
    homeMidContent: {
      id: "home-mid-content",
      slotId: "1000000002",
      label: "Advertisement",
      format: "horizontal",
      minHeightPx: 100,
      maxWidthPx: 970,
      description: "Homepage Mid-Section Responsive Banner",
    },
    categoryBanner: {
      id: "category-banner",
      slotId: "1000000003",
      label: "Advertisement",
      format: "horizontal",
      minHeightPx: 90,
      maxWidthPx: 970,
      description: "Category Page Editorial Banner",
    },
    articleTop: {
      id: "article-top",
      slotId: "1000000004",
      label: "Advertisement",
      format: "horizontal",
      minHeightPx: 90,
      maxWidthPx: 728,
      description: "Article Below-Introduction Banner",
    },
    articleInContent: {
      id: "article-in-content",
      slotId: "1000000005",
      label: "Advertisement",
      format: "rectangle",
      minHeightPx: 250,
      maxWidthPx: 728,
      description: "Article Mid-Content Responsive Unit",
    },
    articleSidebar: {
      id: "article-sidebar",
      slotId: "1000000006",
      label: "Advertisement",
      format: "vertical",
      minHeightPx: 280,
      maxWidthPx: 336,
      description: "Article Desktop Sidebar Unit (300x250 / 300x600)",
    },
    articleBottom: {
      id: "article-bottom",
      slotId: "1000000007",
      label: "Advertisement",
      format: "horizontal",
      minHeightPx: 100,
      maxWidthPx: 728,
      description: "Article End-of-Content Banner",
    },
    mobileStickyOrInline: {
      id: "mobile-responsive",
      slotId: "1000000008",
      label: "Advertisement",
      format: "auto",
      minHeightPx: 100,
      maxWidthPx: 360,
      description: "Mobile Responsive In-Flow Unit (320x100 / 300x250)",
    },
  } satisfies Record<string, AdSlotConfig>,
};

export function isAdSenseConfigured(): boolean {
  return (
    adsConfig.enabled &&
    Boolean(adsConfig.publisherId) &&
    !adsConfig.publisherId.includes("0000000000000000")
  );
}
