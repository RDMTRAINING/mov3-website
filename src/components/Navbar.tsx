"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Clean Wordmark-Only Brand */}
        <Link
          href="/"
          className="inline-flex items-center rounded-md py-1 transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#185CFF] focus-visible:ring-offset-2"
          aria-label="MOV3 Home"
        >
          <img
            src="/images/wordmark-blue.png"
            alt="MOV3"
            className="h-7 w-auto object-contain md:h-8"
          />
        </Link>

        {/* Desktop Multi-Page Navigation */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navigazione principale"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#185CFF]/[0.07] font-semibold text-[#185CFF]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute right-3.5 bottom-1 left-3.5 h-0.5 rounded-full bg-[#185CFF]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={siteConfig.mov3AnalyticsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Portale Web di Telemetria & Carico Esterno — Area Clienti riservata ad Atleti, Staff e Club seguiti da MOV3"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-[#185CFF]/40 hover:bg-slate-50 hover:text-[#185CFF]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#185CFF] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#185CFF]" />
            </span>
            <span>MOV3 Analytics</span>
            <span className="rounded bg-[#185CFF]/10 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#185CFF]">
              Area Clienti
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
          </a>

          <Link
            href="/contatti"
            className="inline-flex items-center justify-center rounded-lg bg-[#185CFF] px-4 py-2 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(24,92,255,0.2)] transition-colors hover:bg-[#1045D1]"
          >
            Contattaci
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
          aria-label={mobileOpen ? "Chiudi menu" : "Apri menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 pt-3 pb-5 sm:px-6">
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#185CFF]/10 font-semibold text-[#185CFF]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-200 pt-4">
                <a
                  href={siteConfig.mov3AnalyticsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 font-mono text-xs font-medium text-slate-800 transition-colors hover:border-[#185CFF]/40 hover:text-[#185CFF]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#185CFF]" />
                  <span>MOV3 Analytics</span>
                  <span className="rounded bg-[#185CFF]/10 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#185CFF]">
                    Area Clienti
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <Link
                  href="/contatti"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center rounded-lg bg-[#185CFF] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1045D1]"
                >
                  Contattaci
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
