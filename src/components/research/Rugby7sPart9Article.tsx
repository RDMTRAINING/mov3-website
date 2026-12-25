import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart91SampleOverview,
  Chart92PossessionDurationDist,
  Chart93PossessionPointsScatters,
  Chart94PossessionByOutcome,
  Chart95GpsVsPossession,
  Chart96GpsVsResult,
} from "./Rugby7sPart9Charts";

interface Rugby7sPart9ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart9Article({ article }: Rugby7sPart9ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // CAMPIONE ANALIZZATO: 90 TEMPI &amp; 532 POSSESSI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Struttura e durata dei possessi nel Rugby Sevens internazionale
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Per incrociare con la massima precisione i dati di{" "}
              <em>match analysis</em> con la telemetria GPS su finestre di 3–4
              minuti effettivi, sono stati esaminati{" "}
              <strong>90 singoli tempi di gara</strong> (34 vinti, 50 persi, 6
              pareggiati) e <strong>532 possessi complessivi</strong>: 255
              dell&apos;Italia Sevens (campione omogeneo, durata media{" "}
              <strong>20 s</strong>) e 277 delle squadre avversarie (campione
              eterogeneo, durata media <strong>22 s</strong>).
            </p>
            <p>
              In media il possesso occupa <strong>82 s (44%)</strong> per
              frazione contro <strong>103 s (56%)</strong> di fase difensiva. La
              distribuzione delle durate conferma la rapidità del Sevens: il{" "}
              <strong>60%</strong> dei possessi Italia dura meno di 20 secondi
              (27% &lt;10&quot; e 33% tra 10&quot;–20&quot;), mentre gli
              avversari sostengono una quota leggermente superiore di possessi
              lunghi oltre i 45&quot; (10% vs 6%).
            </p>
          </div>

          <Chart91SampleOverview />
          <Chart92PossessionDurationDist />
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // POSSESSO PALLA, PUNTI ED ESITO SPORTIVO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Avere più possesso aiuta a segnare, ma non garantisce la vittoria
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Incrociando la percentuale di possesso con la{" "}
              <strong>differenza punti</strong> della frazione non emerge alcuna
              correlazione lineare (<strong>R = 0,10</strong>): si osservano
              molti tempi persi pur disponendo di oltre il 50% di possesso e
              frazioni vinte con possesso ridotto. Esiste invece una
              correlazione moderata tra possesso e{" "}
              <strong>punti segnati (R = 0,59)</strong>, più contenuta tra
              possesso avversario e punti subiti (<strong>R = 0,46</strong>) e
              tra durata media del possesso e punti fatti (
              <strong>R = 0,41</strong>).
            </p>
            <p>
              Nelle gare vinte il possesso medio è nettamente più elevato
              rispetto alle sconfitte (<strong>58% ± 19%</strong> vs{" "}
              <strong>35% ± 14%</strong>; pareggi <strong>43% ± 11%</strong>),
              ma la forte variabilità relativa (32%–40% della media) ribadisce
              che la variabile decisiva resta l&apos;<strong>efficacia tecnico-tattica</strong>{" "}
              in attacco e in difesa.
            </p>
          </div>

          <Chart93PossessionPointsScatters />
          <Chart94PossessionByOutcome />
        </section>

        {/* SEZIONE C */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // INDIPENDENZA TOTALE DELL&apos;OUTPUT GPS (10 CORRELAZIONI ≈ 0)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché i parametri GPS non dipendono né dal possesso né dal risultato
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Mettendo in relazione la percentuale di possesso (0–100%) con i{" "}
              <strong>5 parametri GPS fondamentali</strong> (Distanza Totale,
              Potenza Metabolica sul Game Time, Numero di Azioni Intense,
              Secondi &gt;16 km/h e Accelerazioni Intense &gt;50%), emerge
              un&apos;assenza totale di correlazione (<strong>R tra 0,02 e 0,17</strong>).
              Nel Sevens attaccare e difendere impongono il medesimo dispendio
              locomotore: si registrano ad esempio ~24 s di accelerazioni
              intense tanto col 10% quanto col 90% di possesso.
            </p>
          </div>

          <Chart95GpsVsPossession />

          <div className="space-y-4">
            <p>
              Identica indipendenza emerge incrociando i 5 parametri GPS con il{" "}
              <strong>risultato della frazione</strong> (differenza punti da -40
              a +40): tutte le correlazioni sono praticamente nulle (
              <strong>R da -0,06 a 0,07</strong>, con Potenza Metabolica a{" "}
              <strong>R = 0,002</strong>). Correre più metri o produrre più Watt
              non fa vincere la partita: il modello fisico è lo strumento
              indispensabile per programmare la preparazione e monitorare il
              carico acuto/cronico nel torneo, ma non può mai giudicare la
              qualità della prestazione sganciata dalla sfera cognitiva, tecnica
              e tattica.
            </p>
          </div>

          <Chart96GpsVsResult />

          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 9 (POSSESSO &amp; RISULTATO)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Equivalenza fisica attacco/difesa:</strong> nessuna
                correlazione tra possesso e carico GPS (R = 0,02–0,17).
              </li>
              <li>
                • <strong>GPS ≠ Risultato:</strong> i parametri fisici sono
                indipendenti dallo scarto punti (R ≈ 0); la condizione fisica è
                un prerequisito abilitante, la vittoria nasce dall&apos;efficacia
                decisionale e tecnico-tattica.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 9 // EVIDENZA CHIAVE"
        summary="Su 90 tempi e 532 possessi, né il possesso palla (correlato moderatamente solo ai punti segnati, R = 0,59) né lo scarto punti presentano correlazione con alcun parametro GPS (R da -0,06 a +0,17): attaccare e difendere richiedono lo stesso dispendio locomotore."
        takeHome="Usare il GPS per gestire il carico e la tolleranza del torneo, senza mai giudicare la qualità tecnico-tattica della partita dai soli metri o Watt."
        signature="RDM Research · Parte 9"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
