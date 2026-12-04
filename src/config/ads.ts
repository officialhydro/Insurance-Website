export interface AdSlotConfig {
  id: string;
  slotId: string;
  label: string;
  format: "horizontal" | "rectangle" | "vertical" | "auto";
  minHeightPx: number;
  maxWidthPx?: number;
  description: string;
}

export interface NetworkBannerUnitConfig {
  id: string;
  key: string;
  src: string;
  width: number;
  height: number;
  enabled: boolean;
  label: string;
  description: string;
}

/**
 * Centralized Advertising Configuration
 *
 * Includes:
 * 1. Google AdSense placeholder configuration (disabled until real publisher ID is set).
 * 2. All 10 registered advertising network units with independent enable/disable switches.
 */
export const adsConfig = {
  // Google AdSense (placeholder until verified)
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
      description: "Homepage Leaderboard Banner (728x90 / Mobile 320x50)",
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
      description: "Article Desktop Sidebar Unit (160x600 / 160x300)",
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
      minHeightPx: 60,
      maxWidthPx: 360,
      description: "Mobile Responsive In-Flow Unit (320x50)",
    },
  } satisfies Record<string, AdSlotConfig>,

  // Registered Ad Network Units (1–10)
  network: {
    // 1. Popunder Ad (disabled by default until verified)
    popunder: {
      id: "network-popunder",
      enabled: false,
      src: "https://ahuramazda.org/1/5559683aa77e972423068661fd4bfca7",
    },
    // 2. Native Banner
    nativeBanner: {
      id: "network-native-banner",
      enabled: true,
      src: "https://brijmohan.org/21/0af93d4c7834cb2f4fa6f07db992df30",
      containerId: "container-0af93d4c7834cb2f4fa6f07db992df30",
      label: "Sponsored Content",
    },
    // 3. Social Bar (disabled by default until verified)
    socialBar: {
      id: "network-social-bar",
      enabled: false,
      src: "https://brijmohan.org/14/9745df5a19d6ec9ce5a4a9937dc09cfc",
    },
    // 4. Smartlink (disabled by default; never auto-redirects)
    smartlink: {
      id: "network-smartlink",
      enabled: false,
      url: "https://asiaso.org/4/d830f5eea1bf0a614fddb050fc77ca17",
      label: "Sponsored Resource",
      title: "Explore Partner Insurance Resources",
    },
    // 5. Ad Unit: 160x300 (Desktop Sidebar)
    unit160x300: {
      id: "network-160x300",
      key: "886731d1ecb5f3c9f17f980c3729303e",
      src: "https://brijmohan.org/22/886731d1ecb5f3c9f17f980c3729303e",
      width: 160,
      height: 300,
      enabled: true,
      label: "Advertisement",
      description: "Desktop Sidebar Unit (160×300)",
    },
    // 6. Ad Unit: 320x50 (Mobile Banner)
    unit320x50: {
      id: "network-320x50",
      key: "3c736d6bd1941997877d7e674723dde6",
      src: "https://brijmohan.org/22/3c736d6bd1941997877d7e674723dde6",
      width: 320,
      height: 50,
      enabled: true,
      label: "Advertisement",
      description: "Mobile Banner Unit (320×50)",
    },
    // 7. Ad Unit: 728x90 (Desktop Leaderboard)
    unit728x90: {
      id: "network-728x90",
      key: "a5540b57df3b22c33c6de8f74a3ef7de",
      src: "https://brijmohan.org/22/a5540b57df3b22c33c6de8f74a3ef7de",
      width: 728,
      height: 90,
      enabled: true,
      label: "Advertisement",
      description: "Desktop Leaderboard Banner (728×90)",
    },
    // 8. Ad Unit: 160x600 (Desktop Skyscraper)
    unit160x600: {
      id: "network-160x600",
      key: "6707e4d787c8fd34452db5e7da02f540",
      src: "https://brijmohan.org/22/6707e4d787c8fd34452db5e7da02f540",
      width: 160,
      height: 600,
      enabled: true,
      label: "Advertisement",
      description: "Desktop Sidebar Skyscraper (160×600)",
    },
    // 9. Ad Unit: 300x250 (Medium Rectangle)
    unit300x250: {
      id: "network-300x250",
      key: "23fb700f307f2ae818b4be8abc0088dd",
      src: "https://brijmohan.org/22/23fb700f307f2ae818b4be8abc0088dd",
      width: 300,
      height: 250,
      enabled: true,
      label: "Advertisement",
      description: "Medium Rectangle Unit (300×250)",
    },
    // 10. Ad Unit: 468x60 (Standard Banner)
    unit468x60: {
      id: "network-468x60",
      key: "dbac933ef912dd25772e4e5dc357a27d",
      src: "https://brijmohan.org/22/dbac933ef912dd25772e4e5dc357a27d",
      width: 468,
      height: 60,
      enabled: true,
      label: "Advertisement",
      description: "Standard Banner Unit (468×60)",
    },
  },
};

export type NetworkBannerKey =
  | "unit160x300"
  | "unit320x50"
  | "unit728x90"
  | "unit160x600"
  | "unit300x250"
  | "unit468x60";

export function isAdSenseConfigured(): boolean {
  return (
    adsConfig.enabled &&
    Boolean(adsConfig.publisherId) &&
    !adsConfig.publisherId.includes("0000000000000000")
  );
}
