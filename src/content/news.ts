/**
 * ============================================================================
 * MOV3 NEWS & MEDIA — Architettura Contenuti File-Based (Zero-CMS)
 * ============================================================================
 * Come aggiungere una nuova news, foto dal campo o video di un corso:
 * 1. Salva la foto (.webp/.jpg/.png) o il video (.mp4) nella cartella:
 *    `public/media/news/`
 * 2. Aggiungi un nuovo oggetto in cima all'array `newsItems` qui sotto:
 *    - `mediaType`: "image" | "video" | "youtube"
 *    - `mediaSrc`: percorso locale (es. "/media/news/raduno-roma.webp" o
 *      "/media/news/workshop-clip.mp4") oppure URL embed YouTube
 *      (es. "https://www.youtube.com/embed/VIDEO_ID"). Lascia "" se vuoi
 *      mostrare la cover tecnica automatica MOV3.
 *    - `poster`: (opzionale, solo per video .mp4) anteprima immagine locale.
 *    - `mediaBadge`: (opzionale) etichetta tecnica sovrapposta (es. "VIDEO SUL CAMPO").
 *    - `mediaOrientation`: (opzionale) "portrait" (9:16 Reel) | "landscape" (16:9).
 * 3. Scegli `tag`: "Sul Campo" | "Corsi & Formazione" | "Tecnologia" | "Eventi".
 * ============================================================================
 */

export type NewsTag =
  | "Sul Campo"
  | "Corsi & Formazione"
  | "Tecnologia"
  | "Eventi";

export type NewsMediaType = "image" | "video" | "youtube";

export interface NewsItem {
  id: string;
  code: string;
  tag: NewsTag;
  date: string;
  title: string;
  excerpt: string;
  mediaType: NewsMediaType;
  mediaSrc: string;
  poster?: string;
  mediaBadge?: string;
  mediaOrientation?: "portrait" | "landscape";
  location?: string;
  linkUrl?: string;
  linkLabel?: string;
  isExternalLink?: boolean;
}

export const newsItems: NewsItem[] = [
  {
    id: "batteria-completa-m0v3-tennis-test-video",
    code: "VID-01",
    tag: "Sul Campo",
    date: "Dicembre 2026",
    title:
      "Sul Campo: Esecuzione Batteria Completa M0V3 & M0V3 Tennis Test",
    excerpt:
      "Dalla profilazione neuromuscolare e distrettuale con laboratorio mobile VALD fino alle prove dinamiche in campo vivo (R.A.A. Sprint 8×15m e M0V3 Test 6 Round + 7 CMJ Live) monitorate con sensoristica IMU 1000 Hz e GPS 50 Hz.",
    mediaType: "video",
    mediaSrc: "/media/news/batteria-test-completa-mov3.mp4",
    mediaBadge: "VIDEO SUL CAMPO",
    mediaOrientation: "portrait",
    location: "Laboratorio Mobile · Campo Vivo",
    linkUrl: "/ecosistema",
    linkLabel: "Scopri i 10 Moduli di Valutazione",
    isExternalLink: false,
  },
  {
    id: "lancio-m0v3-analytics-cloud",
    code: "LOG-01",
    tag: "Tecnologia",
    date: "2026 · Release Attiva",
    title: "Online la piattaforma cloud M0V3 Analytics",
    excerpt:
      "È operativa la web-app proprietaria M0V3 Analytics con architettura IMU-First (1000 Hz + GPS 50 Hz), 7 macro-aree integrate, Batteria M0V3 (LSI 0–100%), gestione clinica RTP con Tetto 70% e controllo qualità automatizzato M0V3 Sentinel.",
    mediaType: "image",
    mediaSrc: "",
    location: "Cloud · Web-App",
    linkUrl: "https://mov3-analytics.streamlit.app/",
    linkLabel: "Apri M0V3 Analytics Live",
    isExternalLink: true,
  },
  {
    id: "laboratorio-mobile-m0v3-365",
    code: "LOG-02",
    tag: "Sul Campo",
    date: "2026 · Operatività 365 gg",
    title:
      "Laboratorio Mobile M0V3: Valutazione Funzionale 365 giorni direttamente sul campo",
    excerpt:
      "Operatività completa Outdoor e Indoor presso circoli, club e academy con strumentazione VALD (ForceDecks, NordBord, DynaMo), Synapse e sensoristica IMU 1000 Hz + GPS 50 Hz per protocolli verticali dedicati a sport individuali e di squadra.",
    mediaType: "image",
    mediaSrc: "",
    location: "Italia & Europa · On-Site",
    linkUrl: "/ecosistema",
    linkLabel: "Esplora i Protocolli",
    isExternalLink: false,
  },
  {
    id: "formazione-applicata-partnership-stagionali",
    code: "LOG-03",
    tag: "Corsi & Formazione",
    date: "2026 · Stagione Sportiva",
    title:
      "Avvio programmi di Formazione Applicata e Partnership Stagionali per Club e Academy",
    excerpt:
      "Aperte le richieste per workshop tecnici su misura dedicati a staff atletici e sanitari e per i percorsi annuali M0V3 Season Partner con tre verifiche longitudinali (Pre, Mid, End Season).",
    mediaType: "image",
    mediaSrc: "",
    location: "Roma & Club Partner",
    linkUrl: "/contatti",
    linkLabel: "Richiedi Informazioni",
    isExternalLink: false,
  },
];
