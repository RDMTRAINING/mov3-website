import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart71WorkRestAndPassiveRecoveries,
  Chart72LowPowerZones,
  Chart73NoPlayVsLowPower,
  Chart74GameTimePowerSplit,
} from "./Rugby7sPart7Charts";

interface Rugby7sPart7ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart7Article({ article }: Rugby7sPart7ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // RAPPORTO WORK : REST E RECUPERI PASSIVI LUNGHI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Come si distribuisce davvero il recupero in una partita di Rugby Sevens
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Come emerso dall&apos;analisi delle sequenze di gioco del Capitolo
              1 — e confermato dalla letteratura sulle richieste intermittenti
              del Sevens internazionale (<em>Higham et al., 2012</em>;{" "}
              <em>Ross, Gill &amp; Cronin, 2014</em>;{" "}
              <em>Furlan et al., 2015</em>) — il rapporto medio lavoro/recupero
              del Rugby Sevens si attesta a <strong>1 : 1,1</strong>: per ogni
              100 s di gioco attivo corrispondono mediamente 110 s di non gioco. Osservando però la
              distribuzione tra i diversi incontri, il rapporto{" "}
              <strong>W/R</strong> si concentra soprattutto nelle fasce{" "}
              <strong>0,6–0,8 (29%)</strong> e <strong>0,8–1,0 (38%)</strong>,
              con un ulteriore <strong>27%</strong> di gare in cui il gioco
              attivo supera addirittura il tempo di pausa (&gt;1,0).
            </p>
            <p>
              Se definiamo recupero metabolico tutto il tempo trascorso sotto la
              soglia dei <strong>20 W</strong>, emergono dinamiche molto diverse
              per durata e intensità: i recuperi realmente{" "}
              <strong>passivi (0–5 W) di durata superiore ai 40&quot;</strong> —
              escluso l&apos;intervallo di circa 2 minuti tra 1° e 2° tempo —
              sono mediamente appena <strong>5 in tutta la partita</strong> (
              <strong>3</strong> nel 1° tempo e <strong>2</strong> nella
              ripresa).
            </p>
          </div>

          <Chart71WorkRestAndPassiveRecoveries />
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // FASCE A BASSA POTENZA (&lt;20 W) E GIOCO EFFETTIVO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Tempo di non-gioco vs bassa potenza cinematica intra-gara
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Osservando l&apos;intera durata del match, quasi metà del tempo
              complessivo (<strong>47%</strong>) scorre sotto i{" "}
              <strong>10 W</strong> (<strong>375 s</strong> tra 0–5 W e{" "}
              <strong>265 s</strong> tra 5–10 W, pari a <strong>640 s</strong>{" "}
              totali), mentre un ulteriore <strong>19%</strong> (
              <strong>154 s</strong>) ricade nella fascia intermedia{" "}
              <strong>10–20 W</strong>, che include i micro-recuperi attivi tra
              le azioni intense reiterate (totale sotto i 20 W ={" "}
              <strong>794 s</strong>).
            </p>
          </div>

          <Chart72LowPowerZones />

          <div className="space-y-4">
            <p>
              Mettendo a confronto il tempo medio di non-gioco (
              <strong>499 s</strong>) con i secondi complessivi sotto i 20 W (
              <strong>794 s</strong>), emerge un dato operativo fondamentale:
              durante il <strong>gioco attivo</strong>, i giocatori trascorrono
              mediamente <strong>295 s sotto i 20 W</strong>, pari al{" "}
              <strong>68% del tempo effettivo di gioco</strong> (mentre il
              restante <strong>32%</strong>, pari a <strong>141 s</strong>,
              viene speso sopra i 20 W). In questa finestra cinematica sotto
              soglia non vi è tuttavia solo ristoro: vi rientrano le fasi
              tattiche di posizionamento e gli interventi statici o di forza
              specifica nel contatto.
            </p>
          </div>

          <Chart73NoPlayVsLowPower />
          <Chart74GameTimePowerSplit />

          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 7 (RECUPERO)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Pochissimi recuperi passivi lunghi:</strong> solo 5
                finestre 0–5 W &gt;40&quot; a partita (3 nel 1°H, 2 nel 2°H):
                l&apos;atleta deve saper recuperare in movimento (5–15 W).
              </li>
              <li>
                • <strong>Densità reale &gt;20 W:</strong> nel tempo effettivo,
                il 32% (141 s) supera i 20 W mentre il 68% (295 s) si colloca
                sotto soglia tra posizionamento tattico, recupero attivo e
                fasi di contatto.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 7 // EVIDENZA CHIAVE"
        summary="I recuperi passivi lunghi (0–5 W >40″) sono appena 5 per partita (3 nel 1° tempo, 2 nel 2°); sul tempo totale il 47% scorre sotto i 10 W e il 68% del tempo effettivo (295 s) si colloca sotto i 20 W tra posizionamento tattico, recupero attivo e fasi di contatto."
        takeHome="Allenare l'efficienza del recupero attivo in movimento (5–15 W) piuttosto che basare le sedute su pause passive prolungate."
        signature="RDM Research · Parte 7"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
