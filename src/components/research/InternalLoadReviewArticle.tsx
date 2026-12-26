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
  Chart1Vo2MaxCeiling,
  Chart2HrKineticLag,
  Chart3HrvDailyCompliance,
  Chart4Mov3DiagnosticFramework,
} from "./InternalLoadReviewCharts";

interface InternalLoadReviewArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "~47–50% · 6–8 sett.",
    label: "Ereditarietà genetica del VO₂max e finestra del tetto individuale pre-stagionale",
  },
  {
    value: "τ ≈ 20–30 s vs 4–10 s",
    label: "Ritardo cinetico della Frequenza Cardiaca rispetto alla durata di uno scambio nel tennis",
  },
  {
    value: "r = −0,02 (Spot)",
    label: "Misura HRV isolata inutile (CV 6,8–10,1%): servono media 7gg e baseline mobile 60gg",
  },
  {
    value: "Bassa Specificità",
    label: "HRV sensibile allo stress sistemico SNA ma cieca alla fatica eccentrica e tendinea",
  },
];

const REVIEW_REFERENCES: BibliographyEntry[] = [
  {
    authors:
      "Bouchard, C., An, P., Rice, T., Skinner, J. S., Wilmore, J. H., Gagnon, J., Pérusse, L., Leon, A. S., & Rao, D. C. (1999).",
    title:
      "Familial aggregation of VO2max response to exercise training: Results from the HERITAGE Family Study.",
    journal: "Journal of Applied Physiology, 87(3), 1003–1008.",
  },
  {
    authors: "Casajús, J. A. (2001).",
    title: "Seasonal variation in fitness variables in professional soccer players.",
    journal: "Journal of Sports Medicine and Physical Fitness, 41(4), 463–469.",
  },
  {
    authors:
      "Smekal, G., von Duvillard, S. P., Rihacek, C., Pokan, R., Hofmann, P., Baron, R., Tschan, H., & Bachl, N. (2001).",
    title: "A physiological profile of tennis match play.",
    journal: "Medicine & Science in Sports & Exercise, 33(6), 999–1005.",
  },
  {
    authors: "Coyle, E. F., & González-Alonso, J. (2001).",
    title: "Cardiovascular drift during prolonged exercise: New perspectives.",
    journal: "Exercise and Sport Sciences Reviews, 29(2), 88–92.",
  },
  {
    authors: "Achten, J., & Jeukendrup, A. E. (2003).",
    title: "Heart rate monitoring: Applications and limitations.",
    journal: "Sports Medicine, 33(7), 517–538.",
  },
  {
    authors:
      "Impellizzeri, F. M., Marcora, S. M., Castagna, C., Reilly, T., Sassi, A., Iaia, F. M., & Rampinini, E. (2006).",
    title:
      "Physiological and performance effects of generic versus specific aerobic training in soccer players.",
    journal: "International Journal of Sports Medicine, 27(6), 483–492.",
  },
  {
    authors: "Kovacs, M. S. (2007).",
    title: "Tennis physiology: Training the competitive athlete.",
    journal: "Sports Medicine, 37(3), 189–198.",
  },
  {
    authors: "Clark, N. A., Edwards, A. M., Morton, R. H., & Butterly, R. J. (2008).",
    title:
      "Season-to-season stability of physiological fitness within a squad of professional soccer players.",
    journal: "Journal of Sports Science and Medicine, 7(1), 159–165.",
  },
  {
    authors: "Fernandez-Fernandez, J., Sanz-Rivas, D., & Mendez-Villanueva, A. (2009).",
    title:
      "A review of the activity profile and physiological demands of tennis match play.",
    journal: "Strength and Conditioning Journal, 31(4), 15–26.",
  },
  {
    authors:
      "Plews, D. J., Laursen, P. B., Stanley, J., Kilding, A. E., & Buchheit, M. (2013).",
    title:
      "Training adaptation and heart rate variability in elite endurance athletes: Opening the door to effective monitoring.",
    journal: "Sports Medicine, 43(9), 773–781.",
  },
  {
    authors:
      "Plews, D. J., Laursen, P. B., Le Meur, Y., Hausswirth, C., Kilding, A. E., & Buchheit, M. (2014).",
    title:
      "Monitoring training with heart-rate variability: How much compliance is needed for valid assessment?",
    journal:
      "International Journal of Sports Physiology and Performance, 9(5), 783–790.",
  },
  {
    authors: "Buchheit, M. (2014).",
    title:
      "Monitoring training status with HR measures: Do all roads lead to Rome?",
    journal: "Frontiers in Physiology, 5, 73.",
  },
  {
    authors:
      "Vanrenterghem, J., Nedergaard, N. J., Robinson, M. A., & Drust, B. (2017).",
    title:
      "Training load monitoring in team sports: A novel framework separating physiological and biomechanical load-adaptation pathways.",
    journal: "Sports Medicine, 47(11), 2135–2142.",
  },
  {
    authors: "Altini, M., & Plews, D. (2021).",
    title:
      "What is behind changes in resting heart rate and heart rate variability? A large-scale analysis of longitudinal measurements acquired in free-living.",
    journal: "Sensors, 21(23), 7932.",
  },
];

export function InternalLoadReviewArticle({
  paper,
}: InternalLoadReviewArticleProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* KPI Bar */}
      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {KPI_BAR.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-base font-extrabold text-[#185CFF] sm:text-lg">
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
          STRUTTURA DELLA CRITICAL REVIEW MOV3
        </p>
        <ol className="grid grid-cols-1 gap-1.5 text-xs font-medium text-slate-700 sm:grid-cols-2">
          <li>
            <a href="#sezione-1" className="hover:text-[#185CFF]">
              1. Il mito del VO₂max: genetica e tetto in 6–8 settimane
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Perché la FC fallisce negli sforzi intermittenti brevi
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. HRV e wearable PPG: obbligo di continuità giornaliera
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Il framework diagnostico integrato MOV3
            </a>
          </li>
        </ol>
      </nav>

      {/* SECTION 1 */}
      <section id="sezione-1" className="scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 01 // VINCOLO GENETICO &amp; EFFETTO SOFFITTO PRE-STAGIONALE
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Mito del VO₂max: Vincolo Genetico, &ldquo;Tetto&rdquo;
          Pre-Stagionale in 6–8 Settimane e Irrilevanza Discriminante nel Tennis
        </h2>
        <p className="leading-relaxed text-slate-700">
          Gli studi di genetica dell&apos;esercizio dell&apos;
          <em>HERITAGE Family Study</em> (<em>Bouchard et al., 1998, 1999</em>)
          hanno dimostrato che circa il <strong>47%–50%</strong> della varianza
          sia del VO₂max basale sia della sua allenabilità (<em>trainability</em>
          ) è determinato geneticamente — legato a gittata sistolica massima,
          dimensione ventricolare e trasporto centrale di O₂ — con ampia
          eterogeneità tra <em>low-</em> e <em>high-responders</em>.
        </p>
        <p className="leading-relaxed text-slate-700">
          Negli sportivi professionisti già evoluti, le indagini longitudinali
          multi-stagionali (<em>Casajús, 2001</em>;{" "}
          <em>Impellizzeri et al., 2006</em>; <em>Clark et al., 2008</em> su 3
          stagioni consecutive; <em>Kalapotharakos et al., 2011</em>) dimostrano
          un fenomeno ricorrente: indipendentemente dalla gestione della
          transizione estiva o dal protocollo pre-campionato (corsa intervallata
          a secco vs esercitazioni specifiche), entro{" "}
          <strong>6–8 settimane di preparazione</strong> gli atleti convergono
          sistematicamente sul <strong>proprio tetto individuale di VO₂max</strong>{" "}
          (oscillazioni stagionali contenute nel <code>3%–6%</code>), restando in
          plateau per il resto dell&apos;anno. A fare la differenza prestativa
          sono gli adattamenti periferici e neuromuscolari: velocità/potenza alla
          soglia anaerobica (<code>+10%–14%</code> contro <code>+3,3%</code> del
          VO₂max), economia meccanica delle frenate e velocità di risintesi
          della fosfocreatina.
        </p>
        <p className="leading-relaxed text-slate-700">
          Nel tennis d&apos;élite (<em>Smekal et al., 2001</em>;{" "}
          <em>Kovacs, 2007</em>; <em>Fernandez-Fernandez et al., 2009</em>), una
          volta garantito un prerequisito aerobico di base (
          <code>~50–58 ml/kg/min</code>), il VO₂max non correla con la
          classifica ATP né con la vittoria al 3° o 5° set: durante il gioco il
          consumo medio effettivo si attesta solo al <code>50%–60%</code> del
          VO₂max, poiché gli scambi (<code>4–10 s</code>) sono alimentati da{" "}
          <strong>ATP-CP e RFD neuromuscolare</strong>, mentre il metabolismo
          ossidativo opera quasi esclusivamente nei <code>20–25 s</code> di
          pausa tra un punto e l&apos;altro.
        </p>

        <Chart1Vo2MaxCeiling />
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // I 4 BIAS FISIOLOGICI DELLA FREQUENZA CARDIACA
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Perché la Frequenza Cardiaca (FC) è Inaffidabile negli Sforzi
          Intermittenti Brevi e nel Tennis
        </h2>
        <ol className="space-y-3 pl-5 text-slate-700 list-decimal">
          <li className="leading-relaxed">
            <strong>Inerzia cinetica cardiaca (HR Lag, τ ≈ 20–30 s):</strong>{" "}
            l&apos;adeguamento della gittata cardiaca a un&apos;esplosione
            meccanica presenta un ritardo mono-esponenziale di{" "}
            <code>20–45 secondi</code> (<em>Achten &amp; Jeukendrup, 2003</em>;{" "}
            <em>Buchheit, 2014</em>). In uno scambio da <code>6–8 s</code> oltre{" "}
            <code>50 W/kg</code>, il picco in <code>bpm</code> arriva
            paradossalmente durante la pausa passiva successiva.
          </li>
          <li className="leading-relaxed">
            <strong>
              Dissociazione FC – VO₂ e iper-attivazione simpatica
              non-locomotoria:
            </strong>{" "}
            le misure con metabolimetro portatile in campo (
            <em>Smekal et al., 2001</em>; <em>Fernandez-Fernandez et al., 2009</em>
            ) mostrano una sovrastima cardiaca del <code>15%–25%</code> a parità
            di consumo d&apos;ossigeno, dovuta allo stress emotivo del punteggio
            (palle break, tie-break) e alla componente isometrica/pressoria
            dell&apos;arto superiore e del tronco in apnea parziale.
          </li>
          <li className="leading-relaxed">
            <strong>Deriva cardiovascolare termica (Cardiovascular Drift):</strong>{" "}
            calore ambientale e disidratazione dell&apos;<code>1,5%–2%</code>{" "}
            riducono volume plasmatico e gittata sistolica, innalzando la FC di{" "}
            <strong>+10 .. +20 bpm</strong> a parità esatta di lavoro meccanico
            esterno (<em>Coyle &amp; González-Alonso, 2001</em>).
          </li>
          <li className="leading-relaxed">
            <strong>Cecità totale al carico biomeccanico eccentrico:</strong> un
            arresto brusco a <code>−1,8 g</code> di <code>0,8 s</code> impone
            tensione estrema su tendine rotuleo e fibre muscolari con impatto
            quasi nullo sui <code>bpm</code> (<em>Vanrenterghem et al., 2017</em>
            ), rendendo gli indici <em>TRIMP</em> cardiaci inadatti alla
            protezione muscolo-tendinea e alla riduzione del rischio di
            sovraccarico.
          </li>
        </ol>

        <Chart2HrKineticLag />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // WEARABLE OTTICI PPG &amp; CONTINUITÀ GIORNALIERA
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          HRV e Wearable Ottici (Anelli, Bracciali, Smartwatch): Pro, Contro e
          l&apos;Obbligo della Continuità Giornaliera
        </h2>
        <p className="leading-relaxed text-slate-700">
          Il requisito metodologico non negoziabile dell&apos;HRV è la{" "}
          <strong>costanza giornaliera assoluta</strong>. A causa dell&apos;ampio
          rumore biologico quotidiano (coefficiente di variazione di{" "}
          <code>Ln rMSSD</code> tra <strong>6,8% e 10,1%</strong>),{" "}
          <em>Plews et al. (2013, 2014)</em> hanno dimostrato che la misura spot
          di una singola mattina presenta correlazione nulla con lo stato di
          adattamento (<strong>r = −0,02</strong>). Il segnale diventa
          interpretabile esclusivamente tramite{" "}
          <strong>
            media mobile a 7 giorni (<code>Ln rMSSD_7d</code>, minimo 5–7
            rilevazioni/settimana)
          </strong>{" "}
          rapportata a una{" "}
          <strong>baseline individuale mobile di 30–60 giorni</strong> (
          <em>Altini &amp; Plews, 2021</em>), affiancata dal CV settimanale.
          Senza compliance quotidiana continua, il dato HRV è puro rumore
          statistico — e anche quando raccolto correttamente, va letto come dato
          grezzo e mai tramite <em>Readiness Score (0–100%)</em> proprietari
          black-box.
        </p>

        <Chart3HrvDailyCompliance />
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // TRIANGOLAZIONE SPECIFICITÀ-CONTESTO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Framework Integrato MOV3: Sostituire i &ldquo;Numeri Magici&rdquo;
          con la Triangolazione Multi-Livello
        </h2>
        <p className="leading-relaxed text-slate-700">
          Come evidenziato da <em>Buchheit (2014)</em> e{" "}
          <em>Vanrenterghem et al. (2017)</em>, nessun singolo marcatore
          fisiologico interno può rappresentare contemporaneamente stress
          metabolico, omeostasi autonomica e danno meccanico-tissutale. La
          soluzione operativa è la triangolazione su 4 pilastri complementari:
        </p>

        <Chart4Mov3DiagnosticFramework />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        brand="MOV3"
        context="Critical Review della letteratura scientifica peer-reviewed sui marcatori di capacità e carico interno (VO₂max, Frequenza Cardiaca, HRV e sensori ottici indossabili PPG) applicati al tennis d'élite e agli sport intermittenti ad alta intensità (MOV3 Project S.r.l., 2026)."
        findings={[
          {
            lead: "Limiti strutturali di VO₂max e FC:",
            detail:
              "il VO₂max presenta una componente genetica di circa il 47%–50% (Bouchard et al., 1999) e negli atleti professionisti raggiunge sistematicamente il proprio tetto individuale entro 6–8 settimane di preparazione indipendentemente dal protocollo pre-stagionale (Clark et al., 2008), senza discriminare la performance nel tennis oltre ~50–55 ml/kg/min (Kovacs, 2007). La Frequenza Cardiaca soffre di un ritardo cinetico (τ ≈ 20–30 s) incompatibile con scambi di 4–10 s, viene distorta da calore, disidratazione ed emotività del punteggio ed è cieca al carico eccentrico delle frenate.",
          },
          {
            lead: "Condizioni di validità dell'HRV dai wearable:",
            detail:
              "a causa dell'ampio rumore biologico quotidiano (CV 6,8%–10,1%), una misura HRV spot è priva di valore predittivo (r = −0,02 sul singolo giorno, Plews et al., 2014). L'HRV (letta come dato grezzo Ln rMSSD e mai come Readiness Score black-box) diventa informativa sullo stress sistemico del SNA solo con monitoraggio giornaliero costante su media mobile a 7 giorni e baseline individuale di 30–60 giorni (Altini & Plews, 2021), pur rimanendo non specifica per la fatica muscolo-tendinea periferica.",
          },
        ]}
        takeHome="Negli sport intermittenti il controllo dell'allenamento deve spostarsi dai parametri cardio-respiratori lenti o generici alla triangolazione tra carico meccanico 3D (IMU), Z-Score percettivi individuali (RPE e sottoscale fisiche), test neuromuscolari e — solo se rilevata ogni giorno con continuità — media mobile settimanale di Ln rMSSD."
        signature="MOV3 Research // Physiology & Performance Lab, 2026"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={REVIEW_REFERENCES} />
      </div>

      {/* CONSULTING BRIDGE */}
      <ResearchConsultingBridge />

      {/* Official MOV3 Attribution Footer */}
      <aside className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:col-span-8">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center">
              <Mov3Logo
                alt="MOV3 Project S.r.l."
                compactHat
                className="h-14 w-14"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
                CRITICAL REVIEW UFFICIALE MOV3 PROJECT S.R.L.
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                Critical Review Scientifica MOV3 Project S.r.l. — Direzione
                Scientifica ({paper.originalYear})
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {paper.datasetSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                PUBBLICAZIONE UFFICIALE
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
