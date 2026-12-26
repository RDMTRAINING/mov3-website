/**
 * ============================================================================
 * COLLANA SCIENTIFICA RDM — Architettura Scalabile in 10 Capitoli
 * ============================================================================
 * Tutti gli studi presenti in questa collana sono ricerche originali di
 * Riccardo Di Maio (RDM, 2021), ospitate e divulgate nella libreria didattica
 * di MOV3 Academy.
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
  {
    number: 2,
    title: "Distanza",
    slug: "rugby-sevens-modello-di-prestazione-parte-2-distanza",
    status: "published",
  },
  {
    number: 3,
    title: "Potenza Metabolica",
    slug: "rugby-sevens-modello-di-prestazione-parte-3-potenza-metabolica",
    status: "published",
  },
  {
    number: 4,
    title: "Accelerazioni e Decelerazioni Intense",
    slug: "rugby-sevens-modello-di-prestazione-parte-4-accelerazioni-decelerazioni-intense",
    status: "published",
  },
  {
    number: 5,
    title: "Velocità",
    slug: "rugby-sevens-modello-di-prestazione-parte-5-velocita",
    status: "published",
  },
  {
    number: 6,
    title: "Azioni Intense",
    slug: "rugby-sevens-modello-di-prestazione-parte-6-azioni-intense",
    status: "published",
  },
  {
    number: 7,
    title: "Recupero",
    slug: "rugby-sevens-modello-di-prestazione-parte-7-recupero",
    status: "published",
  },
  {
    number: 8,
    title: "Cambi di direzione",
    slug: "rugby-sevens-modello-di-prestazione-parte-8-cambi-di-direzione",
    status: "published",
  },
  {
    number: 9,
    title: "Possesso e risultato",
    slug: "rugby-sevens-modello-di-prestazione-parte-9-possesso-e-risultato",
    status: "published",
  },
  {
    number: 10,
    title: "Union vs Sevens & Conclusioni",
    slug: "rugby-sevens-modello-di-prestazione-parte-10-union-vs-sevens-e-conclusioni",
    status: "published",
  },
];

export interface ResearchArticleMeta {
  slug: string;
  collectionSlug: string;
  chapterNumber: number;
  totalChapters: number;
  seriesTitle: string;
  badge: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  excerpt: string;
  authorName: string;
  cardAuthorLine?: string;
  authorBrand: string;
  authorLogo: string;
  authorRoleInMov3: string;
  originalYear: string;
  datasetSummary: string;
  publishedOnPlatformLabel: string;
  readTime: string;
  chartCount: number;
  tags: string[];
}

const SHARED_META = {
  collectionSlug: "rugby-sevens-modello-di-prestazione",
  totalChapters: 10,
  seriesTitle: "Rugby Sevens — Studio del Modello di Prestazione (RDM)",
  authorName: "Riccardo Di Maio",
  authorBrand: "RDM",
  authorLogo: "/images/authors/logo-rdm.png",
  authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
  originalYear: "2021",
  datasetSummary:
    "Dataset proprietario RDM: 6 anni di attività internazionale europea Rugby Sevens (2014–2020), oltre 100 match monitorati e circa 1.200 sequenze di gioco analizzate.",
  publishedOnPlatformLabel:
    "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
} as const;

export const researchArticles: ResearchArticleMeta[] = [
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-1-sequenze-di-gioco",
    chapterNumber: 1,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 1",
    shortTitle: "Parte 1: Introduzione & Sequenze di Gioco",
    title:
      "Rugby Sevens — Parte 1: Introduzione e Sequenze di Gioco",
    subtitle:
      "Tempo totale, tempo effettivo, rapporto Work : Rest, distribuzione delle durate e delle pause di recupero e confronto prestativo contro 8 Nazionali europee su 6 anni di attività internazionale.",
    excerpt:
      "Primo capitolo della collana scientifica in 10 parti di Riccardo Di Maio (RDM, 2021): basi del modello di prestazione, tempi di gara, Work : Rest e profilazione per avversario su oltre 100 match.",
    readTime: "10 min di lettura · 8 grafici interattivi",
    chartCount: 8,
    tags: ["Rugby Sevens", "Sequenze di Gioco", "Work : Rest", "Dataset 2014–2020"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-2-distanza",
    chapterNumber: 2,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 2",
    shortTitle: "Parte 2: La Distanza Percorsa",
    title:
      "Rugby Sevens — Parte 2: La Distanza Percorsa e la Relazione con Tempo, Ruoli e Sequenze",
    subtitle:
      "Volume totale e relativo al minuto (tempo totale vs effettivo), confronto Forwards vs Backs e tornei ufficiali, linearità individuale su 24 gare e indipendenza della distanza dall'alta intensità.",
    excerpt:
      "Secondo capitolo: la distanza come contenitore del lavoro di gara (1673 m medi, 177 m/min effettivi), correlazioni tempo-distanza, profili individuali su 24 partite e indipendenza da >20 W e >16 km/h.",
    readTime: "11 min di lettura · 10 grafici interattivi",
    chartCount: 10,
    tags: ["Distanza", "m/min Effettivi", "Forwards vs Backs", "Correlazioni"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-3-potenza-metabolica",
    chapterNumber: 3,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 3",
    shortTitle: "Parte 3: La Potenza Metabolica",
    title:
      "Rugby Sevens — Parte 3: La Potenza Metabolica e l'Impatto delle Sequenze Lunghe",
    subtitle:
      "Fondamenti del modello di Di Prampero (2011), valori medi in partita, nel gioco effettivo e nel recupero, differenze tra ruoli, crollo lineare con l'accumulo di sequenze >40″ (R = -0,96) e andamento nei tornei.",
    excerpt:
      "Terzo capitolo: integrazione di velocità e accelerazioni tramite la Potenza Metabolica (10,5 W match, 17,3 W effettivi), forte correlazione inversa con le sequenze prolungate e stabilità lungo i 6 match di torneo.",
    readTime: "10 min di lettura · 8 grafici interattivi",
    chartCount: 8,
    tags: ["Potenza Metabolica", "Di Prampero", "Sequenze >40″", "Tornei 6 Match"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-4-accelerazioni-decelerazioni-intense",
    chapterNumber: 4,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 4",
    shortTitle: "Parte 4: Accelerazioni e Decelerazioni Intense",
    title:
      "Rugby Sevens — Parte 4: Accelerazioni e Decelerazioni Intense Dipendenti dalla Velocità",
    subtitle:
      "Superamento delle soglie assolute fisse (2,5 m/s²), soglie relative alla velocità istantanea (>50% e >75% max), profilazione individuale su 32 match e tenuta costante lungo 12 tornei internazionali.",
    excerpt:
      "Quarto capitolo: perché le soglie fisse sono metodologicamente errate, incidenza reale (27% Acc. Int. e 26% Dec. Int. nel gioco effettivo), forte impronta neuromuscolare individuale e stabilità su 12 tornei.",
    readTime: "10 min di lettura · 7 grafici interattivi",
    chartCount: 7,
    tags: ["Accelerazioni Intense", "Decelerazioni", "Soglie >50% / >75%", "12 Tornei"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-5-velocita",
    chapterNumber: 5,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 5",
    shortTitle: "Parte 5: Analisi della Velocità",
    title:
      "Rugby Sevens — Parte 5: Analisi della Velocità, Soglie di High Speed Running e Picchi di Sprint",
    subtitle:
      "Tempo e distanza nelle 6 zone di velocità, densità sopra 16 e 20 km/h, distribuzione su 634 rilevazioni, profilazione di 12 giocatori, incrocio con accelerazioni/potenza e picchi >28 e >30 km/h.",
    excerpt:
      "Quinto capitolo: 6 fasce di velocità tra tempo e metri, correlazione forte tra >16 e >20 km/h (R = 0,80), distribuzione su 634 rilevazioni, cosa definisce davvero uno sprint e picchi massimi >28 e >30 km/h.",
    readTime: "13 min di lettura · 13 grafici interattivi",
    chartCount: 13,
    tags: ["Velocità", "High Speed Running", "Picchi >30 km/h", "634 Rilevazioni"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-6-azioni-intense",
    chapterNumber: 6,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 6",
    shortTitle: "Parte 6: Azioni Intense",
    title:
      "Rugby Sevens — Parte 6: Azioni Intense (>20 W e >35 W), Profili per Ruolo e Reiterazioni Metaboliche",
    subtitle:
      "Volume, densità e durata delle azioni >20 W e >35 W, peso dell'alta velocità (51%), dashboard multiparametrica di 12 giocatori per ruolo, reiterazioni con recupero <5″ e bilancio energetico in Joule.",
    excerpt:
      "Sesto capitolo: 44 azioni intense a partita (~6/min), 82% tra 20–35 W e 18% >35 W, profili di 12 giocatori per ruolo specifico, reiterazioni senza recupero (51%) e modello energetico completo in Joule.",
    readTime: "14 min di lettura · 12 visualizzazioni & tabelle",
    chartCount: 12,
    tags: ["Azioni Intense >20 W", "Soglia >35 W", "Reiterazioni <5″", "Bilancio Joule"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-7-recupero",
    chapterNumber: 7,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 7",
    shortTitle: "Parte 7: Analisi del Recupero",
    title:
      "Rugby Sevens — Parte 7: Analisi del Recupero, Fasce a Bassa Potenza e Dinamiche Intra-Gara",
    subtitle:
      "Distribuzione del rapporto Work : Rest (1 : 1,1), recuperi passivi 0–5 W >40″ (appena 5 per match), fasce <20 W sul tempo totale (794 s) e quota a bassa potenza nel gioco effettivo (295 s, 68%).",
    excerpt:
      "Settimo capitolo: anatomia del recupero metabolico sotto i 20 W, scarsità dei recuperi passivi lunghi (5 a gara), confronto tra no-play time (499 s) e bassa potenza intra-gara (68% del tempo effettivo).",
    readTime: "7 min di lettura · 4 grafici interattivi",
    chartCount: 4,
    tags: ["Recupero", "Work : Rest", "Bassa Potenza <20 W", "Dinamiche Intra-Gara"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-8-cambi-di-direzione",
    chapterNumber: 8,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 8",
    shortTitle: "Parte 8: Cambi di Direzione",
    title:
      "Rugby Sevens — Parte 8: Cambi di Direzione, Carico Neuromuscolare e Specificità degli Angoli",
    subtitle:
      "Distinzione tra CoD >30° totali (237/match, 14/min) e CoD intensi >20 W (38/match, 1 ogni 12 s effettivi), con focus sugli angoli chiusi 135°–180° (solo 4 su 38, ~10%) e limiti delle shuttle run.",
    excerpt:
      "Ottavo capitolo: volume e densità neuromuscolare dei cambi di direzione (38 intensi/match, 1 ogni 12 s) e perché solo il 10% avviene tra 135° e 180°, rendendo insufficienti le sole navette a 180°.",
    readTime: "6 min di lettura · 2 grafici interattivi",
    chartCount: 2,
    tags: ["Cambi di Direzione", "CoD >20 W", "Angoli 135°–180°", "Carico Neuromuscolare"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-9-possesso-e-risultato",
    chapterNumber: 9,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 9",
    shortTitle: "Parte 9: Possesso e Risultato",
    title:
      "Rugby Sevens — Parte 9: Possesso Palla, Risultato Sportivo e Indipendenza dell'Output GPS",
    subtitle:
      "90 tempi di gara e 532 possessi analizzati (Italia vs Avversari), relazione possesso-punti (R = 0,59 vs R = 0,10 diff. punti) e totale indipendenza di tutti i parametri GPS sia dal possesso sia dal risultato (R ≈ 0).",
    excerpt:
      "Nono capitolo: 532 possessi analizzati, possesso medio nelle vittorie (58%) vs sconfitte (35%) e dimostrazione empirica dell'assenza di correlazione (R ≈ 0) tra parametri GPS, possesso palla e risultato finale.",
    readTime: "10 min di lettura · 6 pannelli & scatter",
    chartCount: 6,
    tags: ["Possesso Palla", "Match Analysis", "Indipendenza GPS", "90 Tempi"],
  },
  {
    ...SHARED_META,
    slug: "rugby-sevens-modello-di-prestazione-parte-10-union-vs-sevens-e-conclusioni",
    chapterNumber: 10,
    badge: "RICERCA RDM // OSPITATA DA MOV3 — PARTE 10",
    shortTitle: "Parte 10: Union vs Sevens & Conclusioni",
    title:
      "Rugby Sevens — Parte 10: Confronto con il Rugby a 15 (Union) e Sintesi Finale del Modello di Prestazione",
    subtitle:
      "Confronto diretto con il massimo campionato italiano di Rugby a 15 (+75% distanza in +12% tempo, +97% azioni >20 W, +283%/+367% densità alta velocità, 60 contatti/torneo) e Master Dashboard conclusiva dei 10 capitoli.",
    excerpt:
      "Decimo e ultimo capitolo: gap prestazionale tra Rugby Union e torneo Sevens su distanza, potenza metabolica, Work : Rest (1:2,8 vs 1:1,1), velocità (+367%) e contatti, più la sintesi operativa finale dell'opera.",
    readTime: "13 min di lettura · 5 grafici + Master Dashboard",
    chartCount: 5,
    tags: ["Union vs Sevens", "Conclusioni Modello", "Master Dashboard", "Sintesi 10 Capitoli"],
  },
];

export interface ResearchCollection {
  id: string;
  collectionSlug: string;
  badge: string;
  sportCategory: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  author: string;
  authorName: string;
  cardAuthorLine?: string;
  authorBrand: string;
  authorLogo: string;
  authorRoleInMov3: string;
  year: string;
  hostedBy: string;
  hostedLabel: string;
  datasetSummary: string;
  datasetBadges: string[];
  kpiStats: { label: string; value: string }[];
  executiveSummary: string;
  methodologicalIntro: string;
  topicsOverview: string[];
  chapterSlugs: string[];
}

export const researchCollections: ResearchCollection[] = [
  {
    id: "rdm-rugby-sevens-2021",
    collectionSlug: "rugby-sevens-modello-di-prestazione",
    badge: "MONOGRAFIA SCIENTIFICA // 10 CAPITOLI INTERATTIVI",
    sportCategory: "RUGBY SEVENS",
    title: "Rugby Sevens — Studio del Modello di Prestazione",
    shortTitle: "Rugby Sevens — Modello di Prestazione",
    subtitle:
      "Indagine longitudinale completa sul modello prestativo del Rugby Sevens internazionale europeo: dalle sequenze di gioco ai profili metabolici, cinematici, neuromuscolari, tattici e al confronto con il Rugby a 15.",
    author: "Riccardo Di Maio (RDM)",
    authorName: "Riccardo Di Maio",
    authorBrand: "RDM",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
    year: "2021",
    hostedBy: "MOV3 Academy",
    hostedLabel: "Ospitato e reso disponibile su piattaforma didattica MOV3 Academy",
    datasetSummary:
      "Dataset proprietario RDM: 6 anni di attività internazionale europea Rugby Sevens (2014–2020), oltre 100 match monitorati e circa 1.200 sequenze di gioco analizzate.",
    datasetBadges: [
      "2014–2020 (6 anni)",
      ">100 Match Internazionali",
      "~1.200 Sequenze",
      "10 Capitoli Interattivi",
    ],
    kpiStats: [
      { value: "6 Anni", label: "2014–2020 Attività Europea" },
      { value: ">100", label: "Match Internazionali Monitorati" },
      { value: "~1.200", label: "Sequenze di Gioco Analizzate" },
      { value: "10", label: "Capitoli Monografici Completi" },
      { value: "60+", label: "Grafici & Tabelle Interattive" },
    ],
    executiveSummary:
      "Ricerca longitudinale condotta su 6 anni di attività internazionale europea (2014–2020, oltre 100 gare monitorate e circa 1.200 sequenze): dalla struttura temporale delle sequenze di gioco fino ai profili di distanza, potenza metabolica, accelerazioni velocità-dipendenti, alta velocità, azioni intense reiterate, recupero, cambi di direzione, possesso palla e confronto diretto con il Rugby a 15.",
    methodologicalIntro:
      "Questa monografia raccoglie in 10 capitoli navigabili l'intero studio originale di Riccardo Di Maio (RDM, 2021) sul modello di prestazione del Rugby Sevens. Ogni capitolo integra la trattazione scientifica con grafici interattivi nativi, correlazioni statistiche e sintesi operative pensate per preparatori atletici, sport scientist, fisioterapisti e staff tecnici.",
    topicsOverview: [
      "1. Sequenze di gioco",
      "2. Distanza",
      "3. Potenza Metabolica",
      "4. Accelerazioni Intense",
      "5. Velocità",
      "6. Azioni Intense & Reiterazioni",
      "7. Recupero",
      "8. Cambi di direzione",
      "9. Possesso e risultato",
      "10. Union vs Sevens & Conclusioni",
    ],
    chapterSlugs: researchArticles.map((a) => a.slug),
  },
];

export function getResearchCollectionBySlug(
  slug: string
): ResearchCollection | undefined {
  return researchCollections.find((c) => c.collectionSlug === slug);
}

export function getCollectionArticles(
  collection: ResearchCollection
): ResearchArticleMeta[] {
  return collection.chapterSlugs
    .map((s) => getResearchArticleBySlug(s))
    .filter((a): a is ResearchArticleMeta => Boolean(a));
}

export interface StandaloneResearchArticle {
  id: string;
  slug: string;
  brand?: "MOV3" | "RDM";
  categoryBadge: string;
  formatLabel: string;
  badge: string;
  breadcrumbTitle: string;
  title: string;
  subtitle: string;
  excerpt: string;
  authorName: string;
  cardAuthorLine?: string;
  authorBrand: string;
  authorLogo: string;
  authorRoleInMov3: string;
  originalYear: string;
  hostedBy: string;
  publishedOnPlatformLabel: string;
  datasetSummary: string;
  pills: string[];
  readTime: string;
  chartCount: number;
}

export const standaloneResearchArticles: StandaloneResearchArticle[] = [
  {
    id: "rdm-tennis-atp-superfici-2026",
    slug: "tennis-atp-firma-biomeccanica-superfici-cemento-terra-erba",
    brand: "MOV3",
    categoryBadge: "TENNIS ATP // GPS & TELEMETRIA IMU 3D",
    formatLabel: "Ricerca MOV3",
    badge: "RICERCA MOV3 // PERFORMANCE LAB — 2026",
    breadcrumbTitle: "Superfici nel Tennis ATP",
    title:
      "Cemento, Terra Rossa ed Erba nel Tennis ATP: La Firma Biomeccanica delle Superfici tra GPS e IMU 3D",
    subtitle:
      "Caso studio longitudinale su 62 match ufficiali nel circuito ATP: come l'attrito del terreno e la durata degli scambi rimodulano densità metabolica, impatti eccentrici >1,5 g e volumi cumulativi lasciando invariate le costanti strutturali del gioco.",
    excerpt:
      "Caso studio longitudinale su 62 match ufficiali ATP (35 Hard, 20 Clay, 7 Grass Slam) con GPS + IMU 3D: densità metabolica max su Terra (5,08 m/min HML), picco meccanico >1,5 g su Cemento (25,4% TL High), volumi max su Erba (3.676 AU) e le 2 invarianti competitive.",
    authorName: "MOV3 Project S.r.l. — Direzione Scientifica",
    authorBrand: "MOV3",
    authorLogo: "/images/logo-circle.svg",
    authorRoleInMov3:
      "Direzione Scientifica & Performance Lab — MOV3 Project S.r.l.",
    originalYear: "2026",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Pubblicazione ufficiale MOV3 Project S.r.l. — MOV3 Academy",
    datasetSummary:
      "Dataset proprietario MOV3 Project S.r.l. (2026): Caso Studio Longitudinale su Atleta Pro — Circuito ATP lungo 62 match ufficiali monitorati con IMU triassiale 3D (35 Hard, 20 Clay, 7 Grass Slam 3 su 5), di cui 55 match outdoor con copertura GPS valida (196–246 sessioni stagionali complessive).",
    pills: [
      "62 Match Ufficiali ATP",
      "Hard vs Clay vs Grass",
      "4 Grafici Interattivi",
    ],
    readTime: "13 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "mov3-tennis-atp-acwr-scudo-cronico-2026",
    slug: "tennis-atp-acwr-scudo-cronico-deplezione-competitiva-tornei",
    brand: "MOV3",
    categoryBadge: "TENNIS ATP // WORKLOAD & ACWR 3D",
    formatLabel: "Ricerca MOV3",
    badge: "RICERCA MOV3 // PERFORMANCE LAB — 2026",
    breadcrumbTitle: "ACWR & Scudo Cronico nel Tennis ATP",
    title:
      'ACWR e "Scudo Cronico" nel Tennis ATP: Perché 22.000 AU Possono Essere Sostenibili e 15.000 AU Portare al Sovraccarico',
    subtitle:
      "Analisi longitudinale continua su 85 settimane e 440 sessioni nel circuito ATP: architettura ibrida anti-missing data, amplificazione delle decelerazioni intense e gestione del micro-tapering tra titoli e Slam.",
    excerpt:
      "Analisi longitudinale MOV3 su 85 settimane e 440 sessioni (257 sensore IMU 3D + 183 ricostruzioni stratificate): come una base cronica ≥13.500 AU/sett protegge da picchi di 22.009 AU mentre l'erosione <10.500 AU innesca spike DecHI 1,80–1,94.",
    authorName: "MOV3 Project S.r.l. — Direzione Scientifica",
    authorBrand: "MOV3",
    authorLogo: "/images/logo-circle.svg",
    authorRoleInMov3:
      "Direzione Scientifica & Performance Lab — MOV3 Project S.r.l.",
    originalYear: "2026",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Pubblicazione ufficiale MOV3 Project S.r.l. — MOV3 Academy",
    datasetSummary:
      "Dataset proprietario MOV3 Project S.r.l. (2026): Caso Studio Longitudinale su Giocatore Professionista Circuito ATP — 440 sessioni lungo 85 settimane consecutive (257 acquisite con sensore IMU 3D [58,4%] + 183 ricostruite via MOV3 Continuity Engine [41,6%]; 81 sett. attive, media 11.953 ± 4.494 AU/sett).",
    pills: [
      "440 Sessioni · 85 Settimane",
      "6 Finestre Torneo ATP",
      "4 Grafici Interattivi",
    ],
    readTime: "14 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "mov3-tennis-atp-missing-data-imputazione-2026",
    slug: "tennis-atp-missing-data-modello-imputazione-stratificato-acwr",
    brand: "MOV3",
    categoryBadge: "TENNIS ATP // DATA SCIENCE & CONTINUITY",
    formatLabel: "Ricerca MOV3",
    badge: "RICERCA MOV3 // DATA SCIENCE LAB — 2026",
    breadcrumbTitle: "Missing Data & Continuità Telemetrica ATP",
    title:
      'Il Problema dei "Missing Data" nel Tennis ATP: Perché i Buchi di Telemetria Falsano l\'ACWR nel 55,5% dei Giorni (e Come Risolverli)',
    subtitle:
      "Validazione incrociata Leave-One-Out su 245 sessioni reali e 564 giorni nel circuito ATP: errore critico dello zero-filling (-45,4% sulla base cronica) e superiorità del modello di imputazione individualizzato stratificato per tipologia di seduta.",
    excerpt:
      "Validazione Leave-One-Out (n = 245) su 564 giorni ATP: lo zero-filling falsa l'ACWR nel 55,5% della stagione (-45,4% base cronica); il modello stratificato MOV3 raggiunge r = 0,952 (TL) e r = 0,943 (DecHI, bias match +0,1).",
    authorName: "MOV3 Project S.r.l. — Direzione Scientifica",
    authorBrand: "MOV3",
    authorLogo: "/images/logo-circle.svg",
    authorRoleInMov3:
      "Direzione Scientifica & Data Science Lab — MOV3 Project S.r.l.",
    originalYear: "2026",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Pubblicazione ufficiale MOV3 Project S.r.l. — MOV3 Academy",
    datasetSummary:
      "Caso Studio Metodologico MOV3 Project S.r.l. (2026): 440 sessioni ATP lungo 564 giorni di monitoraggio continuo (257 acquisizioni sensore IMU/GPS + 183 ricostruzioni longitudinali) e validazione Leave-One-Out su 245 sessioni misurate.",
    pills: [
      "564 Giorni · 245 Test LOO",
      "r = 0,943 DecHI",
      "4 Grafici Interattivi",
    ],
    readTime: "13 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "mov3-carico-interno-vo2max-fc-hrv-review-2026",
    slug: "carico-interno-limiti-fc-vo2max-hrv-wearable-tennis-sport-intermittenti",
    brand: "MOV3",
    categoryBadge: "FISIOLOGIA & MONITORING // CRITICAL REVIEW",
    formatLabel: "Review Scientifica MOV3",
    badge: "CRITICAL REVIEW MOV3 // FISIOLOGIA & MONITORING — 2026",
    breadcrumbTitle: "Review Carico Interno: VO2max, FC & HRV",
    title:
      "I Falsi Miti del Carico Interno: Limiti Fisiologici di VO2max e Frequenza Cardiaca, e Verità Scientifica sull'HRV dei Wearable",
    subtitle:
      'Review critica della letteratura internazionale negli sport intermittenti e nel tennis: il "tetto" individuale del VO2max dopo 6–8 settimane di pre-season, il ritardo cinetico della FC e perché l\'HRV di anelli e bracciali fallisce senza continuità giornaliera e contesto neuromuscolare.',
    excerpt:
      "Critical Review MOV3 su 14 studi peer-reviewed: ereditarietà e tetto individuale del VO2max (6–8 sett.), inerzia cinetica della FC (τ ≈ 20–30 s) e requisito tassativo di continuità giornaliera per l'HRV PPG (r = −0,02 spot vs 7gg/60gg).",
    authorName: "MOV3 Project S.r.l. — Direzione Scientifica",
    authorBrand: "MOV3",
    authorLogo: "/images/logo-circle.svg",
    authorRoleInMov3:
      "Critical Review Scientifica MOV3 Project S.r.l. — Direzione Scientifica",
    originalYear: "2026",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Pubblicazione ufficiale MOV3 Project S.r.l. — MOV3 Academy",
    datasetSummary:
      "Critical Review Scientifica MOV3 Project S.r.l. — Direzione Scientifica (2026): sintesi critica di 14 studi peer-reviewed internazionali su VO2max, cinetica della Frequenza Cardiaca e HRV da wearable PPG nel tennis e negli sport intermittenti.",
    pills: [
      "Review Peer-Reviewed",
      "VO2max · FC · HRV PPG",
      "4 Grafici Interattivi",
    ],
    readTime: "14 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "mov3-tennis-atp-singolare-vs-doppio-2026",
    slug: "tennis-atp-confronto-biomeccanico-singolare-vs-doppio-gps-imu",
    brand: "MOV3",
    categoryBadge: "TENNIS ATP // SINGOLARE VS DOPPIO",
    formatLabel: "Ricerca MOV3",
    badge: "RICERCA MOV3 // PERFORMANCE LAB — 2026",
    breadcrumbTitle: "Singolare vs Doppio nel Tennis ATP",
    title:
      "Singolare vs Doppio nel Tennis ATP: Confronto Intra-Individuale GPS & IMU 3D e Strategie di Gestione del Doppio Impegno",
    subtitle:
      "Analisi biomeccanica sullo stesso giocatore Top-10 ATP e confronto con la letteratura internazionale: crollo del costo metabolico (-64% HML) e degli urti >1,5 g (-50%), shift posturale in fascia Medium (+20%) e preservazione della specificità neuromuscolare.",
    excerpt:
      "Confronto within-subject (59 Singolari vs 5 Doppi 100% sensore, Mann-Whitney U): −50,1% TL% High >1,5 g (p = 0,0003), −64,2% HML, −56,3% DecHI, +19,8% fascia Medium e preservazione di Imbalance e salti.",
    authorName: "MOV3 Project S.r.l. — Direzione Scientifica",
    authorBrand: "MOV3",
    authorLogo: "/images/logo-circle.svg",
    authorRoleInMov3:
      "Direzione Scientifica & Performance Lab — MOV3 Project S.r.l.",
    originalYear: "2026",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Pubblicazione ufficiale MOV3 Project S.r.l. — MOV3 Academy",
    datasetSummary:
      "Disegno Intra-Soggetto MOV3 Project S.r.l. (2026): Giocatore Top-10 Circuito ATP monitorato con GPS + IMU 3D in 59 Match Ufficiali di Singolare vs sotto-campione esplorativo di 5 Match Ufficiali di Doppio (100% sensore diretto, zero dati imputati, Mann-Whitney U; quadro cronometrico biennale 129 singolari e 31 doppi).",
    pills: [
      "Within-Subject ATP",
      "p = 0,0003 TL% High",
      "4 Grafici Interattivi",
    ],
    readTime: "14 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "mov3-tennis-atp-morfologia-accelerazioni-frenate-2026",
    slug: "tennis-atp-morfologia-accelerazioni-decelerazioni-punto-cieco-gps-imu",
    brand: "MOV3",
    categoryBadge: "TENNIS ATP // ACCELERAZIONI & BRAKING RFD",
    formatLabel: "Ricerca MOV3",
    badge: "RICERCA MOV3 // BIOMECHANICS LAB — 2026",
    breadcrumbTitle: "Accelerazioni & Frenate nel Tennis ATP",
    title:
      'Accelerare in 5,4 Metri, Frenare in 2,1: Morfologia degli Impulsi, Profilo Forza-Velocità e "Punto Cieco" del GPS nel Tennis ATP',
    subtitle:
      "Analisi su 57 match ufficiali ATP con sensori integrati GPS e IMU 3D: perché il tracciamento lineare 2D perde circa due terzi degli sforzi esplosivi, l'asimmetria spazio-temporale tra spinta concentrica e arresto eccentrico (< -3,5 m/s²) e il dominio delle partenze sotto i 16 km/h.",
    excerpt:
      "Analisi su 57 match ufficiali ATP (solo sensore diretto): punto cieco GPS 2D del 66–67,8% rispetto all'IMU 3D, frenata estrema in 1,12 s / 2,14 m vs spinta in 2,34 s / 5,39 m e 92,75% del lavoro >50% Amax sotto i 16 km/h.",
    authorName: "MOV3 Project S.r.l. — Direzione Scientifica",
    authorBrand: "MOV3",
    authorLogo: "/images/logo-circle.svg",
    authorRoleInMov3:
      "Direzione Scientifica & Performance Lab — MOV3 Project S.r.l.",
    originalYear: "2026",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Pubblicazione ufficiale MOV3 Project S.r.l. — MOV3 Academy",
    datasetSummary:
      "Caso Studio Biomeccanico Longitudinale MOV3 Project S.r.l. (2026): Giocatore Top-10 Circuito ATP (Stagioni 2025–2026), 100% sessioni sensore reali (57 Match Singolare IMU 3D, 50 Match Outdoor GPS, confrontati con 40 Drills Base, 74 Practice Torneo, 52 Practice Set e 5 Doppi).",
    pills: [
      "57 Match Sensore ATP",
      "1,12 s Frenata vs 2,34 s Spinta",
      "4 Grafici Interattivi",
    ],
    readTime: "15 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "rdm-scherma-fioretto-semg-2019",
    slug: "scherma-fioretto-analisi-neuromuscolare-semg-assalto-vs-esercizi-a-secco",
    brand: "RDM",
    categoryBadge: "SCHERMA OLIMPICA // sEMG · PEDANA · GPS",
    formatLabel: "Studio Sperimentale",
    badge: "RICERCA RDM × FRASCATI SCHERMA // OSPITATA DA MOV3 — 2019",
    breadcrumbTitle: "Fioretto: Assalto vs Esercizi a Secco",
    title:
      "Il Fioretto tra Pedana ed Esercizi a Secco: Perché l'Assenza del Fattore Cognitivo Cambia il Reclutamento Neuromuscolare",
    subtitle:
      "Analisi integrata sEMG a 6 canali, calibrazione potenza-EMG e pedana di forza nel fioretto d'élite: confronto biomeccanico tra assalto reale, affondi ed arretramenti a secco o con vincolo elastico e salti esplosivi classici.",
    excerpt:
      "Studio sperimentale su 41 assalti con sEMG indossabile a 6 canali, pedana di forza e calibrazione GPS-EMG (R² = 0,994): ribaltamento Posteriore/Anteriore tra pedana reale, lavoro a secco, elastici e CMJ orizzontale.",
    authorName:
      "Riccardo Di Maio, Roberto Colli, Luigi Lucarini, Simone Giella, Pierpaolo Polino, Giulio Rubini, Valentina Di Costanzo",
    cardAuthorLine: "Di Maio R., Colli R., Rubini G. et al. (2019)",
    authorBrand: "RDM · Frascati Scherma",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3:
      "In collaborazione con Frascati Scherma (2019) · Ospitato su MOV3 Academy",
    originalYear: "2019",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
    datasetSummary:
      "Studio sperimentale condotto in collaborazione con Frascati Scherma (2019): Fiorettista d'Élite Nazionale (guardia mancina: Arto Posteriore = Destro, Arto Anteriore = Sinistro) monitorata con sEMG indossabile a 6 canali (Q, H, G bilaterali), pedana di forza e calibrazione GPS–sEMG (41 assalti).",
    pills: [
      "41 Assalti · sEMG 6 Canali",
      "R² = 0,994 Calibrazione",
      "4 Grafici Interattivi",
    ],
    readTime: "14 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "rdm-rpe-intra-individuale-2021",
    slug: "rpe-carico-esterno-analisi-individuale-sport-di-squadra",
    categoryBadge: "SPORT DI SQUADRA // METODOLOGIA",
    formatLabel: "Articolo Scientifico",
    badge: "RICERCA RDM // OSPITATA DA MOV3 — ARTICOLO SCIENTIFICO",
    breadcrumbTitle: "RPE & Analisi Intra-Individuale",
    title:
      "Oltre la Media di Squadra: Perché l'RPE Funziona Solo su Base Intra-Individuale",
    subtitle:
      "Analisi empirica su 87 rilevazioni GPS e percezione dello sforzo (CR-10): bias di ancoraggio soggettivo, fallimento delle correlazioni di gruppo e profilazione della sensibilità individuale agli stimoli meccanici.",
    excerpt:
      "Dimostrazione empirica su 87 osservazioni GPS+RPE in 24 sessioni collettive: perché la media RPE di squadra cancella segnali opposti (r = 0,09) e come lo Z-Score intra-individuale restituisce pieno valore diagnostico.",
    authorName: "Riccardo Di Maio",
    authorBrand: "RDM",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
    originalYear: "2021",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
    datasetSummary:
      "Dataset proprietario RDM: 87 rilevazioni individuali accoppiate (GPS + RPE CR-10) su 24 sessioni di allenamento collettivo (35–93 min) e 25 atleti di sport di squadra ad alta intensità intermittente.",
    pills: [
      "87 Osservazioni GPS+RPE",
      "24 Sessioni",
      "4 Grafici Interattivi",
    ],
    readTime: "11 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "rdm-player-load-vs-volume-accelerativo-2024",
    slug: "player-load-vs-volume-accelerativo-sport-di-squadra",
    categoryBadge: "SPORT DI SQUADRA // TELEMETRIA IMU",
    formatLabel: "Articolo Scientifico",
    badge: "RICERCA RDM // OSPITATA DA MOV3 — ARTICOLO SCIENTIFICO",
    breadcrumbTitle: "Player Load vs Volume Accelerativo",
    title:
      "Player Load vs Volume Accelerativo: Perché Due Indici Inerziali Raccontano Due Partite Diverse",
    subtitle:
      "Analisi fisico-matematica ed empirica tra algoritmi basati sul Jerk triassiale e volume accelerativo integrato nel confronto tra Gara Ufficiale, Allenamento Tipo 1 e Allenamento Tipo 2.",
    excerpt:
      "Confronto fisico-matematico ed empirico tra Player Load (Jerk triassiale, SD 17%, -20%..+30%) e Volume Accelerativo integrato (-9%..+14%) su 6 archetipi funzionali tra Gara Ufficiale, Allenamento Tipo 1 e Allenamento Tipo 2.",
    authorName: "Riccardo Di Maio",
    authorBrand: "RDM",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
    originalYear: "2024",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
    datasetSummary:
      "Dataset proprietario RDM (2024): analisi telemetrica IMU triassiale su 6 archetipi locomotori funzionali (P1–P6) nel confronto tra Gara Ufficiale, Allenamento Tipo 1 e Allenamento Tipo 2 negli sport di squadra.",
    pills: [
      "Match vs Allenamento Tipo 1 & 2",
      "6 Archetipi Funzionali",
      "4 Grafici Interattivi",
    ],
    readTime: "12 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "rdm-spinta-contrasto-vs-instabilita-2018",
    slug: "spinta-contrasto-reale-vs-instabilita-vincolata-emg-baropodometria-imu",
    categoryBadge: "BIOMECCANICA // sEMG · BAROPODOMETRIA · IMU",
    formatLabel: "Articolo Scientifico",
    badge: "RICERCA RDM // OSPITATA DA MOV3 — ARTICOLO SCIENTIFICO",
    breadcrumbTitle: "Spinta Reale vs Instabilità Vincolata",
    title:
      "Spinta in Contrasto Reale vs Instabilità Vincolata: Analisi Sincronizzata sEMG, Pressioni Plantari e Accelerometria Triassiale",
    subtitle:
      "Confronto biomeccanico multi-sensore tra azione di spinta contro opposizione reale e training di spinta con corde instabili: cinetica degli appoggi, traslazione del picco di forza e reclutamento neuromuscolare della catena estensoria.",
    excerpt:
      "Acquisizione sincronizzata sEMG (VM, RF, GL, GM), baropodometria dinamica PEDAR (+25,4% forza cumulata su 9 s) e IMU 3D tra contrasto reale e instabilità vincolata su corde (RDM, 2018 — Progetto di Ricerca Scuola dello Sport).",
    authorName: "Riccardo Di Maio",
    authorBrand: "RDM",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
    originalYear: "2018",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
    datasetSummary:
      "Studio sperimentale originale RDM (2018 — Progetto di Ricerca Scuola dello Sport): acquisizione biomeccanica sincronizzata con elettromiografia di superficie (sEMG su 4 distretti), baropodometria dinamica in-shoe (PEDAR) e accelerometria triassiale IMU negli sport di squadra e di contatto.",
    pills: [
      "3 Sensori Sincronizzati",
      "sEMG + PEDAR + IMU 3D",
      "4 Grafici Interattivi",
    ],
    readTime: "11 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
  {
    id: "rdm-wellness-triage-sottoscale-2021",
    slug: "wellness-triage-mattutino-sottoscale-zscore-sport-di-squadra",
    categoryBadge: "SPORT DI SQUADRA // MONITORING & READINESS",
    formatLabel: "Articolo Scientifico",
    badge: "RICERCA RDM // OSPITATA DA MOV3 — ARTICOLO SCIENTIFICO",
    breadcrumbTitle: "Triage Wellness & Sottoscale Individuali",
    title:
      "Oltre il Punteggio Totale: Perché il Triage Wellness Funziona Solo Scomponendo le Sottoscale su Base Individuale",
    subtitle:
      "Analisi su 253 rilevazioni mattutine in 5 microcicli intensivi: effetto soffitto degli item motivazionali, sensibilità selettiva di condizione muscolare ed energia, paradosso del sonno d'ingresso e legame intra-individuale con l'RPE.",
    excerpt:
      "Analisi su 253 screening Wellness mattutini e 196 accoppiamenti RPE in 5 microcicli intensivi: Body Condition (40,7%) ed Energia (21,2%) spiegano il 61,9% del calo, crollo sonno ≤6 h dal 25,3% al 3,8% e Z-score intra-atleta r = -0,24.",
    authorName: "Riccardo Di Maio",
    authorBrand: "RDM",
    authorLogo: "/images/authors/logo-rdm.png",
    authorRoleInMov3: "Riccardo Di Maio — Direttore Scientifico MOV3",
    originalYear: "2021",
    hostedBy: "MOV3 Academy",
    publishedOnPlatformLabel:
      "Ospitato e reso disponibile nella libreria didattica MOV3 Academy",
    datasetSummary:
      "Dataset proprietario RDM (2021): 253 screening Wellness mattutini completi (6 sottoscale 1–5 + ore di sonno) e 196 accoppiamenti giornalieri con l'RPE di seduta raccolti lungo 5 microcicli collegiali intensivi negli sport di squadra.",
    pills: [
      "253 Rilevazioni Wellness",
      "5 Microcicli Intensivi",
      "4 Grafici Interattivi",
    ],
    readTime: "12 min di lettura · 4 grafici interattivi",
    chartCount: 4,
  },
];

export function getStandaloneResearchBySlug(
  slug: string
): StandaloneResearchArticle | undefined {
  return standaloneResearchArticles.find((a) => a.slug === slug);
}

export function getResearchArticleBySlug(
  slug: string
): ResearchArticleMeta | undefined {
  return researchArticles.find((a) => a.slug === slug);
}

export function getAdjacentChapters(chapterNumber: number) {
  const prev = RUGBY_7S_SERIES.find(
    (c) => c.number === chapterNumber - 1 && c.status === "published" && c.slug
  );
  const next = RUGBY_7S_SERIES.find(
    (c) => c.number === chapterNumber + 1 && c.status === "published" && c.slug
  );
  const nextUpcoming =
    !next
      ? RUGBY_7S_SERIES.find((c) => c.number === chapterNumber + 1)
      : undefined;
  return { prev, next, nextUpcoming };
}
