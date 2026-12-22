export const siteConfig = {
  name: "MOV3",
  legalName: "MOV3 PROJECT S.R.L.",
  tagline: "Performance & Data Intelligence",
  description:
    "Integrazione di preparazione atletica, fisioterapia sportiva e biomeccanica per sport individuali e di squadra. Affianchiamo atleti e organizzazioni sportive nel definire le priorità di allenamento, monitorare il carico e valutare i progressi nel tempo.",
  siteUrl: "https://www.mov3project.com",
  mov3AnalyticsUrl: "https://mov3-analytics.streamlit.app/",
  mov3AssessmentUrl: "https://assessment.mov3project.com",
  gymov3Url: "https://gym.mov3project.com",
  executiveDossierUrl: "/docs/MOV3-Executive-Dossier.pdf",
  instagramUrl: "https://www.instagram.com/mov3.project/",
  instagramHandle: "@mov3.project",
  email: "mov3project26@gmail.com",
  pec: "mov3@pec.it",
  location: "Via Fabio Gori n. 31 — 00119 Roma (RM), Italia",
  vatNumber: "18759541008",
  legalFooterLine:
    "MOV3 PROJECT S.R.L. — Via Fabio Gori n. 31, 00119 Roma (RM) — C.F. e P.IVA 18759541008 — PEC: mov3@pec.it",
  legalLinks: {
    privacyPolicy: "/privacy",
    cookiePolicy: "/cookies",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Ecosistema", href: "/ecosistema" },
    { label: "MOV3 Academy", href: "/academy" },
    { label: "News", href: "/news" },
    { label: "Chi Siamo & Contatti", href: "/contatti" },
  ],
} as const;
