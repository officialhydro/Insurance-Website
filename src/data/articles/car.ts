import type { ArticleData } from "@/types/content";

export const carArticles: ArticleData[] = [
  {
    slug: "comprehensive-vs-third-party-car-insurance",
    title: "Comprehensive vs Third-Party Car Insurance",
    description:
      "Compare statutory third-party motor liability with comprehensive car insurance to understand what each tier covers and excludes.",
    category: "car-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Motor & Mobility Research",
    },
    publishedAt: "2026-09-13",
    updatedAt: "2026-11-19",
    readingTime: "6 min read",
    featured: true,
    image: "/images/cat-car.jpg",
    imageAlt: "Modern sedan driving on a coastal highway in morning light",
    introduction:
      "In nearly every country, driving on public roads requires at least third-party liability insurance. However, statutory minimum coverage only protects you against claims made by other people—it does not pay to repair or replace your own vehicle. Comparing third-party and comprehensive car insurance helps drivers understand where legal compliance ends and asset protection begins.",
    sections: [
      {
        id: "third-party-liability",
        heading: "What Third-Party Car Insurance Covers",
        paragraphs: [
          "Third-party liability insurance covers your legal financial responsibility if you cause an accident that injures another person (pedestrian, cyclist, or other driver) or damages someone else's vehicle or property.",
          "In jurisdictions such as the UK, India, and Australia, 'Third-Party Only' is the baseline legal tier. In the United States and Canada, mandatory minimums are typically expressed as split or combined liability limits for bodily injury and property damage.",
        ],
      },
      {
        id: "comprehensive-coverage",
        heading: "What Comprehensive Car Insurance Covers",
        paragraphs: [
          "Comprehensive motor insurance includes third-party liability alongside protection for your own vehicle. Depending on the country, own-damage coverage may be packaged as a single comprehensive policy (common in the UK, India, and Australia) or split into 'Collision' and 'Comprehensive' coverages (standard in the United States and Canada).",
        ],
        bullets: [
          "Accidental collision damage to your own vehicle, regardless of fault.",
          "Theft, attempted theft, and vandalism.",
          "Fire, explosion, flood, hail, and storm damage.",
          "Falling objects or animal collisions.",
        ],
      },
      {
        id: "evaluating-vehicle-value",
        heading: "How Vehicle Value Influences the Choice",
        paragraphs: [
          "Drivers with newer, financed, or high-value vehicles typically maintain comprehensive protection—and lenders almost always require it. For older vehicles with modest market value, some owners compare the annual comprehensive premium plus deductible against the vehicle's replacement value.",
        ],
      },
    ],
    relatedSlugs: [
      "factors-that-affect-car-insurance-premiums",
      "understanding-car-insurance-deductibles",
      "what-does-home-insurance-cover",
    ],
    sources: [
      { label: "UK Government – Vehicle Insurance Requirements" },
      { label: "IRDAI – Motor Insurance Third-Party vs. Package Policies" },
    ],
  },
  {
    slug: "factors-that-affect-car-insurance-premiums",
    title: "Factors That Affect Car Insurance Premiums",
    description:
      "Explore why auto insurance rates vary by driver profile, vehicle model, location, mileage, and claims history.",
    category: "car-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Motor & Mobility Research",
    },
    publishedAt: "2026-09-19",
    updatedAt: "2026-11-22",
    readingTime: "5 min read",
    featured: false,
    image: "/images/cat-car.jpg",
    imageAlt: "Sedan on an open highway",
    introduction:
      "Two drivers insuring cars of similar value can receive very different insurance quotes. Motor insurers price policies using statistical models that weigh the likelihood of a claim occurring and the expected cost of repairing or settling that claim.",
    sections: [
      {
        id: "driver-and-history-factors",
        heading: "Driver Profile and Claims History",
        paragraphs: [
          "Insurers examine the experience and track record of all listed drivers on a policy:",
        ],
        bullets: [
          "Age and licensing tenure: Newly licensed drivers statistically experience higher accident rates.",
          "Driving record: Prior at-fault collisions, speeding citations, or license suspensions increase rates.",
          "No-Claim Bonus (NCB): Many markets reward consecutive claim-free years with progressive renewal discounts.",
        ],
      },
      {
        id: "vehicle-and-location-factors",
        heading: "Vehicle Characteristics and Geography",
        paragraphs: [
          "The car itself and where it is parked overnight strongly affect repair and theft exposure:",
        ],
        bullets: [
          "Repair parts and sensor technology: Vehicles with advanced driver-assistance sensors in bumpers and windshields often cost more to repair.",
          "Theft rates and regional weather: Urban parking, local theft frequency, and hail or flood exposure vary by postal code.",
          "Annual mileage and usage: Long daily commutes expose a vehicle to more road hours than occasional weekend driving.",
        ],
      },
    ],
    relatedSlugs: [
      "comprehensive-vs-third-party-car-insurance",
      "understanding-car-insurance-deductibles",
    ],
    sources: [
      { label: "Insurance Information Institute – What Determines Auto Insurance Rates?" },
      { label: "Insurance Bureau of Canada – How Auto Premiums Are Calculated" },
    ],
  },
  {
    slug: "understanding-car-insurance-deductibles",
    title: "Understanding Car Insurance Deductibles",
    description:
      "How auto deductibles and voluntary excesses work during collision or comprehensive claims, and how they affect your premium.",
    category: "car-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "Motor & Mobility Research",
    },
    publishedAt: "2026-09-24",
    updatedAt: "2026-11-24",
    readingTime: "5 min read",
    featured: false,
    image: "/images/cat-car.jpg",
    imageAlt: "Modern car driving on highway",
    introduction:
      "A car insurance deductible—often termed an 'excess' in Commonwealth markets—is the fixed amount you agree to pay toward a covered repair or replacement claim before the insurer pays the balance. Selecting the right deductible is a balance between predictable annual savings and emergency cash readiness.",
    sections: [
      {
        id: "how-deductibles-apply",
        heading: "When a Deductible Applies",
        paragraphs: [
          "Deductibles typically apply to own-damage claims (such as collision, theft, or weather damage) rather than third-party liability claims paid to others. In some regions, insurers also apply an additional age-based or inexperienced-driver excess if a younger driver is behind the wheel at the time of an incident.",
        ],
      },
      {
        id: "compulsory-vs-voluntary",
        heading: "Compulsory vs. Voluntary Excess",
        paragraphs: [
          "In markets like the UK, India, and Australia, policies may feature both a compulsory excess set by the insurer and an optional voluntary excess chosen by the policyholder to lower the base premium. When a claim is made, both amounts are added together.",
        ],
        bullets: [
          "Higher deductible = lower annual premium, but higher out-of-pocket cost per claim.",
          "Lower deductible = higher annual premium, but smaller cash outlay after an accident.",
          "If repair costs are lower than your deductible, filing a claim generally yields no payout.",
        ],
      },
    ],
    relatedSlugs: [
      "comprehensive-vs-third-party-car-insurance",
      "factors-that-affect-car-insurance-premiums",
    ],
    sources: [
      { label: "MoneyHelper (UK) – Understanding Car Insurance Excess" },
      { label: "NAIC – Auto Insurance Deductibles" },
    ],
  },
];
