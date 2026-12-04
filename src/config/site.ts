export const siteConfig = {
  name: "InsuranceGuide",
  tagline: "Independent Insurance Education & Policy Guides",
  description:
    "Explore straightforward guides, helpful insights and practical information to better understand insurance and protect what matters.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://insuranceguide.example.com",
  locale: "en_US",
  foundedYear: 2026,
  editorialEmail: "editorial@insuranceguide.example.com",
  advertisingEmail: "advertising@insuranceguide.example.com",
  privacyEmail: "privacy@insuranceguide.example.com",
  social: {
    twitterHandle: "@insuranceguide",
  },
  markets: [
    { code: "global", label: "Global", description: "Currency-neutral & international principles" },
    { code: "us", label: "United States", description: "US federal & state-regulated insurance" },
    { code: "uk", label: "United Kingdom", description: "UK FCA-regulated insurance concepts" },
    { code: "in", label: "India", description: "IRDAI-regulated insurance in India" },
    { code: "ca", label: "Canada", description: "Canadian provincial & federal coverage" },
    { code: "au", label: "Australia", description: "Australian APRA/ASIC insurance concepts" },
  ] as const,
  navigation: {
    main: [
      { label: "Home", href: "/" },
      { label: "Guides", href: "/guides" },
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
    legal: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Advertising Disclosure", href: "/advertising-disclosure" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
  disclaimer:
    "InsuranceGuide is an independent educational publication. We do not sell, broker, or underwrite insurance policies, nor do we provide personalized financial, legal, or medical advice. Insurance regulations, terms, and availability vary by country and jurisdiction.",
};

export type MarketCode = (typeof siteConfig.markets)[number]["code"];
