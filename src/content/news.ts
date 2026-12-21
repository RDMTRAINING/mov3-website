/**
 * ============================================================================
 * MOV3 NEWS & MEDIA — Architettura Contenuti File-Based (Zero-CMS)
 * ============================================================================
 * Come aggiungere una nuova news, foto dal campo o video di un corso:
 * 1. Salva le foto (.webp/.jpg/.png) in `public/images/news/<slug>/` oppure
 *    i video (.mp4) in `public/media/news/`.
 * 2. Aggiungi un nuovo oggetto in cima all'array `newsItems` qui sotto:
 *    - `mediaType`: "image" | "video" | "youtube"
 *    - `mediaSrc`: percorso locale oppure URL embed YouTube.
 *    - `gallery`: (opzionale) array di immagini cliccabili in Lightbox zoom.
 *    - `callout`: (opzionale) box evidenziato a fine articolo (es. prossime tappe).
 * 3. Scegli `tag`: "Sul Campo" | "Corsi & Formazione" | "Tecnologia" | "Eventi".
 * ============================================================================
 */

export type NewsTag =
  | "Sul Campo"
  | "Corsi & Formazione"
  | "Tecnologia"
  | "Eventi";

export type NewsMediaType = "image" | "video" | "youtube";

export interface NewsGalleryImage {
  src: string;
  caption: string;
  fit: "cover" | "contain";
}

export interface NewsCallout {
  badge: string;
  title: string;
  text: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface NewsItem {
  id: string;
  code: string;
  tag: NewsTag;
  categoryLabel?: string;
  date: string;
  title: string;
  excerpt: string;
  featured?: boolean;
  bodyParagraphs?: string[];
  programHighlights?: string[];
  callout?: NewsCallout;
  mediaType: NewsMediaType;
  mediaSrc: string;
  mediaObjectPosition?: string;
  poster?: string;
  mediaBadge?: string;
  mediaOrientation?: "portrait" | "landscape";
  gallery?: NewsGalleryImage[];
  location?: string;
  linkUrl?: string;
  linkLabel?: string;
  isExternalLink?: boolean;
}

export const newsItems: NewsItem[] = [
  {
    id: "corso-analisi-carico-esterno-tennis-roma-2026",
    code: "EDU-RM26",
    tag: "Corsi & Formazione",
    categoryLabel: "MOV3 ACADEMY // FORMAZIONE",
    date: "19 Dicembre 2026",
    location: "Roma — Poliambulatorio PhysioTech",
    featured: true,
    title:
      "Gestione ed Analisi del Carico Esterno nel Tennis: conclusa la tappa di Roma di MOV3 Formazione × K-Sport. In arrivo due nuove edizioni al Nord e al Sud Italia",
    excerpt:
      "Grande partecipazione al Poliambulatorio PhysioTech di Roma per la giornata formativa dedicata a lettura e interpretazione dei dati GPS e IMU nel tennis moderno. Annunciate le prossime due tappe 2027 in Nord e Sud Italia.",
    bodyParagraphs: [
      "Si è conclusa con successo a Roma, presso il Poliambulatorio PhysioTech (Viale Cortina d'Ampezzo 345), la giornata formativa «Gestione ed analisi del carico esterno — Mediante la lettura e l'interpretazione dei dati GPS ed IMU», promossa da MOV3 Formazione in partnership tecnica con K-Sport — Science to Perform e rivolta a tecnici, preparatori atletici e fisioterapisti.",
      "Durante la sessione mattutina è stato affrontato il superamento delle metriche tradizionali basate sulla sola distanza GPS 2D negli sport di racchetta, approfondendo il passaggio all'approccio IMU-First e all'accelerometria triassiale 3D (1000 Hz) abbinata al GPS (50 Hz): dalla consapevolezza nell'analisi dei dati e panoramica dei parametri chiave, fino al focus verticale sui parametri IMU per il tennis e al monitoraggio dei carichi nel microciclo tra sedute Outdoor, Indoor e richieste di gara.",
      "Nel pomeriggio i lavori sono entrati nella pratica ad alto livello: gestione avanzata di ACWR, Monotonia e Strain, integrazione operativa tra preparatore atletico, fisioterapista e coach per modulare il carico, tutelare la tolleranza muscolo-tendinea e ridurre il rischio di sovraccarico, fino alla dimostrazione del Protocollo Pratico Test MOV3 Tennis e al confronto finale con i partecipanti.",
    ],
    programHighlights: [
      "Consapevolezza nell'analisi dei dati & parametri chiave GPS/IMU",
      "Focus sui parametri IMU per il tennis & monitoraggio nel microciclo",
      "Preparazione di alto livello: ACWR, Monotonia e Strain",
      "Fisioterapia, gestione del giocatore & Protocollo Pratico Test MOV3 Tennis",
    ],
    callout: {
      badge: "PROSSIME TAPPE 2027",
      title: "In arrivo due nuove edizioni: Sud Italia & Nord Italia",
      text: "Visto il grande interesse riscontrato nella tappa romana, seguiranno altri 2 appuntamenti del corso: uno nel Sud Italia e uno nel Nord Italia. Le date e le sedi ufficiali verranno comunicate a breve. Preparatori atletici, fisioterapisti, maestri, accademie e club possono contattarci fin da ora per ricevere in anteprima l'apertura delle iscrizioni.",
      ctaLabel: "Richiedi info e pre-iscrizione",
      ctaHref: "/contatti",
    },
    mediaType: "image",
    mediaSrc: "/images/news/corso-tennis-roma-dic-2026/foto-evento.webp",
    mediaObjectPosition: "object-[center_60%]",
    mediaBadge: "ROMA · 19 DIC 2026",
    gallery: [
      {
        src: "/images/news/corso-tennis-roma-dic-2026/foto-evento.webp",
        caption:
          "I Co-Founders MOV3 insieme ai corsisti — Roma, 19 Dicembre 2026",
        fit: "cover",
      },
      {
        src: "/images/news/corso-tennis-roma-dic-2026/locandina-1.webp",
        caption:
          "Locandina Ufficiale — Gestione ed Analisi del Carico Esterno (MOV3 Formazione × K-Sport)",
        fit: "contain",
      },
      {
        src: "/images/news/corso-tennis-roma-dic-2026/locandina-2.webp",
        caption:
          "Programma Completo del Corso — Poliambulatorio PhysioTech, Roma",
        fit: "contain",
      },
    ],
    linkUrl: "/contatti",
    linkLabel: "Richiedi info prossime tappe",
    isExternalLink: false,
  },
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
