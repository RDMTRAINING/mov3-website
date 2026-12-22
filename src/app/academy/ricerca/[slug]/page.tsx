import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  getResearchArticleBySlug,
  researchArticles,
} from "@/data/researchArticles";
import { ResearchAttributionHeader } from "@/components/research/ResearchAttributionHeader";
import { Rugby7sPart1Article } from "@/components/research/Rugby7sPart1Article";
import { Rugby7sPart2Article } from "@/components/research/Rugby7sPart2Article";
import { Rugby7sPart3Article } from "@/components/research/Rugby7sPart3Article";
import { Rugby7sPart4Article } from "@/components/research/Rugby7sPart4Article";
import { Rugby7sPart5Article } from "@/components/research/Rugby7sPart5Article";
import { Rugby7sPart6Article } from "@/components/research/Rugby7sPart6Article";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return researchArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getResearchArticleBySlug(slug);
  if (!article) {
    return { title: "Articolo non trovato" };
  }
  return {
    title: article.title,
    description: article.excerpt,
    alternates: {
      canonical: `/academy/ricerca/${article.slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
    },
  };
}

export default async function AcademyResearchArticlePage({
  params,
}: PageProps) {
  const { slug } = await params;
  const article = getResearchArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <ResearchAttributionHeader article={article} />
        {article.chapterNumber === 1 && (
          <Rugby7sPart1Article article={article} />
        )}
        {article.chapterNumber === 2 && (
          <Rugby7sPart2Article article={article} />
        )}
        {article.chapterNumber === 3 && (
          <Rugby7sPart3Article article={article} />
        )}
        {article.chapterNumber === 4 && (
          <Rugby7sPart4Article article={article} />
        )}
        {article.chapterNumber === 5 && (
          <Rugby7sPart5Article article={article} />
        )}
        {article.chapterNumber === 6 && (
          <Rugby7sPart6Article article={article} />
        )}
      </main>
      <Footer />
    </div>
  );
}
