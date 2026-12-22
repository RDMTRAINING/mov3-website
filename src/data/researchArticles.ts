/**
 * ============================================================================
 * COLLANA SCIENTIFICA RDM — Architettura Scalabile in 12 Capitoli
 * ============================================================================
 * Tutti gli studi presenti in questa collana sono ricerche originali di
 * Riccardo Di Maio (RDM, 2021), ospitate e divulgate sulla piattaforma MOV3.
 * Per pubblicare i capitoli 2–12, aggiungi un nuovo oggetto in `researchArticles`
 * e imposta `status: "published"` sul capitolo corrispondente in `RUGBY_7S_SERIES`.
 * ============================================================================
 */

export interface SeriesChapter {
  number: number;
  title: string;
  slug?: string;
  status: "published" | "upcoming";
}

export const RUGBY_7S_SERIES: SeriesChapter[] = [
  {
    number: 1,
    title: "Introduzione & Sequenze di gioco",
    slug: "rugby-sevens-modello-di-prestazione-parte-1-sequenze-di-gioco",
    status: "published",
  },
  { number: 2, title: "Distanza", status: "upcoming" },
  { number: 3, title: "Potenza Metabolica", status: "upcoming" },
  { number: 4, title: "Accelerazioni Intense", status: "upcoming" },
  { number: 5, title: "Velocità", status: "upcoming" },
  { number: 6, title: "Azioni Intense", status: "upcoming" },
  { number: 7, title: "Recupero", status: "upcoming" },
  { number: 8, title: "Cambi di direzione", status: "upcoming" },
  { number: 9, title: "Possesso e risultato", status: "upcoming" },
  { number: 10, title: "Lotta/contatto", status: "upcoming" },
  { number: 11, title: "Union - Sevens", status: "upcoming" },
  { number: 12, title: "Conclusioni", status: "upcoming" },
];

export interface ResearchArticleMeta {
  slug: string;
  chapterNumber: number;
  totalChapters: number;
  seriesTitle: string;
  badge: string;
  title: string;
  subtitle: string;
  excerpt: string;
  authorName: string;
  authorBrand: string;
  authorLogo: string;
  authorRoleInMov3: string;
  originalYear: string;
  datasetSummary: string;
  publishedOnPlatformLabel: string;
  readTime: string;
  tags: string[];
}

export const researchArticles: ResearchArticleMeta[] = [
  {
    slug: "rugby-sevens-modello-di-prestazione-parte-1-sequenze-di-gioco",
    chapterNumber: 1,
    totalChapters: 12,
    seriesTitle: "Rugby Sevens — Studio del Modello di Prestazione (RDM)",
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 1",
    title:
      "Rugby Sevens — Studio del Modello di Prestazione (Parte 1: Introduzione e Sequenze di Gioco)",
    subtitle:
      "Tempo totale, tempo effettivo, rapporto Work : Rest, distribuzione delle durate e delle pause di recupero e confronto prestativo contro 8 Nazionali europee su 6 anni di attività internazionale.",
    excerpt:
      "Primo capitolo della collana scientifica in 12 parti firmata da Riccardo Di Maio (RDM, 2021): analisi su 6 anni di attività internazionale europea Rugby Sevens (2014–2020), oltre 100 match monitorati e circa 1.200 sequenze di gioco.",
    authorName: "Riccardo Di Maio",
    authorBrand: "RDM",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
    originalYear: "2021",
    datasetSummary:
      "Dataset proprietario RDM: 6 anni di attività internazionale europea Rugby Sevens (2014–2020), oltre 100 match monitorati e circa 1.200 sequenze di gioco analizzate.",
    publishedOnPlatformLabel:
      "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
    readTime: "10 min di lettura · 8 grafici interattivi",
    tags: [
      "Rugby Sevens",
      "Modello di Prestazione",
      "Sequenze di Gioco",
      "Work : Rest",
      "Dataset 2014–2020",
    ],
  },
];

export function getResearchArticleBySlug(
  slug: string
): ResearchArticleMeta | undefined {
  return researchArticles.find((a) => a.slug === slug);
}
