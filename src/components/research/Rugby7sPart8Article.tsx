import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart81CodVolumeAndDensity,
  Chart82ShuttleAnglesFocus,
} from "./Rugby7sPart8Charts";

interface Rugby7sPart8ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart8Article({ article }: Rugby7sPart8ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // CARICO NEUROMUSCOLARE DEI CAMBI DI DIREZIONE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            CoD &gt;30° totali vs CoD Intensi (&gt;20 W): 1 cambio intenso ogni 12 secondi
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nonostante gli ampi spazi del Rugby Sevens, è raro che un atleta
              percorra lunghe tratte rettilinee senza variazioni di traiettoria.
              Anche quando il singolo cambio d&apos;angolo non viene catturato
              dal solo modello metabolico (se non nella successiva
              riaccelerazione), ogni frenata e deviazione incrementa
              sensibilmente il <strong>carico neuromuscolare eccentrico-concentrico</strong>{" "}
              e la percezione di fatica muscolare.
            </p>
            <p>
              Per una lettura rigorosa, lo studio distingue due categorie: i{" "}
              <strong>CoD &gt;30° totali</strong> (rapportati al{" "}
              <em>tempo totale</em>, poiché avvengono anche durante il
              riposizionamento a gioco fermo) e i{" "}
              <strong>CoD Intensi (&gt;20 W)</strong>, definiti come i cambi di
              direzione seguiti immediatamente da una riaccelerazione sopra i 20
              W (rapportati al solo <em>tempo effettivo</em>). In una partita si
              contano mediamente <strong>237 CoD &gt;30°</strong> (
              <strong>14/min</strong> sul tempo totale) e{" "}
              <strong>38 CoD intensi &gt;20 W</strong> (<strong>5/min</strong>{" "}
              sul tempo effettivo, pari a{" "}
              <strong>1 cambio intenso ogni 12 secondi di gioco attivo</strong>).
            </p>
          </div>

          <Chart81CodVolumeAndDensity />
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // SPECIFICITÀ DEGLI ANGOLI (135°–180°)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché le sole shuttle run a 180° non rispecchiano il modello di gara
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Isolando all&apos;interno dei 38 cambi intensi della partita quelli
              eseguiti ad <strong>angolo molto chiuso (135°–180°)</strong> — i
              tipici dietrofront delle classiche corse a navetta — se ne
              registrano mediamente <strong>soltanto 4 su 38</strong>, ovvero
              appena il <strong>10%</strong> (~10,5%). Il restante 90% dei cambi
              di direzione intensi nel Rugby Sevens si verifica su angoli più
              aperti e dinamici, con velocità di ingresso elevate e adattamenti
              percettivo-decisionali rispetto a compagni e avversari.
            </p>
          </div>

          <Chart82ShuttleAnglesFocus />

          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 8 (CAMBI DI DIREZIONE)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Densità neuromuscolare elevata:</strong> 38 CoD
                intensi &gt;20 W per gara (1 ogni 12 s effettivi), su 237 CoD
                &gt;30° complessivi.
              </li>
              <li>
                • <strong>Specificità geometrica:</strong> privilegiare tagli
                aperti (45°–90°), corse curvilinee e cambi reattivi ad alta
                velocità di ingresso, riservando alle navette 180° solo una
                quota minoritaria del condizionamento.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 8 // EVIDENZA CHIAVE"
        summary="Un giocatore esegue in media 237 cambi di direzione >30° (14/min) e 38 cambi intensi >20 W (1 ogni 12 s effettivi), ma solo 4 su 38 (~10%) avvengono ad angoli chiusi 135°–180° tipici delle shuttle run lineari."
        takeHome="Privilegiare cambi d'angolo aperti (45°–90°), traiettorie curvilinee e tagli reattivi ad alta velocità d'ingresso anziché sole navette a 180°."
        signature="RDM Research · Parte 8"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
