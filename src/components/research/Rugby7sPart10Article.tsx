import { Award, CheckCircle2 } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  ResearchBibliography,
  RUGBY_7S_REFERENCES,
} from "./ResearchBibliography";
import {
  ResearchConclusionAbstract,
  RUGBY_7S_GENERAL_ABSTRACT,
} from "@/components/academy/ResearchConclusionAbstract";
import {
  Chart101UnionVsSevensDistTime,
  Chart102UnionVsSevensActions,
  Chart103MpAndWorkRestGap,
  Chart104SpeedGapBacksUnionVsSevens,
  Chart105ImpactsComparison,
} from "./Rugby7sPart10Charts";

interface Rugby7sPart10ArticleProps {
  article: ResearchArticleMeta;
}

const MASTER_KPIS = [
  { label: "Durata Match / Effettivo", value: "950 s / 443 s", sub: "Work : Rest 1 : 1,1" },
  { label: "Sequenze per Match", value: "15 (29 s)", sub: "76% tra 0\" e 40\"" },
  { label: "Distanza Match / Torneo", value: "1673 m / 10 km", sub: "177 m/min effettivi" },
  { label: "Potenza Metabolica", value: "17,3 W eff.", sub: "10,5 W sul totale" },
  { label: "Acc. Intense (>50% / >75%)", value: "47 s / 18 s", sub: "11% del tempo effettivo" },
  { label: "Alta Velocità (>16 km/h)", value: "~420 m (73 s)", sub: "59 m/min · >20 km/h: 28 m/min" },
  { label: "Azioni Intense (>20 W)", value: "44 (~6/min)", sub: "51% reiterate (<5\" rest)" },
  { label: "CoD Intensi / Impatti", value: "38 CoD · 10 cont.", sub: "Solo 10% CoD 135°–180°" },
];

export function Rugby7sPart10Article({ article }: Rugby7sPart10ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* PARTE A — UNION VS SEVENS */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            PARTE A // CONFRONTO RUGBY UNION (15) VS RUGBY SEVENS (7)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Colmare il gap tra campionato a 15 e torneo internazionale Sevens
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Poiché la quasi totalità degli atleti della Nazionale Italiana
              Sevens milita durante la stagione nei club del massimo campionato
              italiano di <strong>Rugby a 15 (Union)</strong>, mettere a
              confronto diretto i dati dello studio RDM sul massimo campionato
              italiano a 15 con il modello del Rugby Sevens (su{" "}
              <strong>singolo match</strong>, <strong>1 giornata = 3 gare</strong>{" "}
              e <strong>intero torneo su 2 giorni = 6 gare</strong>) — in linea
              con i riferimenti internazionali sulle differenze di densità
              locomotoria, costo metabolico al minuto e struttura delle
              collisioni tra le due discipline (<em>Higham et al., 2012</em>;{" "}
              <em>Suarez-Arrones et al., 2012</em>; <em>Ross et al., 2014</em>)
              — è essenziale per calibrare la transizione atletica.
            </p>
            <p>
              Se una gara di Rugby a 15 copre in media{" "}
              <strong>5756 m</strong> (da 5462 m dei piloni a 6612 m dei mediani
              di mischia) contro i <strong>1673 m</strong> del singolo match
              Sevens, sull&apos;intero torneo Sevens un giocatore accumula{" "}
              <strong>10038 m (+75%)</strong> in <strong>5700 s</strong> contro
              i <strong>5067 s</strong> della gara Union (solo{" "}
              <strong>+12%</strong> di tempo totale!). La densità generale sale
              così da <strong>67 m/min</strong> nell&apos;Union a{" "}
              <strong>106–109 m/min</strong> nel Sevens (<strong>+58% / +62%</strong>).
            </p>
          </div>

          <Chart101UnionVsSevensDistTime />

          <div className="space-y-4">
            <p>
              Il divario cresce ulteriormente sui parametri di alta intensità:
              in un torneo Sevens si accumulano <strong>264 azioni intense &gt;20 W</strong>{" "}
              contro le <strong>134</strong> di una gara Union (
              <strong>+97%</strong>), con densità sul tempo totale superiore del{" "}
              <strong>+75%</strong> (<strong>2,8 vs 1,6 azioni/min</strong>). La
              Potenza Metabolica media supera l&apos;Union del{" "}
              <strong>+64%</strong> sul tempo totale (<strong>10,5 vs 6,4 W</strong>)
              e del <strong>+39%</strong> nel gioco effettivo (
              <strong>17,3 vs 12,4 W</strong>), amplificata dal crollo del
              rapporto recupero/lavoro da <strong>2,8 : 1</strong> nel Rugby a
              15 a <strong>1,1 : 1</strong> nel Sevens.
            </p>
          </div>

          <Chart102UnionVsSevensActions />
          <Chart103MpAndWorkRestGap />

          <div className="space-y-4">
            <p>
              Confrontando il Sevens persino con il solo reparto più veloce del
              Rugby a 15 (i <strong>Backs Union</strong>), a fronte di volumi
              assoluti per singolo match quasi identici (182 vs 170 m &gt;16
              km/h; 60 vs 57 m &gt;20 km/h; 19 vs 21 m &gt;24 km/h), la densità
              normalizzata per minuto di gioco effettivo esplode:{" "}
              <strong>+283%</strong> sopra i 16 km/h, <strong>+322%</strong>{" "}
              sopra i 20 km/h e <strong>+367%</strong> sopra i 24 km/h.
            </p>
          </div>

          <Chart104SpeedGapBacksUnionVsSevens />

          <div className="space-y-4">
            <p>
              Sul piano del <strong>contatto fisico</strong> (escluse le mischie
              ordinate, e tenendo conto che nell&apos;Union prevalgono impatti
              frontali e breakdown prolungati mentre nel Sevens placcaggi
              laterali ad alta velocità), un torneo completo di Sevens espone
              l&apos;atleta a <strong>60 situazioni complessive d&apos;impatto</strong>{" "}
              nei due giorni (24 placcaggi fatti, 18 subiti, 18 breakdown),
              quasi il doppio di un avanti in una singola partita di Rugby a 15
              (31).
            </p>
          </div>

          <Chart105ImpactsComparison />
        </section>

        {/* PARTE B — CONCLUSIONI GENERALI E MASTER DASHBOARD */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            PARTE B // CONCLUSIONI GENERALI &amp; MASTER DASHBOARD (CAPITOLI 1–10)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Sintesi Operativa Finale del Modello di Prestazione del Rugby Sevens
          </h2>

          {/* Master KPI Grid */}
          <div className="mt-6 rounded-2xl border border-[#185CFF]/25 bg-[#0B1528] p-5 text-white shadow-xl sm:p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E6FF00]">
              <Award className="h-4 w-4" />
              MASTER DASHBOARD — RUGBY SEVENS PERFORMANCE MODEL (RDM, 2021)
            </div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MASTER_KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-300">
                    {kpi.label}
                  </p>
                  <p className="mt-1.5 font-mono text-lg font-extrabold text-white">
                    {kpi.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10.5px] text-sky-300">
                    {kpi.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Harmonized 9-point synthesis */}
          <div className="mt-8 space-y-4">
            {[
              {
                title: "Struttura Temporale e Densità (W:R)",
                body: "La partita dura mediamente 950 s (15'50\"), di cui 443 s (7'23\") di gioco effettivo attivo, generando un rapporto Lavoro : Recupero di 1 : 1,1 (contro 1 : 2,8 del Rugby a 15).",
              },
              {
                title: "Architettura delle Sequenze",
                body: "Ogni match conta in media 15 sequenze (7–8 per tempo) della durata media di 29 s. Il 76% delle azioni dura tra 0\" e 40\" (solo il 9% supera i 60\"), mentre quasi il 50% delle pause supera i 40\" (recuperi >60\" legati prevalentemente alle segnature). La distribuzione varia sensibilmente in base allo stile dell'avversario (61%–87% di sequenze 0–40\").",
              },
              {
                title: "Volume Locomotore",
                body: "Si percorrono mediamente 1673 m a partita (106 m/min sul tempo totale — 109 m/min nel 1° tempo — e 177 m/min sul tempo effettivo — 183 m/min nel 1° tempo), senza differenze sostanziali tra Forwards e Backs né dipendenza dalla durata delle sequenze. Sull'intero torneo (6 gare) il volume raggiunge ~10.038 m (+75% rispetto a una gara Union in appena +12% di tempo).",
              },
              {
                title: "Potenza Metabolica e Fattore Limitante",
                body: "La Potenza Metabolica media è di 10,5 W sul tempo totale e 17,3 W nel tempo effettivo (4,5–4,6 W nelle pause). L'accumulo nello stesso tempo di sequenze prolungate (>30\" e >40\") abbatte linearmente la potenza sostenibile (R = -0,95 / -0,96), mentre non si osserva un decadimento lineare dal 1° al 6° match del torneo.",
              },
              {
                title: "Accelerazioni Dipendenti dalla Velocità",
                body: "Valutate in percentuale sulla massima capacità accelerativa alla velocità istantanea, le accelerazioni intense (>50% max) occupano l'11% del tempo effettivo (47 s sul match completo: 25 s nel 1° tempo e 22 s nel 2° tempo; 18 s oltre >75%), mantenendosi estremamente stabili lungo tutte le 6 gare del torneo.",
              },
              {
                title: "Velocità e Sprint",
                body: "In un match si trascorrono in media 73 s sopra i 16 km/h coprendo ~420 m nelle fasce veloci (224 m tra 16–20 km/h, 124 m tra 20–24 km/h, 72 m oltre 24 km/h; densità effettiva 59 m/min >16 km/h e 28 m/min >20 km/h, da +283% a +367% rispetto ai Backs Union). La soglia dei 20 km/h è il vero spartiacque predittivo delle velocità massimali; i picchi >28 km/h (47%) e >30 km/h (27%) durano 3,4–4,6 s e rappresentano eventi tattici decisivi.",
              },
              {
                title: "Azioni Intense e Reiterazioni Glicolitiche",
                body: "Si registrano in media 44 azioni intense (>20 W) per gara (~6/min effettivi; 18% oltre 35 W), di cui il 51% sostenuto da velocità elevate. Mentre il 49% è singolo (seguito da recupero >5\" a ~7 W), il 51% avviene in reiterazione (pause <5\" a 13,3–14,2 W), generando nel 28% dei blocchi sforzi continui da 16 fino a 32 secondi a ~22 W medi che attivano intensamente la glicolisi anaerobica, supportata dalla potenza aerobica nelle pause inter-sequenza.",
              },
              {
                title: "Recupero Intra-Gara e Cambi di Direzione",
                body: "Il 68% del tempo effettivo (295 s) e il 47% del tempo totale (<10 W) scorrono sotto i 20 W. Sul piano neuromuscolare si contano 237 cambi di direzione >30° e 38 cambi intensi >20 W (1 ogni 12\" di gioco), ma solo 4 (10%) avvengono ad angoli chiusi 135°–180°, rendendo insufficiente un condizionamento basato sulle sole navette lineari.",
              },
              {
                title: "Contatti, Possesso ed Efficacia Tecnico-Tattica",
                body: "Escluse le mischie, un giocatore sostiene in media 10 situazioni di contatto per gara (60 nell'intero torneo). Né il possesso palla (correlato moderatamente solo ai punti segnati, R = 0,59) né il risultato finale presentano alcuna correlazione con i volumi o le intensità GPS (R ≈ 0): il modello fisico definisce i requisiti indispensabili per reggere il carico acuto e cronico del torneo, ma a determinare la vittoria è sempre l'efficacia cognitiva e tecnico-tattica nell'esecuzione sotto fatica.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#185CFF]" />
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract {...RUGBY_7S_GENERAL_ABSTRACT} />

      <ResearchBibliography
        title="Riferimenti Bibliografici della Monografia"
        references={RUGBY_7S_REFERENCES}
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
