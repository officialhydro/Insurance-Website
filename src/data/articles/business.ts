import type { ArticleData } from "@/types/content";

export const businessArticles: ArticleData[] = [
  {
    slug: "types-of-business-insurance",
    title: "Types of Business Insurance",
    description:
      "An overview of core commercial insurance policies—from general liability and professional indemnity to commercial property, workers' compensation, and cyber cover.",
    category: "business-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Commercial Risk & Liability Research",
    },
    publishedAt: "2026-09-18",
    updatedAt: "2026-11-22",
    readingTime: "7 min read",
    featured: true,
    image: "/images/cat-business.jpg",
    imageAlt: "Business founders reviewing commercial plans at an office table",
    introduction:
      "Commercial insurance encompasses a suite of policies designed to protect businesses, sole traders, and nonprofits from operational, legal, and property risks. Unlike personal insurance, commercial coverage is shaped by industry classification, contractual client requirements, and statutory employer obligations.",
    sections: [
      {
        id: "foundational-commercial-policies",
        heading: "Foundational Commercial Insurance Policies",
        paragraphs: [
          "Most organizations encounter a core set of commercial coverages as they establish premises, sign client contracts, or hire staff:",
        ],
        bullets: [
          "Commercial General Liability (Public Liability): Protects against third-party claims of bodily injury or property damage caused by business operations or premises.",
          "Professional Indemnity / Errors & Omissions (E&O): Covers legal defense and damages if a client alleges financial loss due to professional negligence, errors, or missed deliverables.",
          "Commercial Property Insurance: Covers owned or leased buildings, inventory, tools, and office equipment against fire, theft, and storm damage.",
          "Business Interruption: Replaces lost net income and ongoing fixed expenses when physical property damage temporarily halts operations.",
          "Workers' Compensation / Employers' Liability: Mandatory in most jurisdictions once a business employs staff, covering workplace injury medical care and wage replacement.",
          "Cyber Liability Insurance: Helps cover data breach response, forensic investigation, customer notification, and regulatory defense.",
        ],
      },
      {
        id: "bundled-packages",
        heading: "Bundled Commercial Packages",
        paragraphs: [
          "In markets like the United States, small and mid-sized enterprises with physical premises often combine general liability, commercial property, and business interruption into a Business Owner's Policy (BOP). Similar combined 'business pack' policies exist in the UK, Canada, and Australia.",
        ],
      },
    ],
    relatedSlugs: [
      "understanding-general-liability-insurance",
      "why-small-businesses-consider-insurance-coverage",
    ],
    sources: [
      { label: "U.S. Small Business Administration (SBA) – Get Business Insurance" },
      { label: "British Insurance Brokers' Association (BIBA) – Commercial Insurance Guide" },
    ],
  },
  {
    slug: "understanding-general-liability-insurance",
    title: "Understanding General Liability Insurance",
    description:
      "Learn what commercial general liability (public liability) covers, how occurrence vs. claims-made policies differ, and what it excludes.",
    category: "business-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Commercial Risk & Liability Research",
    },
    publishedAt: "2026-09-24",
    updatedAt: "2026-11-25",
    readingTime: "6 min read",
    featured: false,
    image: "/images/cat-business.jpg",
    imageAlt: "Founders discussing commercial liability in a modern office",
    introduction:
      "Commercial General Liability (CGL)—commonly called Public Liability insurance in the UK, India, and Australia—is often the first policy a business is asked to provide when signing a commercial lease or vendor agreement. It addresses third-party claims for physical injury or property damage arising from everyday business operations.",
    sections: [
      {
        id: "what-cgl-covers",
        heading: "What General Liability Typically Covers",
        paragraphs: [
          "A standard general liability policy generally includes three main areas of protection:",
        ],
        bullets: [
          "Premises and Operations Liability: Covers injuries to visitors, clients, or delivery personnel on your business premises (such as a slip-and-fall) or at a client's job site.",
          "Products and Completed Operations: Addresses injury or property damage caused by a product you manufactured or sold, or work you completed.",
          "Legal Defense Costs: Pays attorney fees, court costs, and settlements up to the policy limit, even if a covered lawsuit proves groundless.",
        ],
      },
      {
        id: "what-cgl-does-not-cover",
        heading: "Key Exclusions to Know",
        paragraphs: [
          "General liability is not an all-purpose business policy. It specifically excludes employee workplace injuries (covered by workers' compensation), professional advice errors (covered by professional indemnity), commercial auto accidents, and intentional misconduct.",
        ],
      },
    ],
    relatedSlugs: [
      "types-of-business-insurance",
      "why-small-businesses-consider-insurance-coverage",
    ],
    sources: [
      { label: "Insurance Information Institute – Commercial General Liability" },
      { label: "Australian Securities and Investments Commission (ASIC) – Business Insurance" },
    ],
  },
  {
    slug: "why-small-businesses-consider-insurance-coverage",
    title: "Why Small Businesses Consider Insurance Coverage",
    description:
      "Understand the financial, legal, and contractual reasons small businesses and sole proprietors evaluate commercial insurance.",
    category: "business-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Commercial Risk & Liability Research",
    },
    publishedAt: "2026-09-29",
    updatedAt: "2026-11-29",
    readingTime: "5 min read",
    featured: false,
    image: "/images/cat-business.jpg",
    imageAlt: "Small business team reviewing operational risk documents",
    introduction:
      "Large corporations can often absorb minor operational losses from cash reserves, whereas a single lawsuit, fire, or prolonged closure can exhaust a small business's working capital. Small businesses evaluate commercial insurance not only to manage financial volatility, but also to meet legal mandates and client contract requirements.",
    sections: [
      {
        id: "reasons-small-businesses-insure",
        heading: "Four Practical Drivers of Small Business Coverage",
        paragraphs: [
          "Across retail, consulting, trades, and technology, small businesses commonly consider insurance for four reasons:",
        ],
        bullets: [
          "Balance-Sheet Protection: Transferring low-frequency, high-severity risks—such as a major liability lawsuit or premises fire—to an insurer.",
          "Contractual Requirements: Commercial landlords, enterprise clients, and government tenders routinely require a Certificate of Insurance before work begins.",
          "Statutory Compliance: Most jurisdictions legally require employers' liability / workers' compensation once staff are hired, and commercial auto insurance for business vehicles.",
          "Home-Based Business Gaps: Standard personal homeowners or renters policies typically exclude commercial liability and place low sub-limits on business equipment.",
        ],
      },
      {
        id: "reviewing-coverage-as-you-grow",
        heading: "Reviewing Coverage as Operations Evolve",
        paragraphs: [
          "Because commercial premiums and coverage limits are tied to revenue, payroll, equipment values, and service offerings, businesses typically review their policy schedules annually or whenever launching new products, hiring staff, or moving premises.",
        ],
      },
    ],
    relatedSlugs: [
      "types-of-business-insurance",
      "understanding-general-liability-insurance",
    ],
    sources: [
      { label: "U.S. Small Business Administration (SBA) – Business Risk Management" },
      { label: "Federation of Small Businesses (UK) – Insurance Essentials" },
    ],
  },
];
