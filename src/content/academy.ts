/**
 * ============================================================================
 * MOV3 ACADEMY — Architettura Contenuti File-Based (Zero-CMS)
 * ============================================================================
 * Come aggiungere un nuovo articolo di ricerca o un nuovo corso/workshop:
 * 1. Aggiungi un nuovo oggetto nell'array `academyItems` qui sotto.
 * 2. Se alleghi un PDF (whitepaper o programma corso), inserisci il file in
 *    `public/docs/` e imposta `pdfUrl: "/docs/nome-file.pdf"`.
 * 3. Scegli `category`: "Research & Method" oppure "Corsi & Workshop".
 * 4. Salva il file: la pagina `/academy` e la preview in Home si aggiornano
 *    automaticamente senza database né pannelli esterni.
 * ============================================================================
 */

export type AcademyCategory = "Research & Method" | "Corsi & Workshop";

export interface AcademyItem {
  id: string;
  code: string;
  category: AcademyCategory;
  title: string;
  subtitle: string;
  summary: string;
  dateOrStatus: string;
  audience: string;
  readTimeOrDuration: string;
  tags: string[];
  pdfUrl?: string;
  pdfLabel?: string;
  highlights: string[];
  sections: {
    heading: string;
    body: string;
  }[];
}

export const academyItems: AcademyItem[] = [
  {
    id: "imu-first-continuita-meccanica",
    code: "RES-01",
    category: "Research & Method",
    title: "Approccio IMU-First: Continuità Meccanica tra Outdoor e Indoor",
    subtitle:
      "Superare i limiti del segnale satellitare al coperto tramite accelerometria triassiale IMU a 1000 Hz, GPS 50 Hz outdoor e Base Cronica EWMA 28gg.",
    summary:
      "Negli sport che alternano superfici all'aperto e impianti coperti, l'affidamento esclusivo al GPS genera vuoti di monitoraggio proprio nei picchi di stagione. Il principio IMU-First garantisce una misura meccanica continua 365 giorni l'anno.",
    dateOrStatus: "Whitepaper Metodologico · 2026",
    audience: "Performance Analyst, Preparatori Atletici, Staff Club",
    readTimeOrDuration: "6 min di lettura",
    tags: ["IMU 1000 Hz", "GPS 50 Hz", "EWMA 28gg", "M0V3 Sentinel"],
    pdfUrl: "/docs/MOV3-Executive-Dossier.pdf",
    pdfLabel: "Scarica Executive Dossier Completo (PDF)",
    highlights: [
      "Esclusione automatica delle metriche satellitari in ambiente Indoor senza perdita del carico meccanico.",
      "Integrazione della Base Cronica EWMA su finestra mobile di 28 giorni e Batteria M0V3 (LSI 0–100%).",
      "Validazione automatica M0V3 Sentinel con sigillo di integrità su ogni report esportato.",
    ],
    sections: [
      {
        heading: "1. Il limite strutturale del solo GPS",
        body: "I sistemi GNSS/GPS offrono riferimenti cinematici utili all'aperto, ma perdono affidabilità o diventano inutilizzabili nei campi coperti, nei palazzetti e nelle sessioni in palestra. Un modello di gestione del carico basato unicamente su distanza e velocità satellitare si interrompe nei periodi indoor, falsando la stima della base cronica e della tolleranza al carico.",
      },
      {
        heading: "2. Continuità meccanica IMU a 1000 Hz",
        body: "L'approccio IMU-First adottato in M0V3 Analytics pone l'accelerometria inerziale triassiale a 1000 Hz al centro della quantificazione del lavoro esterno. Quando la sessione si svolge all'aperto, il motore combina i segnali IMU 3D a 1000 Hz con i dati GPS a 50 Hz; in ambiente indoor esclude automaticamente le metriche satellitari mantenendo continuità assoluta sulle accelerazioni, frenate, cambi di direzione e impulsi meccanici.",
      },
      {
        heading: "3. EWMA 28 giorni e auditing M0V3 Sentinel",
        body: "Ogni sessione alimenta la Base Cronica EWMA (28 giorni) e la Batteria M0V3 (LSI 0–100%), consentendo allo staff di confrontare il carico acuto con la reale tolleranza consolidata dell'atleta. Prima della pubblicazione, M0V3 Sentinel verifica la coerenza del tracciato CSV e certifica l'integrità del dato.",
      },
    ],
  },
  {
    id: "valutazione-integrata-lab-to-field",
    code: "RES-02",
    category: "Research & Method",
    title: "Valutazione Integrata Lab-to-Field: Oltre il Singolo Salto",
    subtitle:
      "Incrociare pedane di forza biassiali, dinamometria distrettuale e test di campo (IMU 1000 Hz + GPS 50 Hz) per distinguere fatica neurale e limite metabolico.",
    summary:
      "Un singolo test isolato raramente spiega il profilo reale di un atleta. La batteria integrata MOV3 combina laboratorio mobile e campo vivo per trasformare oltre 90 parametri oggettivi in priorità operative chiare per lo staff.",
    dateOrStatus: "Protocollo Tecnico · 2026",
    audience: "Fisioterapisti Sportivi, Preparatori Fisici, Direttori Tecnici",
    readTimeOrDuration: "7 min di lettura",
    tags: ["ForceDecks", "Dinamometria", "IMU 1000 Hz + GPS 50 Hz", "Lab-to-Field"],
    pdfUrl: "/docs/MOV3-Executive-Dossier.pdf",
    pdfLabel: "Consulta la Batteria da 10 Moduli (PDF)",
    highlights: [
      "Valutazione multi-livello: Posture Lab (5 viste), 6 protocolli ForceDecks, Scudo Distrettuale (NordBord, DynaMo, Synapse) e Campo Vivo (IMU 1000 Hz + GPS 50 Hz).",
      "Distinzione oggettiva tra decadimento neuromuscolare esplosivo (EDI%) e costo metabolico-cardiovascolare (PCI).",
      "Traduzione immediata in Sintesi Coach (1 pagina) e 4 Direttive Operative condivise tra preparatore e fisioterapista.",
    ],
    sections: [
      {
        heading: "1. Perché un solo test non basta",
        body: "Valutare un atleta esclusivamente con un Counter Movement Jump isolato fotografa una frazione limitata della sua efficienza. Due atleti con la stessa altezza di salto possono presentare strategie di frenata, asimmetrie monopodaliche, tolleranza eccentrica degli ischiocrurali e tenuta neuromuscolare sotto fatica completamente diverse.",
      },
      {
        heading: "2. Dal Laboratorio alla Riga di Fondo",
        body: "La metodologia MOV3 integra in un'unica architettura mobile la valutazione posturale (Posture Lab 5 viste e Squat Goniometrico 4×2), 6 protocolli su pedane biassiali VALD ForceDecks (CMJ, SJ/EUR, Drop Jump/RSI, SLJ, Land & Hold, IMTP/DSI), la profilazione distrettuale (NordBord, DynaMo spalla/GIRD e grip, Synapse Pallof CIR%) e i test sul campo vivo monitorati con IMU 1000 Hz e GPS 50 Hz (R.A.A. Sprint 8×15m + M0V3 Test 6 Round + 7 CMJ Live).",
      },
      {
        heading: "3. Distinguere fatica neurale e limite metabolico",
        body: "L'incrocio degli indici EDI%, GRS%, TPS% e del Costo PCI permette di separare la perdita di spinta neurale dalla deriva metabolica, guidando con precisione le priorità di lavoro tra palestra, campo e protezione muscolo-tendinea.",
      },
    ],
  },
  {
    id: "workshop-dato-di-carico-decisione-campo",
    code: "EDU-01",
    category: "Corsi & Workshop",
    title:
      "Workshop Applicato: Dal Dato di Carico alla Decisione Quotidiana di Campo",
    subtitle:
      "Formazione pratica per preparatori atletici, fisioterapisti e staff tecnici su pedane di forza, sensoristica IMU/GPS e gestione del Return-to-Play.",
    summary:
      "Un percorso operativo focalizzato sull'utilizzo reale delle tecnologie di valutazione e monitoraggio: dall'acquisizione pulita sul campo all'interpretazione condivisa tra area atletica, sanitaria e tecnica.",
    dateOrStatus: "Prossima Edizione in Programmazione · Richiedi Info per il tuo Club",
    audience: "Preparatori Atletici, Fisioterapisti, Match Analyst, Staff Tecnici",
    readTimeOrDuration: "1–2 giornate · In sede o presso il Club/Academy",
    tags: ["Workshop Pratico", "Pedane di Forza", "IMU / GPS", "Return-to-Play"],
    highlights: [
      "Esercitazioni pratiche su protocolli con pedane di forza biassiali, dinamometria e lettura delle asimmetrie Dx/Sx.",
      "Gestione del monitoraggio IMU-First Outdoor/Indoor, accoppiamento carico esterno/interno (sRPE) e Tetto Clinico 70% nel Return-to-Play.",
      "Sessione finale dedicata alla costruzione di report sintetici e direttive operative condivise con l'allenatore.",
    ],
    sections: [
      {
        heading: "Modulo 1 — Valutazione Funzionale & Priorità di Lavoro",
        body: "Impostazione di una batteria essenziale e ripetibile con pedane di forza e dinamometri: controllo qualità del segnale, selezione delle metriche ad alto valore decisionale e definizione delle priorità individuali.",
      },
      {
        heading: "Modulo 2 — Sensoristica IMU/GPS & Carico Integrato",
        body: "Workflow completo di acquisizione, pulizia del dato (data auditing), lettura della Base Cronica EWMA 28 giorni e combinazione tra carico meccanico esterno, wellness e carico palestra (modello GYM 70/30).",
      },
      {
        heading: "Modulo 3 — Criteri Oggettivi per il Return-to-Play",
        body: "Allineamento tra fisioterapista e preparatore atletico nella progressione post-infortunio: criteri di passaggio fase, monitoraggio della tolleranza al carico sul campo e gestione della continuità agonistica.",
      },
    ],
  },
  {
    id: "corso-analisi-carico-esterno-tennis-2027",
    code: "EDU-02",
    category: "Corsi & Workshop",
    title:
      "Gestione ed Analisi del Carico Esterno nel Tennis (MOV3 × K-Sport) — Prossime Tappe Nord & Sud Italia",
    subtitle:
      "Dopo la tappa di Roma del 19 dicembre 2026 (Poliambulatorio PhysioTech), in arrivo due nuove edizioni 2027 nel Nord Italia e nel Sud Italia.",
    summary:
      "Corso teorico-pratico dedicato alla lettura e interpretazione dei dati GPS e IMU nel tennis moderno: parametri IMU nel microciclo, ACWR, Monotonia, Strain, gestione fisioterapica del giocatore e Protocollo Pratico Test MOV3 Tennis.",
    dateOrStatus:
      "Prossime Tappe Nord Italia & Sud Italia · Date in via di ufficializzazione",
    audience: "Tecnici, Preparatori Atletici, Fisioterapisti, Academy e Club",
    readTimeOrDuration: "1 giornata intensiva (09:30–17:00)",
    tags: [
      "Tennis IMU & GPS",
      "MOV3 × K-Sport",
      "Nord & Sud Italia",
      "ACWR & Strain",
    ],
    highlights: [
      "Tappa di Roma conclusa il 19 dicembre 2026 presso il Poliambulatorio PhysioTech.",
      "Prossime 2 edizioni 2027 in programma nel Nord Italia e nel Sud Italia (date e sedi in via di ufficializzazione).",
      "Contenuti ufficiali: parametri IMU per il tennis, microciclo, ACWR/Monotonia/Strain, fisioterapia e Protocollo Pratico Test MOV3 Tennis.",
    ],
    sections: [
      {
        heading: "Mattina (09:30–13:00) — Dati, Parametri IMU & Microciclo",
        body: "Consapevolezza nell'analisi dei dati, panoramica sui principali parametri utilizzati, focus sui parametri IMU per il tennis e monitoraggio dei carichi nel microciclo tramite accelerometria triassiale.",
      },
      {
        heading: "Pomeriggio (14:00–17:00) — Alto Livello, Clinica & Test MOV3 Tennis",
        body: "Analisi nella preparazione di alto livello, gestione avanzata di ACWR, Monotonia e Strain, fisioterapia e gestione del giocatore e sessione operativa sul Protocollo Pratico Test MOV3 Tennis.",
      },
      {
        heading: "Prossime Tappe 2027 — Nord & Sud Italia",
        body: "Le date e le sedi ufficiali delle due nuove edizioni al Nord e al Sud Italia saranno comunicate a breve. Scrivici dalla pagina Contatti per ricevere in anteprima l'apertura delle iscrizioni.",
      },
    ],
  },
];
