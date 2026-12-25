import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart41AccDecPercentages,
  Chart42SecondsAccThresholds,
  Chart43CollectiveAccScatter,
  Chart44ThreePlayersProfile,
  Chart45TriplePlayerScatter,
  Chart46TournamentAvgAcc,
  Chart47TwelveTournamentsBand,
} from "./Rugby7sPart4Charts";

interface Rugby7sPart4ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart4Article({ article }: Rugby7sPart4ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // SOGLIE FISSE VS SOGLIE VELOCITÀ-DIPENDENTI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché la soglia fissa di 2,5 m/s² non basta per leggere le accelerazioni
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nella pratica comune di analisi GPS si utilizza spesso una soglia
              assoluta fissa (tipicamente <strong>2,5 m/s²</strong> o{" "}
              <strong>3,0 m/s²</strong>) per conteggiare le accelerazioni
              intense. Questo approccio presenta però un limite biomeccanico
              evidente: la capacità massima di accelerazione di un atleta
              decresce linearmente all&apos;aumentare della velocità di partenza.
              Produrre 2,5 m/s² da fermo rappresenta uno sforzo moderato, mentre
              produrre 2,0 m/s² quando si sta già correndo a 22 km/h costituisce
              uno sforzo neuromuscolare massimale.
            </p>
            <p>
              Per superare questa distorsione — in linea con l&apos;approccio
              metodologico sulle accelerazioni percentuali dipendenti dalla
              velocità di avvio introdotto da{" "}
              <em>Sonderegger, Tschopp &amp; Taube (2016)</em> — lo studio
              adotta <strong>soglie relative alla velocità iniziale</strong>:
              classificando come intense le accelerazioni superiori al{" "}
              <strong>50% (&gt;50%)</strong> e come sub-massimali/estreme quelle
              superiori al <strong>75% (&gt;75%)</strong> della massima
              accelerazione esprimibile a quella specifica velocità di corsa.
            </p>
          </div>
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // INCIDENZA SUL TEMPO DI GARA E QUANTIFICAZIONE IN SECONDI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Accelerazioni e decelerazioni intense: quanto pesano davvero nel match
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Osservando la percentuale di tempo trascorso in accelerazione e
              decelerazione intensa, lo scarto tra Tempo Totale e Tempo Effettivo
              è netto: sul <strong>Game Time</strong>, le accelerazioni intense
              occupano il <strong>27%</strong> dell&apos;intero match (
              <strong>29%</strong> nel 1° Half, <strong>26%</strong> nel 2°
              Half), affiancate da una quota quasi speculare di decelerazioni
              intense pari al <strong>26%</strong> (<strong>26%</strong> nel 1°
              Half, <strong>25%</strong> nel 2° Half). Oltre metà del tempo
              effettivo di gioco è dunque dominato da variazioni brusche di
              velocità.
            </p>
          </div>

          <Chart41AccDecPercentages />

          <div className="space-y-4">
            <p>
              Passando alla quantificazione in secondi con le soglie
              velocità-dipendenti, l&apos;atleta accumula in media{" "}
              <strong>47 s</strong> di accelerazione{" "}
              <strong>&gt;50%</strong> nell&apos;intero match (
              <strong>25 s</strong> nel 1° tempo e <strong>22 s</strong> nel 2°
              tempo, pari all&apos;<strong>11%</strong> dei 436 s di tempo
              effettivo), di cui <strong>18 s</strong> oltre la fascia critica{" "}
              <strong>&gt;75%</strong> (<strong>10 s</strong> nel 1° Half e{" "}
              <strong>8 s</strong> nel 2° Half).
            </p>
          </div>

          <Chart42SecondsAccThresholds />
        </section>

        {/* SEZIONE C */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // DATO COLLETTIVO VS PROFILAZIONE INDIVIDUALE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Il paradosso statistico tra squadra (R = -0,11) e singolo atleta
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Mettendo in relazione i secondi di accelerazione{" "}
              <strong>&gt;50%</strong> e <strong>&gt;75%</strong> sull&apos;intero
              campione collettivo di squadra, la correlazione appare del tutto
              assente (<strong>R = -0,11</strong>). Un osservatore frettoloso
              potrebbe concludere che le due fasce siano indipendenti.
            </p>
          </div>

          <Chart43CollectiveAccScatter />

          <div className="space-y-4">
            <p>
              Quando però si disaggrega il dato per singolo giocatore su{" "}
              <strong>32 partite</strong>, lo scenario cambia completamente: ogni
              atleta possiede una propria firma neuromuscolare (<strong>Player 1</strong>{" "}
              27 s &gt;50% e 10 s &gt;75%, quota 27%; <strong>Player 2</strong>{" "}
              22 s e 7 s, quota 24%; <strong>Player 3</strong> 23 s e 10 s,
              quota <strong>31%</strong>). Nei singoli profili riemergono
              correlazioni positive ben definite — da <strong>R = 0,30</strong>{" "}
              (Player 2) e <strong>R = 0,50</strong> (Player 1) fino a{" "}
              <strong>R = 0,82</strong> in Player 3. È la dimostrazione pratica
              di come il dato aggregato di squadra possa mascherare relazioni
              individuali fortissime.
            </p>
          </div>

          <Chart44ThreePlayersProfile />
          <Chart45TriplePlayerScatter />
        </section>

        {/* SEZIONE D */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE D // TENUTA ACCELERATIVA SU 12 TORNEI INTERNAZIONALI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Stabilità neuromuscolare dal Match 1 al Match 6
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Analizzando l&apos;andamento medio dei secondi di accelerazione{" "}
              <strong>&gt;50%</strong> lungo le 6 partite di torneo, la curva è
              sorprendentemente piatta: <strong>24, 23, 25, 25, 25 e 23 s</strong>.
              Estendendo lo sguardo a tutti i <strong>12 tornei internazionali</strong>{" "}
              del dataset (Lodz 2019, Colomiers, Universiade, Mosca 2019,
              Algarve 2019, Tours, Exeter 2018, Marcoussis, Roma Sevens, Mosca
              2018, Exeter 2017 e Mosca 2017), quasi tutte le prestazioni si
              addensano in un corridoio stabile tra <strong>21 e 29 s</strong>,
              con un solo picco isolato a <strong>35 s</strong> nel Match 3 di
              Marcoussis.
            </p>
          </div>

          <Chart46TournamentAvgAcc />
          <Chart47TwelveTournamentsBand />

          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 4 (ACCELERAZIONI &amp; DECELERAZIONI)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Metodologia di soglia:</strong> preferire soglie
                velocità-dipendenti (&gt;50% e &gt;75% del massimo) rispetto a
                soglie fisse in m/s² per non sottostimare gli spunti lanciati.
              </li>
              <li>
                • <strong>Equilibrio meccanico:</strong> accelerazioni (27%) e
                decelerazioni (26%) pesano in modo equivalente sul tempo
                effettivo, richiedendo pari attenzione alla forza eccentrica e
                alla tolleranza muscolo-tendinea.
              </li>
              <li>
                • <strong>Monitoraggio individuale:</strong> valutare sempre il
                rapporto &gt;50% / &gt;75% sul singolo atleta, non solo sulla
                media collettiva.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 4 // EVIDENZA CHIAVE"
        summary="Valutate con soglie velocità-dipendenti (>50% e >75% max), le accelerazioni intense (27% Game Time; 47 s/match) e le decelerazioni (26%) coprono oltre metà del gioco attivo, mantenendosi stabili lungo 12 tornei (21–29 s) con forti firme individuali nascoste nel dato collettivo."
        takeHome="Superare le soglie fisse in m/s² e monitorare sempre il rapporto >50% / >75% sul profilo del singolo giocatore."
        signature="RDM Research · Parte 4"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
