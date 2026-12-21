"use client";

import { motion } from "framer-motion";
import { AnimatedCounter } from "./AnimatedCounter";

const METRICS = [
  {
    value: 1000,
    suffix: " Hz",
    label: "Sensoristica IMU-First",
    detail: "Accelerometria triassiale 1000 Hz + GPS 50 Hz",
  },
  {
    value: 90,
    prefix: "+",
    label: "Parametri Oggettivi",
    detail: "Batteria integrata Lab + Campo Vivo",
  },
  {
    value: 7,
    label: "Macro-Aree Cloud",
    detail: "Piattaforma proprietaria M0V3 Analytics",
  },
  {
    value: 365,
    suffix: " gg",
    label: "Operatività Outdoor / Indoor",
    detail: "Continuità meccanica su ogni superficie",
  },
];

export function HomeMetricsBand() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0B1528] py-14 text-white sm:py-16">
      <div
        aria-hidden="true"
        className="bg-navy-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-[#185CFF]/60"
            >
              <p className="font-mono text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                <AnimatedCounter
                  value={item.value}
                  prefix={item.prefix}
                  suffix={item.suffix}
                />
              </p>
              <p className="mt-2 font-mono text-xs font-semibold tracking-wider text-[#60A5FA]">
                {item.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
