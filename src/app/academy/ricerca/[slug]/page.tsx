import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  getCollectionArticles,
  getResearchArticleBySlug,
  getResearchCollectionBySlug,
  getStandaloneResearchBySlug,
  researchArticles,
  researchCollections,
  standaloneResearchArticles,
} from "@/data/researchArticles";
import { ResearchAttributionHeader } from "@/components/research/ResearchAttributionHeader";
import { ResearchCollectionHub } from "@/components/research/ResearchCollectionHub";
import { RpeIntraIndividualArticle } from "@/components/research/RpeIntraIndividualArticle";
import { PlayerLoadVsAccArticle } from "@/components/research/PlayerLoadVsAccArticle";
import { PushingMechanicsArticle } from "@/components/research/PushingMechanicsArticle";
import { TennisSurfacesArticle } from "@/components/research/TennisSurfacesArticle";
import { TennisAcwrArticle } from "@/components/research/TennisAcwrArticle";
import { TennisMissingDataArticle } from "@/components/research/TennisMissingDataArticle";
import { InternalLoadReviewArticle } from "@/components/research/InternalLoadReviewArticle";
import { TennisSinglesVsDoublesArticle } from "@/components/research/TennisSinglesVsDoublesArticle";
import { FencingFoilArticle } from "@/components/research/FencingFoilArticle";
import { TennisBrakingMorphologyArticle } from "@/components/research/TennisBrakingMorphologyArticle";
import { WellnessTriageArticle } from "@/components/research/WellnessTriageArticle";
import { Rugby7sPart1Article } from "@/components/research/Rugby7sPart1Article";
import { Rugby7sPart2Article } from "@/components/research/Rugby7sPart2Article";
import { Rugby7sPart3Article } from "@/components/research/Rugby7sPart3Article";
import { Rugby7sPart4Article } from "@/components/research/Rugby7sPart4Article";
import { Rugby7sPart5Article } from "@/components/research/Rugby7sPart5Article";
import { Rugby7sPart6Article } from "@/components/research/Rugby7sPart6Article";
import { Rugby7sPart7Article } from "@/components/research/Rugby7sPart7Article";
import { Rugby7sPart8Article } from "@/components/research/Rugby7sPart8Article";
import { Rugby7sPart9Article } from "@/components/research/Rugby7sPart9Article";
import { Rugby7sPart10Article } from "@/components/research/Rugby7sPart10Article";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [
    ...researchCollections.map((collection) => ({
      slug: collection.collectionSlug,
    })),
    ...standaloneResearchArticles.map((paper) => ({
      slug: paper.slug,
    })),
    ...researchArticles.map((article) => ({
      slug: article.slug,
    })),
  ];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const collection = getResearchCollectionBySlug(slug);
  if (collection) {
    return {
      title: `${collection.title} — Monografia RDM`,
      description: collection.executiveSummary,
      alternates: {
        canonical: `/academy/ricerca/${collection.collectionSlug}`,
      },
      openGraph: {
        title: collection.title,
        description: collection.executiveSummary,
        type: "article",
      },
    };
  }

  const standalone = getStandaloneResearchBySlug(slug);
  if (standalone) {
    return {
      title: standalone.title,
      description: standalone.subtitle,
      alternates: {
        canonical: `/academy/ricerca/${standalone.slug}`,
      },
      openGraph: {
        title: standalone.title,
        description: standalone.subtitle,
        type: "article",
      },
    };
  }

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

  const collection = getResearchCollectionBySlug(slug);
  if (collection) {
    const articles = getCollectionArticles(collection);
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">
          <ResearchCollectionHub collection={collection} articles={articles} />
        </main>
        <Footer />
      </div>
    );
  }

  const standalone = getStandaloneResearchBySlug(slug);
  if (standalone) {
    return (
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">
          <ResearchAttributionHeader standalone={standalone} />
          {standalone.id === "rdm-player-load-vs-volume-accelerativo-2024" ? (
            <PlayerLoadVsAccArticle paper={standalone} />
          ) : standalone.id === "rdm-spinta-contrasto-vs-instabilita-2018" ? (
            <PushingMechanicsArticle paper={standalone} />
          ) : standalone.id === "rdm-tennis-atp-superfici-2026" ? (
            <TennisSurfacesArticle paper={standalone} />
          ) : standalone.id === "mov3-tennis-atp-acwr-scudo-cronico-2026" ? (
            <TennisAcwrArticle paper={standalone} />
          ) : standalone.id === "mov3-tennis-atp-missing-data-imputazione-2026" ? (
            <TennisMissingDataArticle paper={standalone} />
          ) : standalone.id === "mov3-carico-interno-vo2max-fc-hrv-review-2026" ? (
            <InternalLoadReviewArticle paper={standalone} />
          ) : standalone.id === "mov3-tennis-atp-singolare-vs-doppio-2026" ? (
            <TennisSinglesVsDoublesArticle paper={standalone} />
          ) : standalone.id === "rdm-scherma-fioretto-semg-2019" ? (
            <FencingFoilArticle paper={standalone} />
          ) : standalone.id === "mov3-tennis-atp-morfologia-accelerazioni-frenate-2026" ? (
            <TennisBrakingMorphologyArticle paper={standalone} />
          ) : standalone.id === "rdm-wellness-triage-sottoscale-2021" ? (
            <WellnessTriageArticle paper={standalone} />
          ) : (
            <RpeIntraIndividualArticle paper={standalone} />
          )}
        </main>
        <Footer />
      </div>
    );
  }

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
        {article.chapterNumber === 7 && (
          <Rugby7sPart7Article article={article} />
        )}
        {article.chapterNumber === 8 && (
          <Rugby7sPart8Article article={article} />
        )}
        {article.chapterNumber === 9 && (
          <Rugby7sPart9Article article={article} />
        )}
        {article.chapterNumber === 10 && (
          <Rugby7sPart10Article article={article} />
        )}
      </main>
      <Footer />
    </div>
  );
}
