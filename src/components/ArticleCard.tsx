import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Clock, Globe } from "lucide-react";
import type { ArticleData } from "@/types/content";
import { getCategoryMap } from "@/data/categories";

export function ArticleCard({ article }: { article: ArticleData }) {
  const categoryMap = getCategoryMap();
  const category = categoryMap[article.category];

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e0d8] bg-white transition-all hover:border-[#b9c6d8] hover:shadow-md">
      <Link href={`/guides/${article.slug}`} className="relative aspect-[16/9] w-full overflow-hidden bg-[#f3efe8]">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Link
            href={`/categories/${article.category}`}
            className="inline-flex items-center rounded-full bg-[#eaf2fb] px-2.5 py-0.5 text-xs font-semibold text-[#0f2442] hover:bg-[#dce9f8]"
          >
            {category?.name ?? article.category}
          </Link>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#faf8f5] border border-[#e5e0d8] px-2.5 py-0.5 text-[11px] font-medium text-[#525d6b]">
            <Globe className="h-3 w-3" aria-hidden="true" />
            {article.marketLabel}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#0f2442] leading-snug group-hover:text-[#2b6cb0] transition-colors mb-2">
          <Link href={`/guides/${article.slug}`}>{article.title}</Link>
        </h3>

        <p className="text-sm text-[#525d6b] line-clamp-3 leading-relaxed mb-4 flex-1">
          {article.description}
        </p>

        <div className="flex items-center justify-between border-t border-[#f0ece4] pt-3 text-xs text-[#6b7280]">
          <time dateTime={article.publishedAt}>
            {new Date(article.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readingTime}
          </span>
        </div>
      </div>
    </article>
  );
}
