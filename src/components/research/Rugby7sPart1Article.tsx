import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart1TotalTime,
  Chart2EffectiveTime,
  Chart3WorkRest,
  Chart4SequencesAndDuration,
  Chart5DurationDistribution,
  Chart6RecoveryDistribution,
  Chart7TeamDistribution,
  Chart8CriticalBandComparison,
} from "./Rugby7sPart1Charts";

interface Rugby7sPart1ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart1Article({ article }: Rugby7sPart1ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Series Index Bar (12 Chapters) */}
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      {/* Main Scientific Text */}
      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A — INTRODUZIONE */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // INTRODUZIONE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Il Rugby Sevens: evoluzione, densità di campo e modello di
            prestazione
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Le discipline della palla ovale presentano caratteristiche uniche
              nel panorama sportivo internazionale. Accanto alla tradizione del{" "}
              <strong>Rugby Union</strong> (rugby a 15), negli ultimi anni il{" "}
              <strong>Rugby Sevens</strong> (rugby a 7) ha conosciuto uno
              sviluppo parallelo straordinario, affermandosi come disciplina
              autonoma con una propria identità tecnico-tattica e fisiologica.
            </p>
            <p>
              La sua storia è antica (<strong>1883, Melrose, Scozia</strong>),
              ma il Rugby Sevens ha compiuto il salto definitivo nella
              dimensione globale con la nascita delle{" "}
              <strong>World Series nel 1999</strong>: una formula dinamica e
              spettacolare articolata su due giornate di gara in tappe
              distribuite in tutti i Continenti. Proprio la sua struttura ha
              permesso l&apos;affermazione ad altissimo livello anche di nazioni
              tradizionalmente emergenti nel rugby a 15, fino al traguardo
              storico dell&apos;ingresso nel programma olimpico ai{" "}
              <strong>Giochi di Rio 2016</strong>.
            </p>
            <p>
              La bassa densità di giocatori sul terreno di gioco (14 atleti
              complessivi su un campo regolamentare da rugby a 15) rende la{" "}
              <strong>componente fisica</strong> assolutamente centrale nella
              prestazione, tanto più considerando la formula del torneo su due
              giorni consecutivi con più partite ravvicinate. Comprendere qual è
              il reale <strong>modello di prestazione</strong> del Rugby Sevens
              internazionale diventa quindi il punto di partenza imprescindibile
              per orientare con rigore metodi, mezzi e carichi di allenamento.
            </p>
            <p>
              I dati presentati in questa collana derivano dall&apos;attività
              internazionale europea monitorata nel sessennio{" "}
              <strong>2014–2020</strong>, su una base di oltre{" "}
              <strong>100 partite</strong> ufficiali e circa{" "}
              <strong>1.200 sequenze di gioco</strong> analizzate.
            </p>
          </div>
        </section>

        {/* SEZIONE B — SEQUENZE DI GIOCO: TEMPO TOTALE, TEMPO EFFETTIVO E WORK:REST */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // TEMPI DI GARA &amp; RAPPORTO WORK : REST
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Sequenze di Gioco: Tempo Totale, Tempo Effettivo e Work : Rest
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              A differenza del rugby a 15, all&apos;interno di una sequenza di
              gioco del Rugby Sevens i momenti di recupero reale sono
              estremamente rari. Il numero ridotto di giocatori in campo impone
              a ogni atleta l&apos;urgenza costante di rientrare immediatamente
              nel gioco, sia in fase di attacco sia in fase difensiva, senza
              possibilità di estraniarsi dall&apos;azione — confermando il
              profilo intermittente ad altissima densità e le finestre critiche
              (<em>Worst-Case Scenarios</em>) descritti nella letteratura
              internazionale sul Sevens (<em>Higham et al., 2012</em>;{" "}
              <em>Ross, Gill &amp; Cronin, 2014</em>;{" "}
              <em>Furlan et al., 2015</em>).
            </p>
            <p>
              L&apos;analisi del <strong>Total Time</strong> (durata complessiva
              della gara, comprensiva delle interruzioni ma escluso
              l&apos;intervallo tra i due tempi) evidenzia una durata media del
              match di <strong>950 secondi</strong> (15 minuti e 50 secondi,
              dev.st 69 s), suddivisi in <strong>467 s</strong> nel 1° tempo
              (dev.st 52 s) e <strong>484 s</strong> nel 2° tempo (dev.st 95 s).
              Nel secondo tempo si osserva una deviazione standard sensibilmente
              più elevata, segno di una maggiore variabilità e oscillazione
              della durata legata alle fasi decisive dell&apos;incontro.
            </p>
          </div>

          <Chart1TotalTime />

          <div className="space-y-4">
            <p>
              Analizzando il <strong>Tempo Effettivo di gioco</strong> (Effective
              Time), la media dell&apos;intero match si attesta a{" "}
              <strong>443 secondi</strong> (dev.st 46 s), con una ripartizione
              molto equilibrata tra <strong>1° Half (219 s, dev.st 33 s)</strong>{" "}
              e <strong>2° Half (223 s, dev.st 58 s)</strong> — anche in questo
              caso con una dispersione più ampia nella seconda frazione.
            </p>
          </div>

          <Chart2EffectiveTime />

          <div className="space-y-4">
            <p>
              Dal confronto tra tempo effettivo e tempo totale emerge un{" "}
              <strong>rapporto Work : Rest</strong> estremamente stabile
              nell&apos;arco della partita: <strong>47% Work / 53% Rest</strong>{" "}
              sul match intero e nel 1° tempo, e{" "}
              <strong>46% Work / 54% Rest</strong> nel 2° tempo — un rapporto
              sostanzialmente vicino all&apos;<strong>1 : 1</strong>.
            </p>
          </div>

          <Chart3WorkRest />
        </section>

        {/* SEZIONE C — NUMERO, DURATA MEDIA E DISTRIBUZIONE PER FASCE */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // FREQUENZA &amp; DURATA DELLE SEQUENZE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Numero, Durata Media e Distribuzione per Fasce delle Sequenze
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Sull&apos;intero campione di circa <strong>1.200 sequenze</strong>,
              una gara internazionale europea presenta mediamente{" "}
              <strong>15 sequenze di gioco</strong> (dev.st 2) con una durata
              media di <strong>29 secondi</strong> (dev.st 3 s). Dividendo i due
              tempi si registrano <strong>7 sequenze</strong> nel 1° tempo
              (durata media 29 s, dev.st 4 s) e <strong>7 sequenze</strong> nel
              2° tempo (durata media 28 s, dev.st 5 s): la somma sul match
              intero risulta pari a 15 per effetto dei decimali non mostrati
              nelle medie per singolo tempo.
            </p>
            <p>
              La notevole costanza prestativa tra primo e secondo tempo è
              favorita sia dalla durata complessivamente ridotta della partita,
              sia dal regolamento che consente di sostituire fino al{" "}
              <strong>70% dei giocatori in campo</strong> (5 cambi su 7 atleti),
              permettendo di mantenere elevati i ritmi nella seconda metà di
              gara.
            </p>
          </div>

          <Chart4SequencesAndDuration />

          <div className="space-y-4">
            <p>
              Per comprendere la reale distribuzione dello sforzo, le sequenze
              sono state suddivise in <strong>5 classi incrementali da 20″</strong>{" "}
              (<code>&lt;20″</code>, <code>20″-40″</code>, <code>40″-60″</code>,{" "}
              <code>60″-80″</code>, <code>&gt;80″</code>). Sul match intero il{" "}
              <strong>42%</strong> delle sequenze dura meno di 20 secondi e il{" "}
              <strong>34%</strong> si colloca tra 20 e 40 secondi, mentre nel 2°
              tempo cresce leggermente l&apos;incidenza delle azioni brevi{" "}
              <code>&lt;20″</code> (44% contro 39% del 1° tempo).
            </p>
          </div>

          <Chart5DurationDistribution />
        </section>

        {/* SEZIONE D — DISTRIBUZIONE DELLE PAUSE DI RECUPERO */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE D // PAUSE DI RECUPERO &amp; EVIDENZE ENERGETICHE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Distribuzione delle Pause di Recupero tra le Sequenze
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Escludendo l&apos;intervallo regolamentare di circa 2 minuti tra
              primo e secondo tempo, l&apos;analisi delle pause di recupero tra
              una sequenza e la successiva mostra un profilo altrettanto
              strutturato e costante tra 1° Half, 2° Half e Match intero, con la
              fascia prevalente concentrata tra <strong>20″ e 60″</strong>{" "}
              (34% tra 20″-40″ e 31% tra 40″-60″ sul match intero).
            </p>
          </div>

          <Chart6RecoveryDistribution />

          {/* Box Sintesi Evidenze Energetiche */}
          <div className="my-8 rounded-2xl border border-[#185CFF]/30 bg-[#0B1528] p-6 text-white shadow-lg sm:p-7">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E6FF00]">
              <Zap className="h-4 w-4" />
              Sintesi Evidenze Energetiche — RDM (2021)
            </div>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#38BDF8]">
                  76%
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Le sequenze da <strong>0 a 40″</strong> rappresentano il 76%
                  del totale delle azioni di gioco.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#38BDF8]">
                  ~50%
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  I recuperi <strong>oltre i 40″</strong> costituiscono quasi la
                  metà del totale delle interruzioni.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-2xl font-extrabold text-[#E6FF00]">
                  9%
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Solo il <strong>9%</strong> delle sequenze supera il minuto di
                  gioco continuato (<code>&gt;60″</code>).
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="font-mono text-2xl font-extrabold text-white">
                  ~60″
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  Dopo una segnatura si recupera mediamente <strong>60″</strong>
                  : i recuperi oltre il minuto derivano in larga parte dalle
                  segnature.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEZIONE E — CONFRONTO PER SQUADRA AVVERSARIA (8 NAZIONALI EUROPEE) */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE E // CONFRONTO PER SQUADRA AVVERSARIA
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Confronto tra 8 Nazionali Europee contro la Nazionale Italiana
            Sevens
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Un passaggio fondamentale del modello di prestazione riguarda
              l&apos;influenza dello stile di gioco dell&apos;avversario sulla
              durata delle sequenze. I dati che seguono sono rilevati
              esclusivamente in partite disputate contro la{" "}
              <strong>Nazionale Italiana Sevens</strong>, considerando solo le 8
              Nazionali europee affrontate in un minimo di{" "}
              <strong>10 partite ciascuna</strong> (Spagna, Georgia, Irlanda,
              Galles, Inghilterra, Germania, Francia e Portogallo): essi
              restituiscono pertanto la specifica interazione prestativa
              emergente da tali incontri.
            </p>
            <p>
              Le differenze risultano immediatamente evidenti: contro{" "}
              <strong>Portogallo (55%)</strong> e <strong>Georgia (54%)</strong>{" "}
              oltre la metà delle sequenze si chiude entro i 20 secondi, mentre
              contro l&apos;<strong>Inghilterra</strong> le sequenze brevi{" "}
              <code>&lt;20″</code> scendono al <strong>20%</strong> a fronte di
              un&apos;impennata delle azioni intermedie{" "}
              <code>20″-60″</code> (<strong>69%</strong>). Analogamente,{" "}
              <strong>Germania (14%)</strong> e <strong>Irlanda (13%)</strong>{" "}
              mostrano la maggiore incidenza di sequenze prolungate oltre il
              minuto di gioco.
            </p>
          </div>

          <Chart7TeamDistribution />
          <Chart8CriticalBandComparison />
        </section>
      </div>

      {/* Chapter Prev / Next Navigation */}
      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 1 // EVIDENZA CHIAVE"
        summary="La partita internazionale di Rugby Sevens dura mediamente 950 s (443 s di gioco effettivo, rapporto Work : Rest 1 : 1,1) articolati in 15 sequenze da ~29 s, con il 76% delle azioni comprese tra 0 e 40 s e forti differenze legate allo stile tattico dell'avversario."
        takeHome="Progettare le esercitazioni sul profilo reale delle sequenze (20–40 s con recuperi incompleti), evitando di tarare i volumi sulla sola durata nominale dei 14 minuti."
        signature="RDM Research · Parte 1"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />

      {/* Author & Hosting Platform Attribution Footer */}
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
