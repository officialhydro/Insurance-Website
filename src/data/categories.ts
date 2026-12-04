import type { CategoryData, CategorySlug } from "@/types/content";

export const categories: CategoryData[] = [
  {
    slug: "health-insurance",
    name: "Health Insurance",
    shortName: "Health",
    tagline: "Medical coverage, cost-sharing, and policy structures explained clearly.",
    description:
      "Understand how health insurance policies work, what medical expenses are typically covered, how deductibles and copayments operate, and how systems differ across regions.",
    intro:
      "Health insurance is designed to protect individuals and families from the financial impact of unexpected medical treatment, hospitalization, and ongoing care. While the core purpose is consistent worldwide, the way health coverage is structured—whether through employer-sponsored plans, private individual policies, or supplementary private cover alongside public healthcare—varies substantially between countries such as the United States, the United Kingdom, India, Canada, and Australia.",
    image: "/images/cat-health.jpg",
    imageAlt: "Doctor and patient having a calm consultation in a sunlit modern medical office",
    iconName: "HeartPulse",
    keyConcepts: [
      {
        title: "Inpatient vs. Outpatient Care",
        description:
          "Inpatient coverage applies when a patient is formally admitted to a hospital, whereas outpatient coverage applies to consultations, diagnostics, and procedures without an overnight stay.",
      },
      {
        title: "Provider Networks",
        description:
          "Many policies partner with designated hospitals and clinics. Using in-network providers generally reduces out-of-pocket costs or enables direct cashless billing.",
      },
      {
        title: "Waiting Periods",
        description:
          "Policies often specify an initial period after purchase during which certain treatments or pre-existing conditions are not yet eligible for claims.",
      },
      {
        title: "Sum Insured & Annual Limits",
        description:
          "The maximum amount an insurer will pay for covered medical expenses within a policy year or over a lifetime, depending on local regulations.",
      },
    ],
    coverageTypes: [
      {
        title: "Individual & Family Medical Plans",
        description:
          "Cover hospitalization, surgical procedures, and emergency care for one person or an entire household under a shared or individual limit.",
      },
      {
        title: "Supplementary Private Health Insurance",
        description:
          "Common in countries with public healthcare systems (such as the UK, Canada, and Australia) to cover private hospital rooms, shorter wait times, dental, or optical care.",
      },
      {
        title: "Critical Illness Cover",
        description:
          "Pays a lump sum upon diagnosis of specified serious conditions—such as stroke, certain cancers, or cardiac events—to help cover non-medical or recovery costs.",
      },
      {
        title: "Top-Up & Super Top-Up Plans",
        description:
          "Provide additional coverage above a chosen deductible threshold, often used to expand protection against major hospital bills.",
      },
    ],
    premiumFactors: [
      "Age of the insured members at the time of application or renewal.",
      "Geographic location and local cost of medical care.",
      "Selected coverage limit, deductible level, and coinsurance percentage.",
      "Optional riders or add-ons such as maternity, dental, or international emergency cover.",
      "Plan type (individual policy versus family floater or group scheme).",
      "Local regulatory rules regarding medical underwriting and community rating.",
    ],
    commonExclusions: [
      "Pre-existing conditions during contractual waiting periods (where permitted by law).",
      "Elective cosmetic procedures not deemed medically necessary.",
      "Experimental or unproven treatments not recognized by local medical authorities.",
      "Injuries resulting from self-harm or participation in excluded high-risk activities.",
      "Routine non-prescription supplements, wellness items, or administrative fees.",
    ],
    faqs: [
      {
        question: "Does health insurance work the same way in every country?",
        answer:
          "No. In countries like the United States, private or employer-sponsored insurance is the primary mechanism for most working-age residents. In the UK, Canada, and Australia, public systems cover core care while private insurance is often supplementary. In India, private indemnity policies and government-backed schemes operate side by side.",
      },
      {
        question: "What is the difference between a deductible and a copayment?",
        answer:
          "A deductible is the fixed amount you pay out of pocket before your insurer begins sharing costs, whereas a copayment is a flat fee paid for a specific service such as a clinic visit or prescription.",
      },
      {
        question: "Why do policies have waiting periods?",
        answer:
          "Waiting periods help prevent adverse selection—where individuals purchase coverage only after learning they need immediate treatment—helping insurers keep premiums sustainable for all policyholders.",
      },
    ],
    seoTitle: "Health Insurance Guides & Policy Basics",
    seoDescription:
      "Clear, independent guides explaining how health insurance works, premiums, deductibles, coverage types, and common exclusions across international markets.",
  },
  {
    slug: "life-insurance",
    name: "Life Insurance",
    shortName: "Life",
    tagline: "Term, whole life, and beneficiary fundamentals for long-term planning.",
    description:
      "Learn how life insurance policies provide financial protection for dependents, the differences between term and permanent coverage, and how underwriting works.",
    intro:
      "Life insurance is a contract in which an insurer agrees to pay a designated sum—often called a death benefit—to named beneficiaries if the insured person passes away while the policy is active. Households commonly evaluate life insurance to help replace lost income, settle shared debts such as a mortgage, or fund future family obligations.",
    image: "/images/cat-life.jpg",
    imageAlt: "Multi-generational family walking together in a sunlit park",
    iconName: "ShieldCheck",
    keyConcepts: [
      {
        title: "Death Benefit",
        description:
          "The payout provided to beneficiaries upon the valid claim of an active policy, typically paid as a lump sum or structured installments.",
      },
      {
        title: "Policy Term",
        description:
          "The duration for which coverage remains in force—either a fixed number of years (term life) or the policyholder's lifetime (permanent life).",
      },
      {
        title: "Underwriting",
        description:
          "The insurer's risk assessment process, which evaluates age, health history, occupation, and lifestyle to determine eligibility and pricing.",
      },
      {
        title: "Beneficiary Designation",
        description:
          "Naming primary and contingent recipients who are legally entitled to receive policy proceeds.",
      },
    ],
    coverageTypes: [
      {
        title: "Term Life Insurance",
        description:
          "Provides pure life protection for a defined period (such as 10, 20, or 30 years) with no savings or investment component.",
      },
      {
        title: "Whole Life Insurance",
        description:
          "A form of permanent coverage intended to last for life as long as premiums are paid, often accumulating a cash value component.",
      },
      {
        title: "Decreasing Term Cover",
        description:
          "Coverage whose payout decreases over time, frequently aligned with a repayment mortgage or amortizing loan.",
      },
      {
        title: "Group Life Insurance",
        description:
          "Coverage offered through an employer or association, usually as a multiple of annual salary while employed.",
      },
    ],
    premiumFactors: [
      "Age and biological/underwriting profile at policy inception.",
      "Medical history, family health background, and tobacco or nicotine use.",
      "Coverage amount (face value) and policy duration.",
      "Policy structure (term life versus permanent cash-value life insurance).",
      "Occupation and high-risk hobbies such as aviation or mountaineering.",
    ],
    commonExclusions: [
      "Suicide within an initial statutory or contractual exclusion window (commonly one to two years).",
      "Material misrepresentation or omission of health information on the application.",
      "Death resulting from participation in certain illegal acts or excluded hazardous activities.",
      "War or military conflict exclusions in specific policy wordings.",
    ],
    faqs: [
      {
        question: "What is the main difference between term and whole life insurance?",
        answer:
          "Term life covers a specific period and focuses solely on death-benefit protection, usually at a lower initial cost. Whole life is designed for lifelong coverage and typically includes a cash value account, resulting in higher premiums.",
      },
      {
        question: "Can I name more than one beneficiary?",
        answer:
          "Yes. Most insurers allow you to name multiple primary beneficiaries with specified percentage shares, as well as contingent (secondary) beneficiaries.",
      },
      {
        question: "Is life insurance payout always tax-free?",
        answer:
          "Tax treatment depends on local tax laws, policy ownership, and estate rules in your country. Readers should consult local tax guidance or official revenue authority publications.",
      },
    ],
    seoTitle: "Life Insurance Guides: Term, Whole Life & Beneficiaries",
    seoDescription:
      "Objective educational guides on term life vs. whole life insurance, underwriting factors, beneficiaries, and policy exclusions.",
  },
  {
    slug: "car-insurance",
    name: "Car Insurance",
    shortName: "Car",
    tagline: "Liability, comprehensive protection, deductibles, and claims essentials.",
    description:
      "Explore how motor insurance policies protect drivers against third-party liability, vehicle damage, theft, and weather-related incidents.",
    intro:
      "Motor or car insurance is mandatory in most jurisdictions worldwide, at least for third-party bodily injury and property damage liability. Beyond legal minimums, drivers often evaluate broader coverage options to protect the value of their own vehicle against collisions, theft, fire, and natural events.",
    image: "/images/cat-car.jpg",
    imageAlt: "Modern sedan driving along a scenic coastal highway in morning light",
    iconName: "Car",
    keyConcepts: [
      {
        title: "Third-Party Liability",
        description:
          "Covers legal responsibility for injury to other people or damage to their property caused by the insured vehicle.",
      },
      {
        title: "Own-Damage / Collision & Comprehensive",
        description:
          "Covers repair or replacement of the policyholder's own vehicle due to accidents, theft, vandalism, or severe weather.",
      },
      {
        title: "Deductible / Excess",
        description:
          "The portion of a covered claim that the driver pays out of pocket before the insurer settles the remainder.",
      },
      {
        title: "No-Claim Bonus (NCB)",
        description:
          "A renewal discount offered in many countries for each consecutive claim-free policy year.",
      },
    ],
    coverageTypes: [
      {
        title: "Third-Party Only (Liability Only)",
        description:
          "Meets statutory minimum requirements by covering others' injuries and property, without covering damage to your own car.",
      },
      {
        title: "Third-Party, Fire & Theft",
        description:
          "Adds protection for your vehicle if it is stolen or damaged by fire, while excluding collision damage to your own car.",
      },
      {
        title: "Comprehensive Coverage",
        description:
          "Combines third-party liability with broad own-damage protection for collisions, theft, weather, and non-collision incidents.",
      },
      {
        title: "Optional Add-Ons & Riders",
        description:
          "Includes roadside assistance, zero-depreciation cover, windshield protection, or rental car reimbursement depending on the market.",
      },
    ],
    premiumFactors: [
      "Driver age, years of licensing, and prior claims or traffic violation history.",
      "Vehicle make, model, engine size, repair cost, and safety features.",
      "Geographic location, traffic density, and local theft or weather risk.",
      "Annual mileage and primary use (personal commuting versus commercial).",
      "Selected deductible or voluntary excess level.",
    ],
    commonExclusions: [
      "Driving under the influence of alcohol or non-prescribed intoxicants.",
      "Operating a vehicle without a valid driving license or outside permitted use.",
      "Normal mechanical wear and tear, depreciation, or lack of maintenance.",
      "Using a private-use insured vehicle for commercial ridesharing or racing without disclosure.",
      "Consequential damage caused by continuing to drive an already damaged vehicle.",
    ],
    faqs: [
      {
        question: "Why is car insurance legally required in most countries?",
        answer:
          "Mandatory third-party liability insurance ensures that victims of road accidents can receive compensation for medical costs or property damage without depending solely on the at-fault driver's personal assets.",
      },
      {
        question: "Does choosing a higher deductible always make sense?",
        answer:
          "A higher deductible generally lowers the annual premium, but it increases the cash you must pay if a claim occurs. It is only practical if you can comfortably cover that amount on short notice.",
      },
    ],
    seoTitle: "Car Insurance Guides: Coverage, Deductibles & Premiums",
    seoDescription:
      "Learn the difference between third-party and comprehensive car insurance, how deductibles work, and what factors influence motor premiums.",
  },
  {
    slug: "home-insurance",
    name: "Home Insurance",
    shortName: "Home",
    tagline: "Protecting residential structures, personal belongings, and liability.",
    description:
      "Understand how homeowners and renters policies cover building structures, household contents, alternative accommodation, and personal liability.",
    intro:
      "Home insurance—known as homeowners insurance in North America or buildings and contents insurance in the UK and Australia—helps safeguard a residence and the belongings inside it against perils such as fire, storm damage, burst pipes, and theft. Most mortgage lenders require proof of adequate building coverage as a condition of a home loan.",
    image: "/images/cat-home.jpg",
    imageAlt: "Modern architectural family home exterior in warm natural daylight",
    iconName: "Home",
    keyConcepts: [
      {
        title: "Buildings vs. Contents",
        description:
          "Buildings cover protects the physical structure and permanent fixtures; contents cover protects movable personal possessions such as furniture, electronics, and clothing.",
      },
      {
        title: "Replacement Cost vs. Actual Cash Value",
        description:
          "Replacement cost covers rebuilding or replacing items at current prices, while actual cash value deducts depreciation for age and wear.",
      },
      {
        title: "Named Perils vs. Open Perils",
        description:
          "Named-peril policies cover only listed events; open-peril policies cover all risks except those explicitly excluded.",
      },
      {
        title: "Loss of Use / Alternative Accommodation",
        description:
          "Helps pay for temporary housing and extra living expenses if an insured event makes the home uninhabitable.",
      },
    ],
    coverageTypes: [
      {
        title: "Buildings Insurance",
        description:
          "Covers the roof, walls, foundations, plumbing, and permanently fitted kitchens or bathrooms.",
      },
      {
        title: "Contents Insurance",
        description:
          "Protects household goods and personal items, with optional extensions for high-value jewelry or portable electronics.",
      },
      {
        title: "Combined Homeowners Policies",
        description:
          "Bundles buildings, contents, personal liability, and temporary accommodation under a single contract.",
      },
      {
        title: "Renters / Tenants Insurance",
        description:
          "Designed for tenants to cover personal belongings and personal liability without insuring the landlord's building.",
      },
    ],
    premiumFactors: [
      "Estimated rebuild cost of the structure (distinct from market real-estate value).",
      "Construction materials, roof age, and plumbing or electrical updates.",
      "Local exposure to severe weather, wildfire, flood, or burglary.",
      "Security measures such as deadbolts, monitored alarms, and smoke detectors.",
      "Prior claims history and chosen excess or deductible.",
    ],
    commonExclusions: [
      "Gradual wear and tear, rot, dampness, or lack of routine home maintenance.",
      "Earthquake and flood damage (often excluded from standard policies and sold separately).",
      "Damage caused intentionally by residents or during prolonged vacancy beyond policy limits.",
      "Infestation by pests, vermin, or insects.",
    ],
    faqs: [
      {
        question: "Should I insure my home for its market price or rebuild cost?",
        answer:
          "Building insurance is typically based on the cost to reconstruct the property—including labor, materials, and debris removal—rather than its real-estate sale price, which includes land value.",
      },
      {
        question: "Are floods covered by standard home insurance?",
        answer:
          "In many countries, including the United States and parts of Canada and Australia, overland flooding is excluded from standard homeowners policies and requires a separate endorsement or government-backed flood policy.",
      },
    ],
    seoTitle: "Home Insurance Guides: Buildings, Contents & Exclusions",
    seoDescription:
      "Practical guides on homeowners, buildings, and contents insurance, replacement cost valuation, and common policy exclusions.",
  },
  {
    slug: "travel-insurance",
    name: "Travel Insurance",
    shortName: "Travel",
    tagline: "Emergency medical, trip cancellation, and baggage protection abroad.",
    description:
      "Learn what travel insurance covers, why domestic health plans often fall short abroad, and how trip cancellation and interruption clauses work.",
    intro:
      "Travel insurance is designed to protect travelers from financial losses and medical emergencies that occur away from home. Because domestic health insurance and public healthcare systems rarely pay for emergency treatment or medical evacuation overseas, travel medical cover is widely considered one of the most important components of international trip planning.",
    image: "/images/cat-travel.jpg",
    imageAlt: "Passport holder and carry-on luggage beside an airport lounge window",
    iconName: "Plane",
    keyConcepts: [
      {
        title: "Emergency Medical & Evacuation",
        description:
          "Covers urgent hospital treatment abroad and, if medically necessary, transport to an appropriate facility or repatriation home.",
      },
      {
        title: "Trip Cancellation vs. Interruption",
        description:
          "Cancellation applies before departure for covered reasons; interruption applies if you must cut an ongoing trip short.",
      },
      {
        title: "Pre-Existing Medical Conditions",
        description:
          "Many travel policies exclude undisclosed or unstable prior health conditions unless specifically declared and accepted.",
      },
      {
        title: "Single-Trip vs. Annual Multi-Trip",
        description:
          "Single-trip plans insure one journey, while annual plans cover multiple trips within 12 months up to a per-trip day limit.",
      },
    ],
    coverageTypes: [
      {
        title: "Travel Medical Insurance",
        description:
          "Focuses on emergency medical bills, dental emergencies, and medical evacuation during international travel.",
      },
      {
        title: "Comprehensive Travel Insurance",
        description:
          "Combines emergency medical cover with trip cancellation, flight delay, baggage loss, and personal liability.",
      },
      {
        title: "Annual Multi-Trip Policies",
        description:
          "Suited to frequent travelers taking several domestic or international journeys each year.",
      },
      {
        title: "Student & Long-Stay Travel Cover",
        description:
          "Tailored for extended study abroad or working-holiday stays where standard tourist limits are too short.",
      },
    ],
    premiumFactors: [
      "Destination region (medical costs vary dramatically by country).",
      "Trip duration and total non-refundable trip cost insured.",
      "Age of the travelers and any declared pre-existing medical conditions.",
      "Optional adventure sports or winter-sports extensions.",
    ],
    commonExclusions: [
      "Changing your mind about traveling ('disinclination to travel') without a covered reason.",
      "Unstable or undeclared pre-existing medical conditions.",
      "Incidents involving intoxication or reckless behavior.",
      "Traveling against official government advisories.",
      "Unattended baggage left in unlocked vehicles or public spaces.",
    ],
    faqs: [
      {
        question: "Do credit card travel benefits replace standalone travel insurance?",
        answer:
          "Some premium payment cards include limited trip delay or baggage cover, but they frequently have lower medical limits, age restrictions, or require the entire trip to be paid on the card. Always check the certificate of insurance.",
      },
      {
        question: "When should I buy travel insurance?",
        answer:
          "If your policy includes trip cancellation coverage, purchasing it shortly after booking non-refundable flights or accommodations ensures protection against covered events that happen before departure.",
      },
    ],
    seoTitle: "Travel Insurance Guides: Medical, Cancellation & Baggage",
    seoDescription:
      "Understand travel medical insurance, emergency evacuation, trip cancellation rules, and common exclusions for international travelers.",
  },
  {
    slug: "business-insurance",
    name: "Business Insurance",
    shortName: "Business",
    tagline: "Commercial liability, property, and risk management for organizations.",
    description:
      "Explore essential commercial insurance concepts including general liability, professional indemnity, commercial property, and workers' compensation.",
    intro:
      "Business insurance helps companies, sole proprietors, and nonprofits manage operational risks that could otherwise threaten continuity or solvency. From customer injury claims and professional errors to property damage and employee injuries, commercial policies are tailored to an organization's industry, size, and legal obligations.",
    image: "/images/cat-business.jpg",
    imageAlt: "Two business founders reviewing plans at a modern sunlit office table",
    iconName: "Briefcase",
    keyConcepts: [
      {
        title: "General / Public Liability",
        description:
          "Covers third-party claims for bodily injury or property damage arising from business premises, operations, or products.",
      },
      {
        title: "Professional Indemnity (E&O)",
        description:
          "Protects service providers and consultants against claims of negligence, errors, or omissions in professional advice.",
      },
      {
        title: "Business Interruption",
        description:
          "Helps replace lost income and ongoing fixed expenses if physical damage forces temporary closure.",
      },
      {
        title: "Statutory Employee Coverage",
        description:
          "Known as workers' compensation or employers' liability in various jurisdictions, often legally required once a business hires staff.",
      },
    ],
    coverageTypes: [
      {
        title: "Commercial General Liability",
        description:
          "Foundational protection against third-party injury, property damage, and certain advertising injury claims.",
      },
      {
        title: "Professional Liability / Errors & Omissions",
        description:
          "Essential for advisory, technology, legal, design, and healthcare businesses.",
      },
      {
        title: "Commercial Property Insurance",
        description:
          "Covers owned or leased offices, warehouses, inventory, and equipment against fire, theft, and storm damage.",
      },
      {
        title: "Cyber Liability Insurance",
        description:
          "Addresses data breaches, ransomware response, notification costs, and network interruption.",
      },
    ],
    premiumFactors: [
      "Industry classification and inherent operational risk.",
      "Annual revenue, payroll size, and number of employees.",
      "Claims history and contractual risk-management practices.",
      "Coverage limits, deductibles, and geographic scope of operations.",
    ],
    commonExclusions: [
      "Intentional or fraudulent acts by business owners or employees.",
      "Contractual penalties assumed outside standard legal liability.",
      "Gradual pollution or environmental damage without specialized coverage.",
      "Employee injuries under general liability (covered separately under workers' compensation).",
    ],
    faqs: [
      {
        question: "Do small or home-based businesses need business insurance?",
        answer:
          "Personal homeowners or renters policies typically exclude commercial activities and business equipment. Many small businesses also face client contract requirements to carry general or professional liability.",
      },
      {
        question: "What is the difference between general liability and professional liability?",
        answer:
          "General liability covers physical injury and property damage, whereas professional liability covers financial losses claimed as a result of professional advice, services, or work product.",
      },
    ],
    seoTitle: "Business Insurance Guides: Commercial Liability & Risk Basics",
    seoDescription:
      "Independent educational guides on general liability, professional indemnity, commercial property, and small business insurance concepts.",
  },
];

export function getCategoryBySlug(slug: string): CategoryData | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getCategoryMap(): Record<CategorySlug, CategoryData> {
  return categories.reduce(
    (acc, cat) => {
      acc[cat.slug] = cat;
      return acc;
    },
    {} as Record<CategorySlug, CategoryData>
  );
}
