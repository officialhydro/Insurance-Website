import { healthArticles } from "./health";
import { lifeArticles } from "./life";
import { carArticles } from "./car";
import { homeArticles } from "./home";
import { travelArticles } from "./travel";
import { businessArticles } from "./business";
import type { ArticleData, CategorySlug } from "@/types/content";

export const allArticles: ArticleData[] = [
  ...healthArticles,
  ...lifeArticles,
  ...carArticles,
  ...homeArticles,
  ...travelArticles,
  ...businessArticles,
];

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return allArticles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): ArticleData[] {
  return allArticles.filter((article) => article.category === category);
}

export function getFeaturedArticles(): ArticleData[] {
  return allArticles.filter((article) => article.featured);
}

export function getLatestArticles(limit = 6): ArticleData[] {
  return [...allArticles]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, limit);
}

export function getRelatedArticles(article: ArticleData, limit = 3): ArticleData[] {
  const byExplicit = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is ArticleData => Boolean(item));

  if (byExplicit.length >= limit) {
    return byExplicit.slice(0, limit);
  }

  const sameCategory = allArticles.filter(
    (item) =>
      item.slug !== article.slug &&
      item.category === article.category &&
      !byExplicit.some((rel) => rel.slug === item.slug)
  );

  return [...byExplicit, ...sameCategory].slice(0, limit);
}
