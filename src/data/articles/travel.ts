import type { ArticleData } from "@/types/content";

export const travelArticles: ArticleData[] = [
  {
    slug: "what-is-travel-insurance",
    title: "What Is Travel Insurance?",
    description:
      "An introduction to travel insurance, covering emergency medical care abroad, trip cancellation, delays, and baggage protection.",
    category: "travel-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "International Travel & Risk Research",
    },
    publishedAt: "2026-09-17",
    updatedAt: "2026-11-21",
    readingTime: "5 min read",
    featured: true,
    image: "/images/cat-travel.jpg",
    imageAlt: "Carry-on suitcase and passport holder beside an airport window",
    introduction:
      "Travel insurance protects travelers against unexpected financial losses and medical emergencies that occur before or during a trip. Whether traveling for leisure, business, or study, crossing international borders exposes travelers to healthcare systems, cancellation rules, and logistical disruptions outside their domestic safety net.",
    sections: [
      {
        id: "core-benefits",
        heading: "Core Protections in a Travel Policy",
        paragraphs: [
          "Most comprehensive travel insurance plans bundle medical and trip-related coverages into one policy:",
        ],
        bullets: [
          "Emergency Medical & Dental: Pays for acute illness or injury treatment while away from home.",
          "Medical Evacuation & Repatriation: Covers emergency transport to an adequate medical center or back to your home country when medically necessary.",
          "Trip Cancellation & Interruption: Reimburses pre-paid, non-refundable travel bookings if a covered event forces you to cancel or return early.",
          "Baggage & Travel Delay: Provides modest allowances for delayed luggage, lost belongings, or extended flight delays.",
        ],
      },
      {
        id: "single-vs-annual",
        heading: "Single-Trip vs. Annual Multi-Trip Plans",
        paragraphs: [
          "Single-trip policies cover one specific itinerary with defined departure and return dates. Annual multi-trip policies cover an unlimited number of trips within a 12-month period, provided each individual trip stays within the policy's maximum day limit (commonly 30 to 45 days per trip).",
        ],
      },
    ],
    relatedSlugs: [
      "understanding-travel-medical-coverage",
      "trip-cancellation-insurance-explained",
      "what-does-health-insurance-usually-cover",
    ],
    sources: [
      { label: "UK Foreign, Commonwealth & Development Office – Travel Insurance Guidance" },
      { label: "Government of Canada – Travel Insurance Basics" },
    ],
  },
  {
    slug: "understanding-travel-medical-coverage",
    title: "Understanding Travel Medical Coverage",
    description:
      "Why domestic health insurance often does not apply overseas, how emergency evacuation works, and how pre-existing conditions are handled.",
    category: "travel-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "International Travel & Risk Research",
    },
    publishedAt: "2026-09-23",
    updatedAt: "2026-11-24",
    readingTime: "6 min read",
    featured: false,
    image: "/images/cat-travel.jpg",
    imageAlt: "Passport and luggage prepared for international travel",
    introduction:
      "Of all the components in a travel insurance policy, emergency medical and evacuation coverage carries the highest potential financial stakes. Domestic public healthcare programs—such as the UK NHS, Canadian provincial Medicare, or Australian Medicare—generally do not pay for hospital bills or air ambulance evacuations outside their borders (beyond limited reciprocal agreements).",
    sections: [
      {
        id: "emergency-treatment-vs-routine",
        heading: "Emergency Treatment vs. Routine Care",
        paragraphs: [
          "Travel medical insurance is designed strictly for sudden, unexpected illnesses or accidental injuries that arise during a trip. It does not cover routine check-ups, elective procedures, or traveling specifically to seek medical treatment abroad.",
        ],
      },
      {
        id: "pre-existing-conditions",
        heading: "Pre-Existing Medical Conditions",
        paragraphs: [
          "One of the most common reasons travel medical claims are declined is an undisclosed or unstable pre-existing condition. Many policies require that a condition be medically stable (no new symptoms, medication changes, or hospitalizations) for a defined 'look-back' period—often 60 to 180 days—prior to departure, or require a formal medical screening declaration.",
        ],
        bullets: [
          "Always disclose chronic conditions when applying if the policy requires medical screening.",
          "Verify whether your destination requires a minimum medical coverage limit for visa entry (such as Schengen Area visas).",
          "Save the insurer's 24/7 emergency assistance number before departing, as most policies require prompt notification before hospital admission.",
        ],
      },
    ],
    relatedSlugs: [
      "what-is-travel-insurance",
      "trip-cancellation-insurance-explained",
      "how-to-understand-health-insurance-exclusions",
    ],
    sources: [
      { label: "Smartraveller (Australia) – Why Travel Medical Insurance Matters" },
      { label: "US Centers for Disease Control and Prevention (CDC) – Travel Insurance" },
    ],
  },
  {
    slug: "trip-cancellation-insurance-explained",
    title: "Trip Cancellation Insurance Explained",
    description:
      "Learn which events typically qualify for trip cancellation or interruption reimbursement, what documentation is required, and how CFAR works.",
    category: "travel-insurance",
    market: "global",
    marketLabel: "Global Guide",
    author: {
      name: "InsuranceGuide Editorial Desk",
      role: "International Travel & Risk Research",
    },
    publishedAt: "2026-09-28",
    updatedAt: "2026-11-28",
    readingTime: "5 min read",
    featured: false,
    image: "/images/cat-travel.jpg",
    imageAlt: "Airport lounge view before departure",
    introduction:
      "Flights, hotels, and tour packages often carry strict non-refundable deposits. Trip cancellation insurance helps recover those pre-paid, forfeited expenses—but only when the cancellation is triggered by a specific reason listed in the policy wording.",
    sections: [
      {
        id: "covered-cancellation-reasons",
        heading: "Commonly Covered Reasons for Cancellation",
        paragraphs: [
          "Standard trip cancellation policies operate on a named-perils basis. Commonly accepted reasons include:",
        ],
        bullets: [
          "Sudden, serious illness, injury, or death of the traveler, a traveling companion, or an immediate family member (supported by a physician's documentation).",
          "Severe weather or natural disasters that render the destination uninhabitable or halt common-carrier travel.",
          "Mandatory jury duty, subpoena, or documented involuntary job loss (varies by policy).",
          "Fire or major damage making your primary residence uninhabitable shortly before departure.",
        ],
      },
      {
        id: "what-is-not-covered",
        heading: "What Standard Policies Exclude (and 'Cancel For Any Reason')",
        paragraphs: [
          "Simply changing your mind, deciding not to travel due to general anxiety, or canceling because an event was already publicly known before you bought the policy are excluded under standard terms.",
          "In some markets (notably North America), insurers offer an optional 'Cancel For Any Reason' (CFAR) upgrade. CFAR must typically be purchased within 14 to 21 days of your initial trip deposit, costs noticeably more, and usually reimburses a partial percentage (often 50% to 75%) of non-refundable costs rather than 100%.",
        ],
      },
    ],
    relatedSlugs: [
      "what-is-travel-insurance",
      "understanding-travel-medical-coverage",
    ],
    sources: [
      { label: "NAIC – Consumer Guide to Travel Insurance" },
      { label: "Association of British Insurers – Travel Cancellation Claims" },
    ],
  },
];
