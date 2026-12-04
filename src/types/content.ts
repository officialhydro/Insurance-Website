import type { MarketCode } from "@/config/site";

export type CategorySlug =
  | "health-insurance"
  | "life-insurance"
  | "car-insurance"
  | "home-insurance"
  | "travel-insurance"
  | "business-insurance";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CategoryData {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  intro: string;
  image: string;
  imageAlt: string;
  iconName: "HeartPulse" | "ShieldCheck" | "Car" | "Home" | "Plane" | "Briefcase";
  keyConcepts: { title: string; description: string }[];
  coverageTypes: { title: string; description: string }[];
  premiumFactors: string[];
  commonExclusions: string[];
  faqs: FaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: {
    id: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface ArticleData {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  market: MarketCode;
  marketLabel: string;
  author: {
    name: string;
    role: string;
  };
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  introduction: string;
  sections: ArticleSection[];
  faqs?: FaqItem[];
  relatedSlugs: string[];
  sources?: { label: string; url?: string }[];
  seoTitle?: string;
  seoDescription?: string;
}
