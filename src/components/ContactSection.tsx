"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Mail,
  Instagram,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  Send,
  FileText,
  Download,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { KineticBackground } from "@/components/ui/KineticBackground";

const INTEREST_OPTIONS = [
  {
    slug: "valutazione-funzionale",
    label: "Valutazione Funzionale (Atleta / Team)",
  },
  {
    slug: "partnership-studio",
    label: "Partnership Studio Fisioterapico / Centro",
  },
  {
    slug: "consulenza-analisi",
    label: "Consulenza Analisi Dati & MOV3 Analytics",
  },
  {
    slug: "iscrizione-corsi",
    label: "Iscrizione Corsi MOV3 Academy",
  },
  {
    slug: "ospita-corso",
    label: "Ospita un Workshop nella tua Città",
  },
] as const;

type InterestLabel = (typeof INTEREST_OPTIONS)[number]["label"];

type FormState = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  interest: InterestLabel;
  message: string;
  gdprConsent: boolean;
  botcheck: boolean;
};

type SubmitStatus = "idle" | "submitting" | "success" | "error";

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  organization: "",
  interest: INTEREST_OPTIONS[0].label,
  message: "",
  gdprConsent: false,
  botcheck: false,
};

export function ContactSection() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [lastSubmitted, setLastSubmitted] = useState<{
    name: string;
    email: string;
    interest: string;
  } | null>(null);

  useEffect(() => {
    const tema = searchParams.get("tema");
    if (!tema) return;
    const match = INTEREST_OPTIONS.find((opt) => opt.slug === tema);
    if (match) {
      setForm((prev) => ({ ...prev, interest: match.label }));
    }
  }, [searchParams]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Protezione anti-spam honeypot: se spuntato da un bot, interrompi l'invio
    if (form.botcheck) {
      return;
    }

    if (!form.gdprConsent) {
      setStatus("error");
      setErrorMessage(
        "È necessario confermare la presa visione della Privacy Policy prima di inviare la richiesta."
      );
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Servizio di invio momentaneamente non configurato. Puoi scriverci direttamente via email."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: "Sito Web MOV3 Project",
          subject: `[MOV3 Web] Nuova richiesta (${form.interest}) da ${form.name}`,
          replyto: form.email,
          botcheck: "",
          Nome: form.name,
          Email: form.email,
          Telefono: form.phone || "Non specificato",
          "Organizzazione / Ruolo": form.organization || "Non specificata",
          "Obiettivo / Area di Interesse": form.interest,
          Messaggio: form.message,
        }),
      });

      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && result.success === true) {
        setLastSubmitted({
          name: form.name,
          email: form.email,
          interest: form.interest,
        });
        setForm(INITIAL_FORM);
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(
          result.message ||
            "Non è stato possibile completare l'invio della richiesta. Riprova tra qualche istante o scrivici direttamente via email."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Errore di connessione durante l'invio. Controlla la tua rete o scrivici direttamente via email."
      );
    }
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setStatus("idle");
    setErrorMessage("");
    setLastSubmitted(null);
  }

  return (
    <section
      id="contatti"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <KineticBackground variant="subtle" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Institutional Contacts */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#185CFF]">
              04 // CONTACT
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Avvia un Confronto Tecnico
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Contatta il team MOV3 per valutazioni biomeccaniche, consulenza
              metodologica per club e federazioni, percorsi di riabilitazione
              sportiva o accesso alla piattaforma M0V3 Analytics.
            </p>

            {/* Contact Info Cards */}
            <div className="mt-8 space-y-3.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#185CFF]/40 hover:bg-slate-50/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#185CFF]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-slate-500">
                      EMAIL ISTITUZIONALE
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      {siteConfig.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-[#185CFF]/40 hover:bg-slate-50/50"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#185CFF]">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-slate-500">
                      INSTAGRAM UFFICIALE
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      {siteConfig.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-slate-500">
                    SEDE LEGALE
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {siteConfig.legalName}
                  </p>
                  <p className="text-xs text-slate-600">{siteConfig.location}</p>
                </div>
              </div>

              <a
                href={siteConfig.executiveDossierUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="MOV3-Project-Executive-Dossier.pdf"
                className="flex items-center justify-between rounded-xl border border-[#185CFF]/25 bg-white p-4 transition-colors hover:border-[#185CFF]/50 hover:bg-[#185CFF]/[0.03]"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#185CFF]/20 bg-[#185CFF]/5 text-[#185CFF]">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-[#185CFF]">
                      DOCUMENTAZIONE UFFICIALE
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900">
                      Executive Dossier (PDF) ↓
                    </p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-[#185CFF]" />
              </a>
            </div>
          </div>

          {/* Right Column: Clinical Consultation Form (Web3Forms) */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-8">
              {status === "success" ? (
                <div className="flex flex-col items-start py-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <p className="mt-4 font-mono text-xs font-semibold tracking-wider text-emerald-700">
                    DISPATCH CONFIRMED // MOV3 STAFF
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                    Richiesta inviata correttamente allo staff MOV3
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                    {lastSubmitted ? (
                      <>
                        Grazie,{" "}
                        <span className="font-semibold text-slate-900">
                          {lastSubmitted.name}
                        </span>
                        . Richiesta inviata correttamente allo staff MOV3 per
                        l&apos;area{" "}
                        <span className="font-semibold text-slate-900">
                          {lastSubmitted.interest}
                        </span>
                        . Ti risponderemo all&apos;indirizzo{" "}
                        <span className="font-mono text-xs text-slate-800">
                          {lastSubmitted.email}
                        </span>
                        .
                      </>
                    ) : (
                      "Richiesta inviata correttamente allo staff MOV3. Ti risponderemo all'indirizzo indicato."
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#185CFF]/50 hover:bg-white hover:text-[#185CFF]"
                  >
                    Invia un&apos;altra richiesta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Invisible Anti-Spam Honeypot for Web3Forms */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    checked={form.botcheck}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        botcheck: e.target.checked,
                      }))
                    }
                    className="hidden"
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  {status === "error" && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-900"
                    >
                      <div className="flex items-start gap-3">
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <div>
                          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-red-700">
                            ERRORE INVIO RICHIESTA
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-red-800">
                            {errorMessage}
                          </p>
                          <a
                            href={`mailto:${siteConfig.email}`}
                            className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#185CFF] hover:underline"
                          >
                            Scrivi direttamente a {siteConfig.email}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-slate-600"
                      >
                        NOME E COGNOME *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        disabled={status === "submitting"}
                        value={form.name}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="Es. Marco Rossi"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#185CFF] focus:outline-none focus:ring-2 focus:ring-[#185CFF]/15 disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-slate-600"
                      >
                        EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        disabled={status === "submitting"}
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="nome@organizzazione.it"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#185CFF] focus:outline-none focus:ring-2 focus:ring-[#185CFF]/15 disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* Guided Objective Selector Pills ("Di cosa hai bisogno?") */}
                  <div>
                    <span className="block font-mono text-[11px] font-semibold tracking-wider text-slate-600">
                      DI COSA HAI BISOGNO? *
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {INTEREST_OPTIONS.map((opt) => {
                        const selected = form.interest === opt.label;
                        return (
                          <button
                            key={opt.slug}
                            type="button"
                            disabled={status === "submitting"}
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                interest: opt.label,
                              }))
                            }
                            className={`rounded-full border px-3.5 py-2 text-left text-xs font-semibold transition-all disabled:opacity-60 ${
                              selected
                                ? "border-[#185CFF] bg-[#185CFF] text-white shadow-xs"
                                : "border-slate-200 bg-white text-slate-700 hover:border-[#185CFF]/50 hover:text-[#185CFF]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-slate-600"
                      >
                        ORGANIZZAZIONE / RUOLO
                      </label>
                      <input
                        id="contact-org"
                        name="organization"
                        type="text"
                        disabled={status === "submitting"}
                        value={form.organization}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            organization: e.target.value,
                          }))
                        }
                        placeholder="Es. Club, Studio Fisioterapico, Atleta"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#185CFF] focus:outline-none focus:ring-2 focus:ring-[#185CFF]/15 disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block font-mono text-[11px] font-semibold tracking-wider text-slate-600"
                      >
                        TELEFONO (OPZIONALE)
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        disabled={status === "submitting"}
                        value={form.phone}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }))
                        }
                        placeholder="Es. +39 333 000 0000"
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#185CFF] focus:outline-none focus:ring-2 focus:ring-[#185CFF]/15 disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] font-semibold tracking-wider text-slate-600"
                    >
                      MESSAGGIO *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      disabled={status === "submitting"}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Descrivi brevemente esigenze tecniche, disciplina sportiva o obiettivi della valutazione..."
                      className="mt-1.5 w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#185CFF] focus:outline-none focus:ring-2 focus:ring-[#185CFF]/15 disabled:bg-slate-50 disabled:text-slate-500"
                    />
                  </div>

                  {/* Mandatory GDPR Consent Checkbox */}
                  <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                    <label
                      htmlFor="contact-gdpr"
                      className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-600"
                    >
                      <input
                        id="contact-gdpr"
                        type="checkbox"
                        required
                        disabled={status === "submitting"}
                        checked={form.gdprConsent}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            gdprConsent: e.target.checked,
                          }))
                        }
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#185CFF]"
                      />
                      <span>
                        Ho letto la{" "}
                        <Link
                          href="/privacy"
                          className="font-semibold text-[#185CFF] underline-offset-2 hover:underline"
                        >
                          Privacy Policy
                        </Link>{" "}
                        e acconsento al trattamento dei dati per ricevere
                        risposta alla richiesta. *
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                    <p className="font-mono text-[10.5px] text-slate-500">
                      RECAPITO DIRETTO · {siteConfig.email}
                    </p>
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#185CFF] px-6 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(24,92,255,0.2)] transition-colors hover:bg-[#1045D1] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Invio in corso...
                        </>
                      ) : (
                        <>
                          Invia Richiesta
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
