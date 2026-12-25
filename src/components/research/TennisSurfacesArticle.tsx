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
  Chart1GpsSurfaceComparison,
  Chart2ImuSurfaceSignature,
  Chart3AtpInvariantsAndGap,
  Chart4TransitionProtocol,
} from "./TennisSurfacesCharts";

interface TennisSurfacesArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "45,9 m/min",
    label: "Massima densità locomotoria e metabolica (5,08 m/min HML) su Terra Rossa",
  },
  {
    value: "25,4% TL High",
    label: "Massima quota di carico meccanico esplosivo/eccentrico >1,5 g su Cemento",
  },
  {
    value: "3.676 AU",
    label: "Massimo volume meccanico ed eccentrico cumulato (198,4 frenate HI) su Erba 3 su 5",
  },
  {
    value: "~75% · ~40,5%",
    label: "Le due Invarianti ATP su ogni terreno (Recovery <5 W/kg e Ratio VHML/HML)",
  },
];

const TENNIS_REFERENCES: BibliographyEntry[] = [
  {
    authors:
      "di Prampero, P. E., Fusi, S., Sepulcri, L., Morin, J. B., Belli, A., & Antonutto, G. (2005).",
    title: "Sprint running: A new energetic approach.",
    journal: "Journal of Experimental Biology, 208(14), 2809–2816.",
  },
  {
    authors: "Kovacs, M. S. (2007).",
    title: "Tennis physiology: Training the competitive athlete.",
    journal: "Sports Medicine, 37(3), 189–198.",
  },
  {
    authors:
      "Murias, J. M., Lanatta, D., Arcuri, C. R., & Laiño, F. A. (2007).",
    title:
      "Metabolic and functional responses playing tennis on different surfaces.",
    journal: "Journal of Strength and Conditioning Research, 21(1), 112–117.",
  },
  {
    authors:
      "Fernandez-Fernandez, J., Sanz-Rivas, D., Sanchez-Muñoz, C., Pluim, B. M., Tiemessen, I., & Mendez-Villanueva, A. (2009).",
    title:
      "A comparison of the activity profile and physiological demands between advanced and recreational veteran tennis players / playing surfaces.",
    journal: "Medicine & Science in Sports & Exercise / Sports Medicine.",
  },
  {
    authors:
      "Osgnach, C., Poser, S., Bernardini, R., Rinaldo, R., & di Prampero, P. E. (2010).",
    title:
      "Energy cost and metabolic power in elite soccer: A new match analysis approach.",
    journal: "Medicine & Science in Sports & Exercise, 42(1), 170–178.",
  },
  {
    authors:
      "Reid, M., Duffield, R., Dawson, B., Baker, J., & Crespo, M. (2013).",
    title:
      "Quantification of the physiological and performance characteristics of on-court tennis drills.",
    journal: "British Journal of Sports Medicine, 47(1), e1 / JSCR.",
  },
  {
    authors: "Murphy, A. P., Duffield, R., Kellett, A., & Reid, M. (2016).",
    title:
      "A comparison of the perceptual and technical demands of tennis training, simulated match play, and competitive tournaments.",
    journal:
      "International Journal of Sports Physiology and Performance, 11(1), 40–47.",
  },
  {
    authors:
      "Harper, D. J., McBurnie, A. J., Santos, T. D., Eriksrud, O., Evans, M., Cohen, D. D., Rhodes, D., Carling, C., & Kiely, J. (2022).",
    title:
      "Biomechanical and neuromuscular performance requirements of horizontal deceleration: A review with implications for random intermittent multi-directional sports.",
    journal: "Sports Medicine, 52(10), 2321–2354.",
  },
];

export function TennisSurfacesArticle({ paper }: TennisSurfacesArticleProps) {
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

      {/* Methodological Transparency Callout */}
      <div className="mb-8 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 text-sm leading-relaxed text-slate-700">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
          NOTA METODOLOGICA // CAMPIONE LONGITUDINALE &amp; FORMATO SET
        </p>
        <p className="mt-2">
          Il presente <em>Single-Subject Longitudinal Case Study</em> analizza un{" "}
          <strong>Atleta Pro — Circuito ATP (Caso Studio Longitudinale)</strong>{" "}
          lungo <strong>62 Match Ufficiali ATP</strong> monitorati integralmente
          tramite <strong>IMU triassiale 3D</strong> (<code>35 Hard</code>,{" "}
          <code>20 Clay</code>, <code>7 Grass</code>), di cui{" "}
          <strong>55 Match Outdoor</strong> con copertura satellitare{" "}
          <strong>GPS</strong> valida (<code>28 Hard Outdoor</code>,{" "}
          <code>20 Clay</code>, <code>7 Grass</code>), poiché{" "}
          <strong>7 match su Cemento si sono svolti in arene Indoor</strong> dove
          il solo canale inerziale IMU garantisce continuità metrologica. Inoltre,
          i match su <strong>Erba (n = 7)</strong> corrispondono a formato{" "}
          <strong>Slam (3 set su 5, durata media 149,4 min)</strong>: lungo
          tutto lo studio distinguiamo rigorosamente l&apos;
          <strong>effetto puro della superficie</strong> (letto tramite metriche
          relativizzate al minuto e percentuali:{" "}
          <code>TL/min</code>, <code>TL% High</code>, <code>m/min</code>,{" "}
          <code>HML/min</code>, <code>VHML/min</code>) dall&apos;
          <strong>effetto combinato Superficie × Formato 3 su 5</strong> sui
          volumi cumulativi assoluti.
        </p>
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
              1. Perché la superficie riscrive il carico esterno
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Densità metabolica vs volume cumulativo (GPS)
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. La firma meccanica triassiale IMU (62 match)
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Le due invarianti ATP &amp; gap allenamento-gara
            </a>
          </li>
          <li>
            <a href="#sezione-5" className="hover:text-[#185CFF]">
              5. Protocollo di transizione tra superfici
            </a>
          </li>
          <li>
            <a href="#riferimenti" className="hover:text-[#185CFF]">
              Abstract conclusivo &amp; Riferimenti bibliografici
            </a>
          </li>
        </ol>
      </nav>

      {/* SECTION 1 */}
      <section id="sezione-1" className="scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 01 // VINCOLO GEOMETRICO &amp; SINERGIA SENSORIALE
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Perché la Superficie Riscrive il Carico Esterno (e Perché il Solo GPS
          2D Non Basta)
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nel tennis professionistico d&apos;élite la superficie di gioco non è un
          semplice sfondo tattico, ma un modulatore diretto della biomeccanica e
          del costo energetico dell&apos;atleta (<em>Kovacs, 2007</em>;{" "}
          <em>Murias et al., 2007</em>; <em>Fernandez-Fernandez et al., 2009</em>
          ). L&apos;interazione scarpa-superficie — determinata dal coefficiente
          d&apos;attrito traslazionale — e le caratteristiche di velocità e
          rimbalzo della palla modificano simultaneamente la durata media degli
          scambi e la strategia neuromuscolare di arresto: frenata bloccata ad
          alto attrito sul cemento, scivolata controllata sulla terra battuta e
          gioco a baricentro ribassato sull&apos;erba.
        </p>
        <p className="leading-relaxed text-slate-700">
          Tuttavia, quantificare queste differenze con la sola velocità satellitare
          genera una distorsione sistematica. Sul vincolo geometrico del campo da
          singolare (<strong>23,77 × 8,23 m</strong>), la grande maggioranza
          degli spostamenti si risolve entro <strong>3–5 metri</strong>: le
          soglie classiche di corsa ad alta velocità lineare (
          <code>HSR &gt;20 km/h</code>) producono falsi negativi perché
          l&apos;atleta non dispone dello spazio necessario a raggiungere picchi
          velocitari da campo grande (<em>Reid et al., 2013</em>), e nei tornei
          indoor (<strong>7 match su cemento</strong> nel nostro dataset) il
          canale GPS subisce blackout completo.
        </p>
        <p className="leading-relaxed text-slate-700">
          Solo l&apos;integrazione tra{" "}
          <strong>
            Potenza Metabolica GPS outdoor (<code>HML &gt;25,5 W/kg</code>,{" "}
            <code>VHML &gt;50 W/kg</code>; <em>di Prampero et al., 2005</em>;{" "}
            <em>Osgnach et al., 2010</em>)
          </strong>{" "}
          e{" "}
          <strong>
            Accelerometria Triassiale IMU (<code>Training Load 3D</code>, fascia
            esplosiva <code>TL High &gt;1,5 g</code> ed eventi{" "}
            <code>High Decel</code> con soglia <code>−0,85 G</code> per{" "}
            <code>≥ 0,5 s</code>)
          </strong>{" "}
          permette di leggere simultaneamente il costo energetico delle
          ripartenze brevi e lo stress tendineo multi-planare. Nel nostro dataset
          emergono in media <strong>201 eventi per match</strong> tra split-step,
          rotazioni e arresti in <em>open-stance</em> totalmente invisibili al
          GPS lineare, che intercetta solo <strong>99 eventi</strong>{" "}
          <code>&gt;±3,5 m/s²</code> contro <strong>267–300 impulsi IMU 3D</strong>{" "}
          con una netta dominanza decelerativa (<strong>+22%</strong>).
        </p>
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // PROFILO SATELLITARE OUTDOOR (N = 55 MATCH)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Densità Metabolica vs Volume Cumulativo: Il Confronto GPS tra Cemento,
          Terra Rossa ed Erba
        </h2>
        <p className="leading-relaxed text-slate-700">
          Separare le metriche di intensità al minuto dai volumi cumulativi
          svela immediatamente due gerarchie distinte tra le tre superfici
          outdoor:
        </p>
        <ul className="space-y-3 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            <strong>
              Terra Rossa (Clay, <code>n = 20</code>, durata media{" "}
              <code>106,8 min</code>):
            </strong>{" "}
            registra la distanza totale media più contenuta per via del formato
            2 su 3 (<code>4.890 ± 1.417 m</code>), ma impone la{" "}
            <strong>massima densità locomotoria (45,9 m/min)</strong> e
            soprattutto la <strong>massima intensità metabolica al minuto</strong>
            : <strong>5,08 m/min in HML</strong> (<code>547 m</code> medi, pari
            all&apos;<strong>11,0%</strong> dell&apos;intera distanza percorsa,{" "}
            <strong>+21,8%</strong> rispetto ai <code>4,17 m/min</code> del
            cemento) e <strong>2,06 m/min in VHML &gt;50 W/kg</strong> (
            <code>221 m</code>). Scambi più lunghi e angoli aperti costringono a
            ripetere continuamente cicli di accelerazione-recupero ad alto costo
            energetico.
          </li>
          <li className="leading-relaxed">
            <strong>
              Cemento Outdoor (Hard, <code>n = 28</code>, durata media{" "}
              <code>123,1 min</code>):
            </strong>{" "}
            presenta un volume medio di <code>5.294 ± 1.580 m</code> con la
            densità al minuto più bassa (<code>43,3 m/min</code>),{" "}
            <code>506 m</code> HML (<code>4,17 m/min</code>, quota{" "}
            <code>9,4%</code>) e <code>209 m</code> VHML (<code>1,72 m/min</code>
            ), riflettendo punti mediamente più rapidi e risolutivi nei primi
            colpi.
          </li>
          <li className="leading-relaxed">
            <strong>
              Erba (Grass — Slam 3 su 5, <code>n = 7</code>, durata media{" "}
              <code>149,4 min</code>):
            </strong>{" "}
            esprime una densità intermedia (<code>44,8 m/min</code>,{" "}
            <code>4,36 m/min</code> HML, quota <code>9,8%</code>,{" "}
            <code>1,84 m/min</code> VHML), ma il formato al meglio dei 5 set
            spinge l&apos;accumulo volumetrico assoluto ai{" "}
            <strong>massimi stagionali</strong>:{" "}
            <strong>6.755 ± 2.767 m</strong> totali, <strong>658 m HML</strong> e{" "}
            <strong>279 m VHML</strong> per singolo match.
          </li>
        </ul>

        <Chart1GpsSurfaceComparison />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // ACCELEROMETRIA TRIASSIALE IMU (N = 62 MATCH)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          La Firma Meccanica Triassiale IMU: Attrito, Frenate Secche e Scivolata
        </h2>
        <p className="leading-relaxed text-slate-700">
          Estendendo l&apos;analisi a tutti i <strong>62 match ufficiali</strong>{" "}
          (includendo i 7 incontri disputati su Cemento Indoor), la sensoristica
          inerziale triassiale fa emergere la firma meccanica specifica di
          ciascun terreno:
        </p>
        <ul className="space-y-3 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            <strong>
              Cemento (Hard, <code>n = 35</code>, <code>119,4 min</code>):
            </strong>{" "}
            genera <code>2.999 AU</code> di Training Load totale e{" "}
            <code>25,5 TL/min</code>, ma fa registrare il{" "}
            <strong>
              picco assoluto nella quota di carico ad altissima magnitudine:{" "}
              <code>TL% High (&gt;1,5 g) = 25,4%</code>
            </strong>
            , abbinato a <strong>173,5 frenate ad alta intensità</strong> (
            <code>High Decel IMU</code>) per match. L&apos;elevato attrito della
            resina acrilica limita la scivolata: ogni arresto laterale si scarica
            come un impulso eccentrico brusco (~<code>1,0 s</code> di durata
            media d&apos;arresto) direttamente sulle strutture muscolo-tendinee (
            <em>Harper et al., 2022</em>).
          </li>
          <li className="leading-relaxed">
            <strong>
              Terra Rossa (Clay, <code>n = 20</code>, <code>106,8 min</code>):
            </strong>{" "}
            a parità quasi esatta di carico totale (<code>2.975 AU</code> in{" "}
            <code>12,6 minuti</code> in meno!), esprime il{" "}
            <strong>
              massimo Workrate meccanico al minuto di tutto il circuito (27,6
              TL/min, +8,2% vs Hard e +9,1% vs Grass)
            </strong>
            , con <code>24,8%</code> in fascia High, <code>35,6%</code> in Medium
            e <code>167,7</code> frenate HI (la più alta frequenza temporale:{" "}
            <strong>1,57 frenate HI/min</strong>). La scivolata sull&apos;argilla
            allunga lo spazio di dissipazione dell&apos;energia cinetica,
            smussando leggermente la frazione di picchi <code>&gt;1,5 g</code> ma
            mantenendo una pressione meccanica continua al minuto elevatissima.
          </li>
          <li className="leading-relaxed">
            <strong>
              Erba (Grass — Slam 3 su 5, <code>n = 7</code>,{" "}
              <code>149,4 min</code>):
            </strong>{" "}
            tocca i{" "}
            <strong>
              massimi assoluti di carico strutturale cumulato (3.676 AU) e di
              frenate intense totali (198,4 High Decel IMU per match)
            </strong>
            , ma con la quota percentuale <code>TL% High</code> più contenuta (
            <strong>20,2%</strong>, a fronte di un <strong>36,8%</strong> in
            fascia Medium) e <code>25,3 TL/min</code>. Su erba il rimbalzo basso
            impone un gioco in flessione profonda (alta tensione
            isometrico-eccentrica in fascia Medium) e l&apos;appoggio più
            scivoloso induce cautela nei blocchi d&apos;arresto massimali{" "}
            <code>&gt;1,5 g</code>, spostando la sfida sulla tenuta eccentrica
            prolungata lungo 5 set.
          </li>
        </ul>

        <Chart2ImuSurfaceSignature />
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // DNA COMPETITIVO &amp; GAP CON L&apos;ALLENAMENTO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Le Due &ldquo;Invarianti Strutturali&rdquo; del Tennis ATP (Cosa NON
          Cambia Mai, e il Salto 4:1 rispetto all&apos;Allenamento)
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nonostante differenze profonde di attrito, tattica e formato di
          punteggio, l&apos;analisi longitudinale del dataset rivela una scoperta
          centrale: due rapporti fisiologici restano{" "}
          <strong>straordinariamente costanti su tutte e tre le superfici</strong>
          , definendo il DNA invariante della competizione ATP rispetto alle
          sedute di allenamento (<em>Tennis Base</em> e <em>Tennis Med/High</em>
          ):
        </p>
        <ol className="space-y-3 pl-5 text-slate-700 list-decimal">
          <li className="leading-relaxed">
            <strong>
              Architettura del Recupero (<code>Recovery Time &lt;5 W/kg</code> ={" "}
              <code>74,9%</code> medio → Work-to-Rest <code>1:3</code>):
            </strong>{" "}
            <code>Hard 74,8%</code> · <code>Clay 75,0%</code> ·{" "}
            <code>Grass 75,0%</code>, contro l&apos;<code>82,6%</code> del Tennis
            Base e l&apos;<code>81,7%</code> del Tennis Med/High. Questa costante
            è governata rigidamente dallo <em>shot-clock</em> regolamentare di 25
            secondi e dai cambi campo di 90/120 secondi.
          </li>
          <li className="leading-relaxed">
            <strong>
              Indice di Qualità Esplosiva (<code>Ratio VHML / HML</code> ={" "}
              <code>40,5%</code> medio):
            </strong>{" "}
            <code>Hard 40,3%</code> · <code>Clay 40,3%</code> ·{" "}
            <code>Grass 42,0%</code>, contro appena il <code>20,9%</code> del
            Tennis Base e il <code>29,0%</code> del Tennis Med/High. In partita,
            indipendentemente dal terreno,{" "}
            <strong>
              oltre 4 metri su 10 percorsi ad alta potenza metabolica superano la
              soglia estrema dei 50 W/kg
            </strong>
            .
          </li>
          <li className="leading-relaxed">
            <strong>
              Il salto non-lineare 4:1 del Match vs Allenamento (
              <code>N = 196 sessioni</code>):
            </strong>{" "}
            anche quando una seduta <em>Med/High</em> replica esattamente il{" "}
            <code>TL/min</code> medio della partita (<code>25,9</code> vs{" "}
            <code>26,2 TL/min</code>), resta ancorata per il{" "}
            <code>46,0%</code> in fascia Medium e produce solo il{" "}
            <strong>10,9% di TL High</strong> (<code>2,8%</code> del tempo)
            contro il <strong>24,6% medio del Match</strong> (<code>6,0%</code>{" "}
            del tempo genera un quarto dell&apos;intero stress meccanico,
            moltiplicatore <code>4:1</code>; <em>Reid et al., 2013</em>;{" "}
            <em>Murphy et al., 2016</em>).
          </li>
        </ol>

        <Chart3AtpInvariantsAndGap />
      </section>

      {/* SECTION 5 */}
      <section id="sezione-5" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 05 // APPLICAZIONE PRATICA AL CALENDARIO ATP
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Protocollo di Transizione tra Superfici: Calibrare Preparazione S&amp;C
          e Microciclo On-Court
        </h2>
        <p className="leading-relaxed text-slate-700">
          Tradurre la firma biomeccanica delle tre superfici nella programmazione
          stagionale significa superare la logica del solo minutaggio in campo e
          preparare in anticipo lo stimolo dominante della superficie in arrivo
          (densità metabolica per la terra, volume a baricentro basso per
          l&apos;erba Slam, tolleranza agli arresti secchi <code>&gt;1,5 g</code>{" "}
          per il cemento).
        </p>

        <Chart4TransitionProtocol />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        context="Caso studio longitudinale su un giocatore professionista del circuito ATP lungo 62 match ufficiali (35 Hard, 20 Clay, 7 Grass Slam 3 su 5; 196–246 sessioni stagionali complessive) monitorati con sensoristica integrata GPS + IMU triassiale 3D (RDM, 2026)."
        findings={[
          {
            lead: "Ogni superficie impone uno stress dominante specifico:",
            detail:
              "la Terra Rossa massimizza la densità al minuto sia metabolica (5,08 m/min HML, 2,06 m/min VHML, 45,9 m/min) sia meccanica (27,6 TL/min); il Cemento massimizza l'incidenza percentuale di impatti e arresti bruschi oltre 1,5 g (25,4% TL High) per l'assenza di scivolata; l'Erba nei tornei Slam 3 su 5 spinge ai massimi assoluti i volumi cumulativi per match (6.755 m, 658 m HML, 3.676 AU TL e 198,4 frenate intense IMU) con maggiore quota in fascia Medium (36,8%) per il baricentro ribassato.",
          },
          {
            lead: "Le costanti del modello prestativo ATP:",
            detail:
              "al variare del terreno restano invece invariati sia il rapporto lavoro/recupero (Recovery <5 W/kg fisso al 74,8%–75,0%, ratio 1:3) sia la qualità esplosiva degli scatti (VHML/HML stabile al 40,3%–42,0%, contro il 29,0% degli allenamenti intensi).",
          },
          {
            lead: "Gap strutturale Allenamento vs Match (N = 196 sessioni):",
            detail:
              "a parità di TL/min (25,9 vs 26,2), la partita concentra il 24,6% dello stress meccanico nel solo 6,0% del tempo >1,5 g (moltiplicatore 4:1) rispetto al 10,9% dell'allenamento Med/High.",
          },
        ]}
        takeHome="Programmare i blocchi di transizione tra superfici guardando solo i minuti in campo o i metri percorsi espone l'atleta a sovraccarichi tendinei o deficit metabolici; la preparazione deve modulare selettivamente densità metabolica (HML/min) per la terra, tolleranza agli urti eccentrici secchi (TL% High >1,5 g) per il cemento e capacità volumetrica a baricentro basso per l'erba Slam."
        signature="RDM Research · 2026"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={TENNIS_REFERENCES} />
      </div>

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
