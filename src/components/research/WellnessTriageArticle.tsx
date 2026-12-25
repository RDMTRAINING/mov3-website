import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { StandaloneResearchArticle } from "@/data/researchArticles";
import { Mov3Logo } from "@/components/ui/Mov3Logo";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import {
  ResearchBibliography,
  type BibliographyEntry,
} from "./ResearchBibliography";
import { ResearchConsultingBridge } from "./ResearchConsultingBridge";
import {
  Chart1SubscalesAndBlocks,
  Chart2SleepParadox,
  Chart3IndividualBaselines,
  Chart4TriageMatrix,
} from "./WellnessTriageCharts";

interface WellnessTriageArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "253",
    label: "Screening mattutini completi (6 sottoscale 1–5, max 30 pt + ore di sonno)",
  },
  {
    value: "61,9%",
    label: "Quota del calo di microciclo spiegata da soli 2 item (Body Condition 40,7% + Energia 21,2%)",
  },
  {
    value: "25,3% → 3,8%",
    label: "Crollo degli atleti con sonno insufficiente (≤ 6 h) tra Giorno 1 e Giorno 2+",
  },
  {
    value: "r = −0,02 → −0,24",
    label: "Passaggio da correlazione grezza di gruppo a Z-Score intra-atleta con RPE (n = 196)",
  },
];

const WELLNESS_REFERENCES: BibliographyEntry[] = [
  {
    authors: "Hooper, S. L., & Mackinnon, L. T. (1995).",
    title: "Monitoring overtraining in athletes: Recommendations.",
    journal: "Sports Medicine, 20(5), 321–327.",
  },
  {
    authors:
      "McLean, B. D., Coutts, A. J., Kelly, V., McGuigan, M. R., & Cormack, S. J. (2010).",
    title:
      "Neuromuscular, endocrine, and perceptual fatigue responses during different length between-match microcycles in professional rugby league players.",
    journal:
      "International Journal of Sports Physiology and Performance, 5(3), 367–383.",
  },
  {
    authors: "Gastin, P. B., Meyer, D., & Robinson, D. (2013).",
    title:
      "Perceptions of wellness to monitor adaptive responses to training and competition in elite Australian football.",
    journal:
      "Journal of Strength and Conditioning Research, 27(9), 2518–2526.",
  },
  {
    authors:
      "Thorpe, R. T., Strudwick, A. J., Buchheit, M., Atkinson, G., Drust, B., & Gregson, W. (2015).",
    title:
      "Monitoring fatigue during the in-season competitive phase in elite soccer players.",
    journal:
      "International Journal of Sports Physiology and Performance, 10(8), 958–964.",
  },
  {
    authors: "Saw, A. E., Main, L. C., & Gastin, P. B. (2016).",
    title:
      "Monitoring the athlete training response: Subjective self-reported measures trump commonly used objective measures: A systematic review.",
    journal: "British Journal of Sports Medicine, 50(5), 281–291.",
  },
  {
    authors: "Impellizzeri, F. M., Marcora, S. M., & Coutts, A. J. (2019).",
    title: "Internal and external training load: 15 years on.",
    journal:
      "International Journal of Sports Physiology and Performance, 14(2), 270–273.",
  },
];

export function WellnessTriageArticle({ paper }: WellnessTriageArticleProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* KPI Bar */}
      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {KPI_BAR.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-lg font-extrabold text-[#185CFF] sm:text-xl">
              {item.value}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Section Index */}
      <nav
        aria-label="Indice articolo"
        className="mb-10 rounded-xl border border-slate-200 bg-white p-4"
      >
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
          STRUTTURA DELLO STUDIO
        </p>
        <ol className="grid grid-cols-1 gap-1.5 text-xs font-medium text-slate-700 sm:grid-cols-2">
          <li>
            <a href="#sezione-1" className="hover:text-[#185CFF]">
              1. L&apos;inganno del punteggio aggregato (/30)
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Paradosso del sonno d&apos;ingresso (n = 244 notti)
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. High-Anchors vs Low-Anchors &amp; Z-Score
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Legame Wellness → RPE &amp; Data Hygiene
            </a>
          </li>
        </ol>
      </nav>

      {/* SECTION 1 */}
      <section id="sezione-1" className="scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 01 // SENSIBILITÀ SELETTIVA VS EFFETTO SOFFITTO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          L&apos;Inganno del Punteggio Aggregato (/30): Sensibilità Selettiva vs
          Effetto Soffitto
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nei questionari di triage mattutino a 6 domini su scala Likert{" "}
          <code>1–5</code> (<em>Qualità del Sonno</em>, <em>Livelli di Energia</em>
          , <em>Body Condition / indolenzimento muscolare</em>,{" "}
          <em>Voglia di allenarsi</em>, <em>Forza Mentale</em>, <em>Appetito</em>
          ), la pratica più diffusa negli sport di squadra consiste nel sommare
          tutte le risposte in un unico indice composito su 30 punti (
          <em>Hooper &amp; Mackinnon, 1995</em>; <em>McLean et al., 2010</em>).
          Tuttavia, come evidenziato dalle revisioni sistematiche sul
          monitoraggio soggettivo (<em>Saw et al., 2016</em>;{" "}
          <em>Gastin et al., 2013</em>), l&apos;aggregazione indiscriminata
          diluisce drasticamente il rapporto segnale/rumore.
        </p>
        <p className="leading-relaxed text-slate-700">
          Nel nostro dataset di <strong>253 screening completi</strong> raccolti
          lungo <strong>5 microcicli collegiali intensivi</strong> con sessioni
          bigiornaliere consecutive, tutti i blocchi mostrano una flessione
          progressiva della media squadra tra primo e ultimo giorno:{" "}
          <code>Blocco 1 [3 gg]: 24,07 → 23,71</code>;{" "}
          <code>Blocco 2 [2 gg]: 24,35 → 23,12</code>;{" "}
          <code>Blocco 3 [5 gg]: 24,06 → 21,62 (−2,43 pt)</code>;{" "}
          <code>Blocco 4 [3 gg]: 25,35 → 23,53</code>;{" "}
          <code>Blocco 5 [3 gg]: 24,69 → 23,46</code>. Scomponendo però le{" "}
          <strong>
            76 traiettorie individuali accoppiate (Giorno 1 → Ultimo Giorno,{" "}
            <code>Δ medio = −1,49 pt</code>)
          </strong>
          , emerge una marcata asimmetria tra i 6 item:
        </p>
        <ul className="space-y-2.5 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            <strong>
              Body Condition (<code>3,84 → 3,24</code>, <code>Δ = −0,61</code>):
            </strong>{" "}
            peggiora nel <strong>55,3%</strong> degli atleti e spiega da sola il{" "}
            <strong>40,7%</strong> del decadimento netto complessivo.
          </li>
          <li className="leading-relaxed">
            <strong>
              Livelli di Energia (<code>3,80 → 3,49</code>,{" "}
              <code>Δ = −0,32</code>):
            </strong>{" "}
            peggiora nel <strong>43,4%</strong> dei casi e contribuisce per un
            ulteriore <strong>21,2%</strong> (insieme a Body Condition copre il{" "}
            <strong>61,9%</strong> dell&apos;intero calo di microciclo).
          </li>
          <li className="leading-relaxed">
            <strong>
              Item psico-motivazionali e vegetativi (Effetto Soffitto /
              Desiderabilità Sociale):
            </strong>{" "}
            <em>Voglia di allenarsi</em> (media globale <code>4,29/5</code>,
            invariata nel <code>61,8%</code>), <em>Forza Mentale</em> (
            <code>4,28/5</code>, invariata nel <code>57,9%</code>) e{" "}
            <em>Appetito</em> (<code>4,24/5</code>, invariato nel{" "}
            <code>57,9%</code>) restano ancorati sui valori alti, attenuando nel
            punteggio composito <code>/30</code> deficit muscolari già
            clinicamente rilevanti.
          </li>
        </ul>

        <Chart1SubscalesAndBlocks />
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // QUANTITÀ VS QUALITÀ DEL SONNO (N = 244 NOTTI)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Paradosso del Sonno d&apos;Ingresso e la Dissociazione Quantità vs
          Qualità
        </h2>
        <p className="leading-relaxed text-slate-700">
          Un risultato controintuitivo del dataset riguarda la{" "}
          <strong>Qualità del Sonno</strong>: tra tutte e 6 le sottoscale è
          l&apos;unica a far registrare una variazione media leggermente{" "}
          <strong>positiva</strong> tra il Giorno 1 e la chiusura del blocco (
          <code>3,83 → 3,96</code>, <code>Δ = +0,13</code>, stabile o migliorata
          nell&apos;<strong>82,9%</strong> dei casi).
        </p>
        <p className="leading-relaxed text-slate-700">
          Incrociando la percezione soggettiva con le ore effettive dormite
          (media globale <strong>7,51 ± 1,08 h</strong> su <code>244</code>{" "}
          notti), la causa emerge con chiarezza: nella mattina del{" "}
          <strong>Giorno 1</strong> (notte precedente alla convocazione e
          sveglia anticipata per il trasferimento), la media scende a{" "}
          <strong>7,28 h</strong> e ben il <strong>25,3%</strong> della rosa
          presenta un debito acuto (<strong>≤ 6,0 ore</strong>, con minimi di{" "}
          <code>4,0–5,0 h</code>). Dal <strong>Giorno 2 e Giorno 3</strong>,
          grazie alla regolarizzazione degli orari in ritiro, la durata media
          risale a <strong>7,68–7,70 h</strong> e l&apos;incidenza di notti{" "}
          <code>≤ 6,0 h</code> crolla al <strong>3,8%</strong>.
        </p>
        <p className="leading-relaxed text-slate-700">
          Allo stesso tempo, la correlazione lineare tra ore dormite e qualità
          percepita risulta solo moderata (<strong>r = +0,34</strong>): durate
          apparentemente ottimali (<code>8–9 h</code> a letto) possono coesistere
          con sonno frammentato o poco ristoratore (<code>2–3/5</code>) in
          presenza di elevato indolenzimento muscolare o sintomi lievi delle alte
          vie respiratorie. Monitorare solo le ore o solo il voto espone quindi
          lo staff a falsi negativi.
        </p>

        <Chart2SleepParadox />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // ANCORAGGIO PSICOMETRICO INDIVIDUALE
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Perché le Soglie Fisse di Squadra Falliscono: &ldquo;High-Anchors&rdquo;
          vs &ldquo;Low-Anchors&rdquo;
        </h2>
        <p className="leading-relaxed text-slate-700">
          Analogamente a quanto dimostrato per la scala RPE (
          <em>Impellizzeri, Marcora &amp; Coutts, 2019</em>), l&apos;analisi
          longitudinale sugli atleti monitorati con continuità (<code>8–16</code>{" "}
          mattine) dimostra che ciascun giocatore utilizza un proprio intervallo
          psicometrico stabile:
        </p>
        <ul className="space-y-2 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            <strong>Atleta W01 (<code>n = 16</code>, High-Anchor):</strong>{" "}
            media <code>27,56 ± 1,36 / 30</code> (range <code>25–30</code>),
            assegna <code>5/5</code> nel <strong>63,5%</strong> degli item. Un
            punteggio di <code>25/30</code> rappresenta il suo{" "}
            <strong>minimo storico assoluto (Z = −1,88)</strong>.
          </li>
          <li className="leading-relaxed">
            <strong>Atleta W03 (<code>n = 13</code>):</strong> media{" "}
            <code>26,46 ± 1,33 / 30</code> (range <code>24–28</code>,{" "}
            <code>47,4%</code> di <code>5/5</code>).
          </li>
          <li className="leading-relaxed">
            <strong>Atleta W04 (<code>n = 16</code>, Mid-Anchor):</strong> media{" "}
            <code>23,12 ± 1,71 / 30</code> (range <code>21–26</code>, solo{" "}
            <code>10,4%</code> di <code>5/5</code>).
          </li>
          <li className="leading-relaxed">
            <strong>
              Atleta W05 (<code>n = 13</code>, Dynamic Responder):
            </strong>{" "}
            media <code>20,46 ± 3,15 / 30</code> (range <code>16–26</code>),
            ampia escursione legata alla tolleranza tissutale.
          </li>
          <li className="leading-relaxed">
            <strong>Atleta W02 (<code>n = 10</code>, Low-Anchor):</strong> media{" "}
            <code>20,30 ± 2,36 / 30</code> (range <code>16–23</code>), assegna{" "}
            <code>5/5</code> solo nell&apos;<strong>1,7%</strong> delle risposte.
            Un totale di <code>23/30</code> coincide con il suo{" "}
            <strong>picco massimo di prontezza (Z = +1,14)</strong>.
          </li>
        </ul>

        <Chart3IndividualBaselines />
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // WELLNESS → RPE &amp; DATA HYGIENE (N = 196)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Dal Triage Mattutino al Campo: Effetto sull&apos;RPE Giornaliero &amp;
          Regole di Data Cleaning
        </h2>
        <p className="leading-relaxed text-slate-700">
          Collegando lo screening mattutino con le sedute bigiornaliere dello
          stesso giorno (<strong>n = 196 giornate accoppiate</strong>), si
          ripropone esattamente il paradosso statistico delle correlazioni
          aggregate: mettendo in relazione il punteggio Wellness grezzo del
          mattino con l&apos;RPE medio dichiarato in giornata, la correlazione di
          gruppo è nulla (<strong>r = −0,02</strong>), annullata dalle diverse
          baseline individuali.
        </p>
        <p className="leading-relaxed text-slate-700">
          Standardizzando invece entrambe le variabili in{" "}
          <strong>Z-Score Intra-Individuale</strong> (Z-Wellness del mattino vs
          Z-RPE diurno sullo stesso atleta; <em>Thorpe et al., 2015</em>), emerge
          una relazione inversa coerente (<strong>r = −0,24</strong>): quando un
          giocatore inizia la giornata significativamente sotto la{" "}
          <em>propria</em> baseline di recupero fisico, la stessa esercitazione
          collettiva genera una percezione di fatica interna amplificata.
        </p>

        {/* Data Hygiene Box */}
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
            BOX METODOLOGICO // DATA HYGIENE SUL CAMPO
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Nella gestione reale dei fogli di squadra è indispensabile filtrare
            in automatico i <strong>record mancanti salvati come 0</strong>. Nel
            dataset grezzo non bonificato, i moduli non compilati abbassavano
            artificialmente la media collettiva dell&apos;ultimo giorno di oltre{" "}
            <strong>1,2 punti</strong> (da <code>21,6</code> a{" "}
            <code>20,4</code>), simulando un crollo collettivo inesistente: un
            sistema di monitoraggio affidabile deve sempre distinguere{" "}
            <em>assenza del dato</em> da <em>crollo clinico</em>.
          </p>
        </div>

        <Chart4TriageMatrix />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        context="Analisi longitudinale su 253 screening Wellness mattutini completi (6 sottoscale 1–5 + ore di sonno) e 196 accoppiamenti giornalieri con l'RPE di seduta raccolti lungo 5 microcicli intensivi multi-giornalieri negli sport di squadra (RDM, 2021)."
        findings={[
          {
            lead: "Il punteggio totale /30 diluisce i segnali fisici reali:",
            detail:
              "oltre il 61,9% del decadimento cumulativo nel microciclo si concentra in sole due sottoscale fisiche (Body Condition 40,7% ed Energia 21,2%), mentre gli item motivazionali e l'appetito presentano un marcato ceiling effect (~60% di risposte invariate su valori alti). La Qualità del Sonno risente invece selettivamente del debito logistico del Giorno 1 (25,3% della squadra con ≤ 6 h di sonno all'arrivo contro il 3,8% dal Giorno 2).",
          },
          {
            lead: "Soglie statiche di squadra cieche ai profili estremi:",
            detail:
              "con baseline individuali che spaziano da 27,6 ± 1,4 a 20,3 ± 2,4, solo il passaggio allo Z-Score intra-individuale evita falsi positivi/negativi e fa emergere la relazione inversa (r = −0,24 vs −0,02 grezzo) tra ridotta prontezza mattutina e amplificazione dell'RPE nelle sedute della stessa giornata.",
          },
        ]}
        takeHome="Un sistema di triage mattutino efficace non deve allertare lo staff su una soglia fissa del punteggio totale, ma monitorare lo Z-Score individuale delle singole sottoscale neuromuscolari (Body Condition ed Energia), separando il debito di sonno da viaggio del Giorno 1 dalla reale fatica meccanica cumulativa."
        signature="RDM Research · 2021"
      />

      {/* BIBLIOGRAPHY */}
      <ResearchBibliography references={WELLNESS_REFERENCES} />

      {/* CONSULTING BRIDGE */}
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
