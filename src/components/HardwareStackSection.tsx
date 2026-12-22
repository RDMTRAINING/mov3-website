import { Activity, Camera, Cpu, Gauge } from "lucide-react";

const HARDWARE_BLOCKS = [
  {
    code: "01 // FORCE PLATES",
    title: "Pedane di Forza Biassiali",
    brands: "VALD ForceDecks",
    description:
      "Analisi ad alta frequenza di CMJ, Squat Jump, Drop Jump, Single Leg Jump, Land & Hold (Time to Stabilization) e Isometric Mid-Thigh Pull (RFD 100–250 ms, EUR, DSI e mappa completa delle asimmetrie di spinta e impatto).",
    icon: Activity,
  },
  {
    code: "02 // DYNAMOMETRY & CORE",
    title: "Dinamometria Eccentrica, Isometrica & ROM",
    brands: "VALD NordBord · VALD DynaMo · Muscle Meter · Synapse Forceboard",
    description:
      "Forza eccentrica e curva d'impulso 50–250 ms degli ischiocrurali, dinamometria distrettuale in spinta e trazione, goniometria inerziale Sx/Dx e valutazione anti-rotazionale eccentrica del core a 40 Hz (Eccentric Pallof & Core Isolation Ratio).",
    icon: Gauge,
  },
  {
    code: "03 // TELEMETRY",
    title: "Telemetria GPS & Inerziale Triassiale",
    brands: "K-Sport · GPEXE IMU",
    description:
      "Monitoraggio di match, allenamenti e protocolli proprietari sul campo (R.A.A. 8×15m e M0V3 Test a 6 round), potenza metabolica, accelerazioni dipendenti dalla velocità e audit automatico della qualità del dato.",
    icon: Cpu,
  },
  {
    code: "04 // VBT & PHOTOGRAMMETRY",
    title: "Velocity-Based Training & Fotogrammetria 2D",
    brands: "GymAware VBT · M0V3 Posture Lab",
    description:
      "Misurazione della velocità concentrica del bilanciere (m/s) per dosare lo stimolo neuromuscolare in tempo reale e analisi fotogrammetrica angolare su 5 viste posturali + Squat Test multi-piano.",
    icon: Camera,
  },
];

export function HardwareStackSection() {
  return (
    <section
      id="tecnologia"
      className="relative border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            STACK TECNOLOGICA // SENSORISTICA DI MISURA
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Strumentazione Gold-Standard in Sede e Mobile Functional Lab
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Tutta la nostra strumentazione è configurata per operare sia in sede
            sia in modalità <strong>Mobile Functional Lab</strong> direttamente
            presso Club, Federazioni e Studi di Fisioterapia partner — senza
            costi di acquisto hardware per la struttura ospitante.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {HARDWARE_BLOCKS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF]/60 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
                      {item.code}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#185CFF]">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <h3 className="mt-3.5 text-lg font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-slate-500">
                    {item.brands}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
