import Link from "next/link";
import { ArrowLeft, CheckCircle2, Zap } from "lucide-react";
import type { StandaloneResearchArticle } from "@/data/researchArticles";
import { Mov3Logo } from "@/components/ui/Mov3Logo";
import { ResearchConsultingBridge } from "./ResearchConsultingBridge";
import {
  ResearchBibliography,
  type BibliographyEntry,
} from "./ResearchBibliography";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import {
  Chart1GroupFlatCloud,
  Chart2MirrorIntraSession,
  Chart3PearsonHeatmap,
  Chart4ZScoreSimulator,
} from "./RpeIntraIndividualCharts";

interface RpeIntraIndividualArticleProps {
  paper: StandaloneResearchArticle;
}

const DATASET_KPIS = [
  { value: "87", label: "Rilevazioni Individuali Accoppiate (GPS + RPE CR-10)" },
  { value: "24", label: "Sessioni di Allenamento Collettivo (35–93 min)" },
  { value: "25", label: "Atleti Monitorati (r = 0,09 aggregato di squadra)" },
  { value: "5", label: "Archetipi di Sensibilità Individuale allo Stimolo" },
];

const QUICK_SECTIONS = [
  { id: "paradosso-media", label: "01. Paradosso Media di Squadra" },
  { id: "bias-ancoraggio", label: "02. Bias di Ancoraggio Soggettivo" },
  { id: "svolta-individuale", label: "03. Svolta Intra-Individuale (5 Archetipi)" },
  { id: "protocollo-zscore", label: "04. Protocollo Z-Score & 4 Regole" },
];

const RPE_REFERENCES: BibliographyEntry[] = [
  {
    authors: "Borg, G. (1998).",
    title: "Borg's Perceived Exertion and Pain Scales.",
    journal: "Champaign, IL: Human Kinetics.",
  },
  {
    authors: "Bland, J. M., & Altman, D. G. (1995).",
    title:
      "Calculating correlation coefficients with repeated observations: Part 1—Correlation within subjects.",
    journal: "BMJ, 310(6977), 446.",
  },
  {
    authors:
      "Foster, C., Florhaug, J. A., Franklin, J., Gottschall, L., Hrovatin, L. A., Parker, S., Doleshal, P., & Dodge, C. (2001).",
    title: "A new approach to monitoring exercise training.",
    journal:
      "Journal of Strength and Conditioning Research, 15(1), 109–115.",
  },
  {
    authors:
      "Gaudino, P., Iaia, F. M., Strudwick, A. J., Hawkins, R. D., Alberti, G., Atkinson, G., & Gregson, W. (2015).",
    title:
      "Factors influencing perception of effort (session rating of perceived exertion) during elite soccer training.",
    journal:
      "International Journal of Sports Physiology and Performance, 10(7), 860–864.",
  },
  {
    authors:
      "Bartlett, J. D., O'Connor, F., Pitchford, N., Torres-Ronda, L., & Robertson, S. J. (2017).",
    title:
      "Relationships between internal and external training load in team-sport athletes: Evidence for an individualized approach.",
    journal:
      "International Journal of Sports Physiology and Performance, 12(2), 230–234.",
  },
  {
    authors:
      "McLaren, S. J., Macpherson, T. W., Coutts, A. J., Hurst, C., Spears, I. R., & Weston, M. (2018).",
    title:
      "The relationships between internal and external measures of training load and intensity in team sports: A meta-analysis.",
    journal: "Sports Medicine, 48(3), 641–658.",
  },
  {
    authors: "Impellizzeri, F. M., Marcora, S. M., & Coutts, A. J. (2019).",
    title: "Internal and external training load: 15 years on.",
    journal:
      "International Journal of Sports Physiology and Performance, 14(2), 270–273.",
  },
];

export function RpeIntraIndividualArticle({
  paper,
}: RpeIntraIndividualArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Dataset KPI Bar */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {DATASET_KPIS.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white"
          >
            <p className="font-mono text-2xl font-extrabold text-[#E6FF00]">
              {kpi.value}
            </p>
            <p className="mt-1 font-mono text-[10.5px] leading-snug text-slate-300">
              {kpi.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Section Index */}
      <nav
        aria-label="Indice delle sezioni"
        className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
      >
        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
          INDICE RAPIDO:
        </span>
        {QUICK_SECTIONS.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
          >
            {sec.label}
          </a>
        ))}
      </nav>

      {/* Main Scientific Text */}
      <div className="mt-10 space-y-14 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE 1 */}
        <section id="paradosso-media" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 01 // AGGREGAZIONE TRASVERSALE VS SEGNALE REALE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Il Paradosso della Media di Squadra: L&apos;Illusione dell&apos;Inutilità dell&apos;RPE
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Negli <strong>sport di squadra ad alta intensità intermittente</strong>{" "}
              è prassi diffusa valutare il peso di una seduta calcolando la{" "}
              <strong>media dell&apos;RPE di gruppo</strong> — costrutto
              psicofisico introdotto con la scala CR-10 da{" "}
              <em>Borg (1998)</em> ed esteso al monitoraggio della seduta (
              <em>session-RPE</em>) da <em>Foster et al. (2001)</em> — oppure
              cercando una correlazione trasversale diretta tra i metri percorsi
              o la potenza metabolica media della squadra e i voti dichiarati al
              termine dell&apos;allenamento.
            </p>
            <p>
              Quando si aggregano in un unico campione trasversale le{" "}
              <strong>87 osservazioni individuali accoppiate</strong> raccolte
              lungo <strong>24 sessioni collettive</strong> (durata compresa
              tra 35 e 93 minuti su 25 atleti monitorati), il legame statistico
              tra carico esterno GPS e percezione dello sforzo appare
              virtualmente nullo su tutte le famiglie di parametri locomotori:
              il coefficiente di Pearson <strong>r</strong> oscilla tra{" "}
              <strong>-0,03 e +0,14</strong>, con una varianza spiegata
              inferiore al <strong>2%</strong> (<strong>r = +0,09</strong>,{" "}
              <strong>R² = 0,008</strong> per la Potenza Metabolica Media). Come
              chiarito sul piano biostatistico da{" "}
              <em>Bland &amp; Altman (1995)</em>, calcolare un unico
              coefficiente di correlazione aggregando osservazioni ripetute di
              soggetti diversi viola l&apos;indipendenza dei dati e produce
              stime distorte o artificialmente nulle rispetto all&apos;analisi{" "}
              <em>within-subject</em>.
            </p>
            <p>
              Una lettura superficiale porterebbe a scartare l&apos;RPE come
              strumento impreciso o arbitrario; l&apos;analisi stratificata
              dimostra invece il contrario: la media di squadra cancella segnali
              individuali opposti e sovrappone scale psicometriche soggettive
              che non sono confrontabili in valore assoluto.
            </p>
          </div>

          <Chart1GroupFlatCloud />
        </section>

        {/* SEZIONE 2 */}
        <section id="bias-ancoraggio" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 02 // BIAS DI ANCORAGGIO SOGGETTIVO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Stessa Seduta, Percezioni Opposte: Perché il Confronto Inter-Individuale Fallisce
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Il primo motivo per cui il confronto tra giocatori diversi
              fallisce è che ogni atleta possiede un proprio{" "}
              <strong>ancoraggio interno della scala CR-10</strong>, a cui si
              somma il disaccoppiamento fisiologico e percettivo tra{" "}
              <em>external load</em> (lavoro meccanico svolto) e{" "}
              <em>internal load</em> (risposta psicobiologica individuale allo
              stimolo; <em>Impellizzeri, Marcora &amp; Coutts, 2019</em>).
              Isolando atleti che hanno svolto{" "}
              <strong>la stessa identica sessione collettiva</strong>, emergono
              sistematicamente scarti da <strong>3 a 6 punti RPE</strong>,
              spesso con andamento paradosso rispetto al lavoro meccanico
              misurato dal GPS.
            </p>
            <p>
              Nella <strong>Sessione #09</strong> (69 minuti),{" "}
              <strong>Atleta 02</strong> e <strong>Atleta 01</strong> sviluppano
              entrambi 6,0 W/kg e ~4.300–4.385 m dichiarando{" "}
              <strong>RPE 4,0</strong>, mentre nella medesima seduta{" "}
              <strong>Atleta 14</strong> dichiara il massimale{" "}
              <strong>RPE 10,0</strong> con il 12% in meno di potenza metabolica
              (5,3 W/kg · 3.884 m). Analogamente, nella{" "}
              <strong>Sessione #11</strong> (52 minuti),{" "}
              <strong>Atleta 19</strong> registra il carico esterno più elevato
              del gruppo (8,8 W/kg · 92,7 m/min · 4.836 m) ma dichiara{" "}
              <strong>RPE 5,0</strong> — tre punti in meno di{" "}
              <strong>Atleta 05</strong> (7,5 W/kg · 4.042 m →{" "}
              <strong>RPE 8,0</strong>). Confrontare il &ldquo;7&rdquo; di un
              sotto-stimatore con il &ldquo;7&rdquo; di un sovra-stimatore
              introduce un errore metodologico grave nelle decisioni di carico.
            </p>
          </div>

          <Chart2MirrorIntraSession />
        </section>

        {/* SEZIONE 3 */}
        <section id="svolta-individuale" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 03 // SENSIBILITÀ INDIVIDUALE AGLI STIMOLI MECCANICI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            La Svolta Intra-Individuale: 5 Archetipi di Risposta allo Stimolo
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Quando l&apos;analisi abbandona la media di squadra e segue{" "}
              <strong>longitudinalmente lo stesso giocatore</strong> attraverso
              più sedute, la correlazione con il carico esterno riemerge con
              forza — ma svela il secondo fenomeno decisivo:{" "}
              <strong>
                non esiste un&apos;unica metrica GPS universale che governi la
                fatica percepita di tutti gli atleti
              </strong>
              . In coerenza con la meta-analisi di{" "}
              <em>McLaren et al. (2018)</em> e con gli studi sulle determinanti
              accelerative e metaboliche della percezione dello sforzo (
              <em>Gaudino et al., 2015</em>; <em>Bartlett et al., 2017</em>),
              volume locomotore, alta velocità, densità accelerativa/decelerativa
              e contatti pesano in modo fortemente eterogeneo sulla generazione
              dell&apos;RPE del singolo atleta:
            </p>
            <ul className="space-y-2.5 pl-4 text-sm text-slate-700 sm:text-base">
              <li>
                <strong>1. Densità di Azioni e Cambi di Direzione (Atleta 01, n = 8):</strong>{" "}
                RPE fortemente legato a <strong>CdD &gt;30°/min (r = +0,75)</strong>,{" "}
                <strong>azioni intense/min (r = +0,71)</strong>, distanza totale
                (+0,67) e W/kg (+0,61); indifferente alla durata (-0,06).
              </li>
              <li>
                <strong>2. Ritmo Metabolico Continuo (Atleta 02, n = 8):</strong>{" "}
                RPE proporzionale a <strong>m/min (r = +0,66)</strong>,{" "}
                <strong>W/kg (r = +0,60)</strong> e tempo &gt;18 W/kg (+0,52),
                con correlazione quasi nulla con le accelerazioni intense
                (+0,04).
              </li>
              <li>
                <strong>3. Costo Eccentrico e Alta Intensità (Atleta 03, n = 5):</strong>{" "}
                poco influenzato dal volume totale (+0,20), risponde nettamente
                a <strong>decelerazioni intense (r = +0,71)</strong>, tempo
                &gt;18 W/kg (+0,69), azioni intense/min (+0,68) e riduzione
                della durata/pause (-0,57).
              </li>
              <li>
                <strong>4. Volume Estensivo e Deplezione (Atleta 04, n = 4):</strong>{" "}
                comportamento opposto ai profili esplosivi: tollera sedute brevi
                ad alto wattaggio (r = -0,52 con W/kg), ma l&apos;RPE sale con{" "}
                <strong>durata totale (r = +0,64)</strong> e{" "}
                <strong>distanza cumulativa (r = +0,47)</strong>.
              </li>
              <li>
                <strong>5. Profilo Disaccoppiato / Stress Non-Locomotore (Atleta 05, n = 6):</strong>{" "}
                correlazioni vicine a zero con tutte le metriche GPS lineari (r
                = +0,10 con W/kg, +0,09 con m/min, -0,14 con distanza),
                dimostrando come fasi statiche, contrasti fisici isometrici,
                duelli ravvicinati o fatica interna pregressa possano saturare
                l&apos;RPE (10/10) anche con output locomotore moderato.
              </li>
            </ul>
          </div>

          <Chart3PearsonHeatmap />
        </section>

        {/* SEZIONE 4 */}
        <section id="protocollo-zscore" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 04 // PROTOCOLLO OPERATIVO PER GLI STAFF TECNICI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Dalla Media Grezza allo Z-Score Intra-Individuale
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Per restituire all&apos;RPE pieno valore decisionale negli sport
              di squadra occorre sostituire la lettura del voto grezzo con la{" "}
              <strong>normalizzazione intra-individuale (Z-Score)</strong>{" "}
              calcolata sulla media (μ<sub>i</sub>) e deviazione standard (σ
              <sub>i</sub>) storica dello specifico giocatore — standard
              metodologico essenziale per depurare il monitoraggio longitudinale
              dalla varianza inter-soggettiva di ancoraggio della scala (
              <em>Impellizzeri et al., 2019</em>):
            </p>
          </div>

          {/* Formula Callout */}
          <div className="my-6 rounded-2xl border border-[#185CFF]/25 bg-[#0B1528] p-6 text-center text-white">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#E6FF00]">
              FORMULA DI NORMALIZZAZIONE INTRA-INDIVIDUALE
            </p>
            <p className="mt-3 font-mono text-lg font-extrabold tracking-wide text-white sm:text-2xl">
              Z<sub>RPE, i</sub> = ( RPE<sub>i, t</sub> − μ<sub>i</sub> ) / σ
              <sub>i</sub>
            </p>
            <p className="mt-2 text-xs text-slate-300">
              Dove μ<sub>i</sub> e σ<sub>i</sub> rappresentano media e
              deviazione standard storiche del singolo atleta i.
            </p>
          </div>

          <div className="space-y-4">
            <p>
              Applicando la formula ai dati reali del dataset, lo stesso voto
              grezzo <strong>RPE = 7,0</strong> assume tre significati opposti:
              per <strong>Atleta 01</strong> (μ = 6,38 ± 1,60) vale{" "}
              <strong>Z = +0,39</strong> (carico ordinario); per{" "}
              <strong>Atleta 02</strong> (μ = 6,63 ± 1,33) vale{" "}
              <strong>Z = +0,28</strong> (stabilità piena, mentre un RPE 9,0
              schizza a <strong>Z = +1,79</strong>, allerta rossa reale); per{" "}
              <strong>Atleta 10</strong> (μ = 8,00 ± 0,71) un RPE 7,0 vale{" "}
              <strong>Z = -1,41</strong> (scarico netto), mentre un 8,0 — che
              allarmerebbe lo staff su altri giocatori — rappresenta esattamente{" "}
              <strong>Z = 0,00</strong> (normale routine).
            </p>
          </div>

          <Chart4ZScoreSimulator />

          {/* 4 Operative Rules Box */}
          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />4 REGOLE APPLICATIVE PER GLI STAFF TECNICI
            </div>
            <ul className="mt-4 space-y-3 text-sm text-slate-800">
              {[
                "Mai valutare o correggere il carico giornaliero sulla sola media RPE di squadra.",
                "Standardizzare sempre il voto di ogni giocatore rispetto alla sua distribuzione storica individuale (Z-Score).",
                'Profilare la "firma meccanica" individuale incrociando RPE e GPS per sapere quale stimolo (densità, frenate, volume o ritmo) governa la fatica di ciascun atleta.',
                "Usare la dissociazione positiva (Z-RPE > +1,5 a fronte di GPS sotto-media) come sentinella precoce di fatica interna accumulata, sovraccarico non-locomotore o ridotta tolleranza allo stimolo.",
              ].map((rule, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#185CFF]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Executive Conclusion Abstract */}
      <ResearchConclusionAbstract
        context="Analisi accoppiata di 87 rilevazioni GPS e percezione dello sforzo (CR-10) lungo 24 sessioni collettive negli sport di squadra (RDM, 2021)."
        findings={[
          {
            lead: "La media RPE di squadra azzera il segnale reale:",
            detail:
              "aggregando tutti i giocatori in un'unica correlazione trasversale, il legame tra carico esterno GPS e RPE risulta quasi nullo su ogni parametro (r tra -0,03 e +0,14), a causa del diverso ancoraggio soggettivo della scala (fino a 6 punti Borg di scarto tra compagni nella medesima seduta a parità o inversione di lavoro meccanico).",
          },
          {
            lead: 'Ogni atleta possiede una specifica "firma meccanica" della fatica:',
            detail:
              "analizzando lo stesso giocatore nel tempo, le correlazioni riemergono con forza (r fino a +0,65 / +0,75), ma cambiano radicalmente i driver scatenanti da individuo a individuo (densità di cambi di direzione e azioni/min per alcuni, ritmo metabolico continuo W/kg per altri, costo eccentrico delle decelerazioni o volume estensivo per altri ancora, fino a profili guidati da sforzi statici/isometrici non catturati dal GPS lineare).",
          },
        ]}
        takeHome="L'RPE diventa uno strumento diagnostico affidabile quando viene letto su base intra-individuale tramite Z-Score rispetto alla storia del singolo giocatore e incrociato con i parametri meccanici a cui quell'atleta è specificamente sensibile."
        signature="RDM Research · 2021"
      />

      {/* Academic Bibliography */}
      <ResearchBibliography references={RPE_REFERENCES} />

      {/* Research -> Courses / Consulting Bridge */}
      <ResearchConsultingBridge />

      {/* Standalone Author & Hosting Attribution Footer */}
      <aside className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:col-span-8">
            <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5">
              <img
                src={paper.authorLogo}
                alt="Logo RDM — Riccardo Di Maio"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
                AUTORE &amp; TITOLARE ESCLUSIVO DELLA RICERCA
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                Ricerca e Studio originale di {paper.authorName} (
                {paper.authorBrand}, {paper.originalYear})
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {paper.datasetSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                CANALE DI DIVULGAZIONE
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <Mov3Logo alt="MOV3" compactHat className="h-8 w-8" />
                <p className="text-xs font-semibold leading-snug text-slate-800">
                  {paper.publishedOnPlatformLabel}
                </p>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {paper.authorRoleInMov3}
              </p>
            </div>
            <div className="mt-4 border-t border-slate-100 pt-3">
              <Link
                href="/academy/ricerca"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#185CFF] hover:text-[#1045D1]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Torna a Ricerca &amp; Metodo
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </article>
  );
}
