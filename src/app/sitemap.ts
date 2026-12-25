import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  researchArticles,
  researchCollections,
  standaloneResearchArticles,
} from "@/data/researchArticles";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${baseUrl}/ecosistema`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/academy`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/academy/corsi`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/academy/ricerca`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/news`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/chi-siamo`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contatti`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = researchCollections.map(
    (col) => ({
      url: `${baseUrl}/academy/ricerca/${col.collectionSlug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const chapterRoutes: MetadataRoute.Sitemap = researchArticles.map(
    (article) => ({
      url: `${baseUrl}/academy/ricerca/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  const standaloneRoutes: MetadataRoute.Sitemap =
    standaloneResearchArticles.map((paper) => ({
      url: `${baseUrl}/academy/ricerca/${paper.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    }));

  return [
    ...staticRoutes,
    ...collectionRoutes,
    ...standaloneRoutes,
    ...chapterRoutes,
  ];
}
