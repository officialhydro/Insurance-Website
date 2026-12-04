import type { ArticleData } from "@/types/content";

export const homeArticles: ArticleData[] = [
  {
    slug: "what-does-home-insurance-cover",
    title: "What Does Home Insurance Cover?",
    description:
      "A clear breakdown of buildings cover, contents protection, personal liability, and alternative accommodation in residential property policies.",
    category: "home-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Property & Casualty Research",
    },
    publishedAt: "2026-09-15",
    updatedAt: "2026-11-20",
    readingTime: "6 min read",
    featured: true,
    image: "/images/cat-home.jpg",
    imageAlt: "Modern family home exterior in warm natural light",
    introduction:
      "Home insurance is designed to protect both the physical structure of a residence and the personal belongings inside it, alongside financial protection if someone is injured on the property. Understanding the distinct coverage sections prevents gaps between what a homeowner assumes is insured and what the policy schedule actually states.",
    sections: [
      {
        id: "four-core-pillars",
        heading: "The Four Core Pillars of Home Insurance",
        paragraphs: [
          "Across most international markets—whether sold as a single homeowners policy in North America or as combined buildings and contents cover in the UK, India, and Australia—residential insurance rests on four main components:",
        ],
        bullets: [
          "Buildings / Dwelling Cover: Protects walls, roof, foundations, permanently fitted kitchens, bathrooms, and outbuildings against named perils such as fire, storm, or burst pipes.",
          "Contents / Personal Property: Covers movable possessions including furniture, appliances, clothing, and electronics, often with sub-limits for jewelry or art.",
          "Alternative Accommodation / Loss of Use: Pays reasonable temporary housing and living costs if an insured event renders the home uninhabitable during repairs.",
          "Personal Liability: Covers legal defense and damages if a visitor is injured on your property or if you accidentally cause damage to a neighbor's property.",
        ],
      },
      {
        id: "replacement-vs-acv",
        heading: "Replacement Cost vs. Actual Cash Value",
        paragraphs: [
          "When insuring contents or structures, policies generally settle claims on either a replacement-cost ('new-for-old') basis or an actual-cash-value (depreciated) basis. Replacement cost pays what is needed to repair or replace with a similar new item at current prices, whereas actual cash value deducts for age and wear.",
        ],
      },
    ],
    relatedSlugs: [
      "understanding-homeowners-insurance",
      "common-home-insurance-exclusions",
      "comprehensive-vs-third-party-car-insurance",
    ],
    sources: [
      { label: "Association of British Insurers (ABI) – Home Insurance Guide" },
      { label: "NAIC – Homeowners Insurance Basics" },
    ],
  },
  {
    slug: "understanding-homeowners-insurance",
    title: "Understanding Homeowners Insurance",
    description:
      "How homeowners policies work, why rebuild value differs from market price, and how mortgage requirements and policy forms interact.",
    category: "home-insurance",
    market: "us",
    marketLabel: "US & North America",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Property & Casualty Research",
    },
    publishedAt: "2026-09-20",
    updatedAt: "2026-11-23",
    readingTime: "6 min read",
    featured: false,
    image: "/images/cat-home.jpg",
    imageAlt: "Well-maintained residential property exterior",
    introduction:
      "In the United States and Canada, homeowners insurance combines property protection and personal liability into standardized policy forms. While not mandated by state or provincial statute like auto insurance, mortgage lenders almost universally require active homeowners coverage before closing a home loan.",
    sections: [
      {
        id: "rebuild-cost-vs-market-value",
        heading: "Rebuild Cost vs. Real Estate Market Value",
        paragraphs: [
          "A common source of confusion is setting the dwelling limit equal to the home's real-estate purchase price. Market price includes the value of the land, which is not destroyed by fire or wind. Conversely, local construction labor and material costs can exceed market value in some regions.",
          "Insurers therefore calculate dwelling limits using estimated reconstruction cost—the expense of rebuilding the structure to similar specifications after a total loss.",
        ],
      },
      {
        id: "open-perils-vs-named-perils",
        heading: "Open-Peril vs. Named-Peril Coverage",
        paragraphs: [
          "Standard North American homeowners policies (such as the widely used HO-3 form) typically insure the dwelling on an 'open-perils' basis—covering all causes of loss except those specifically excluded—while insuring personal contents on a 'named-perils' basis for listed events such as fire, theft, and windstorm.",
        ],
      },
    ],
    relatedSlugs: [
      "what-does-home-insurance-cover",
      "common-home-insurance-exclusions",
    ],
    sources: [
      { label: "Insurance Information Institute – Homeowners Policy Forms" },
      { label: "Insurance Bureau of Canada – Home Insurance Explained" },
    ],
  },
  {
    slug: "common-home-insurance-exclusions",
    title: "Common Home Insurance Exclusions",
    description:
      "Learn which risks—such as overland flooding, earthquakes, gradual wear and tear, and prolonged vacancy—are commonly excluded from standard home policies.",
    category: "home-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Property & Casualty Research",
    },
    publishedAt: "2026-09-27",
    updatedAt: "2026-11-27",
    readingTime: "5 min read",
    featured: false,
    image: "/images/cat-home.jpg",
    imageAlt: "Residential house and garden",
    introduction:
      "Home insurance is designed for sudden, accidental, and unforeseen events—not routine property upkeep or catastrophic regional perils priced separately. Knowing the standard exclusions helps homeowners identify whether supplemental endorsements or separate policies are needed.",
    sections: [
      {
        id: "maintenance-and-gradual-damage",
        heading: "Wear and Tear, Maintenance, and Gradual Leaks",
        paragraphs: [
          "Insurers routinely distinguish between a sudden burst pipe and a slow, unaddressed leak behind a wall that causes rot or mold over months. Damage resulting from aging roofs, deferred maintenance, dampness, or pest infestations is almost universally excluded.",
        ],
      },
      {
        id: "catastrophic-perils",
        heading: "Flood, Earthquake, and Earth Movement",
        paragraphs: [
          "Depending on your country, natural disasters may be handled very differently:",
        ],
        bullets: [
          "Overland Flooding: Frequently excluded from standard US and Canadian policies (requiring NFIP/private flood insurance or overland water endorsements), though often included in standard UK policies via Flood Re.",
          "Earthquakes & Subsidence: Usually excluded from standard North American and Indian base policies unless added via an earthquake endorsement.",
          "Extended Vacancy: Leaving a home unoccupied for more than 30 to 60 consecutive days can void theft or water-damage cover unless the insurer is notified.",
        ],
      },
    ],
    relatedSlugs: [
      "what-does-home-insurance-cover",
      "understanding-homeowners-insurance",
    ],
    sources: [
      { label: "FloodSmart (FEMA) – Why Floods Are Excluded from Standard Homeowners Policies" },
      { label: "Financial Ombudsman Service (UK) – Storm and Wear-and-Tear Claims" },
    ],
  },
];
