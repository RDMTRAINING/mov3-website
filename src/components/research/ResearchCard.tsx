import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Mov3Logo } from "@/components/ui/Mov3Logo";

export interface ResearchCardProps {
  brand?: "MOV3" | "RDM";
  categoryBadge: string;
  formatLabel: string;
  title: string;
  abstract: string;
  pills: string[];
  attribution:
    | {
        type: "rdm";
        authorLine: string;
        hostedLine: string;
        logoSrc: string;
      }
    | {
        type: "mov3";
        authorLine: string;
        metaLine: string;
      };
  ctaLabel?: string;
  href?: string;
  onClick?: () => void;
}

export function ResearchCard({
  brand,
  categoryBadge,
  formatLabel,
  title,
  abstract,
  pills,
  attribution,
  ctaLabel = "Apri Studio",
  href,
  onClick,
}: ResearchCardProps) {
  const isMov3Brand = brand === "MOV3" || attribution.type === "mov3";
  const inner = (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_8px_24px_rgba(24,92,255,0.07)]">
      <div>
        {/* Card Header: Discipline Badge + Format Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#185CFF]/25 bg-[#185CFF]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#185CFF]">
            <BookOpen className="h-3 w-3" />
            {categoryBadge}
          </span>
          <span className="font-mono text-[10.5px] font-semibold text-slate-500">
            {formatLabel}
          </span>
        </div>

        {/* Card Body: Title + Abstract (3-4 lines) + 2-3 Pills */}
        <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#185CFF]">
          {title}
        </h3>

        <p className="mt-2.5 line-clamp-4 text-sm leading-relaxed text-slate-600">
          {abstract}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {pills.slice(0, 3).map((pill) => (
            <span
              key={pill}
              className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* Card Footer: Uniform Attribution + CTA */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
        {!isMov3Brand && attribution.type === "rdm" ? (
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-11 shrink-0 items-center justify-center rounded border border-slate-200 bg-white p-1">
              <img
                src={attribution.logoSrc}
                alt="Logo RDM"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[11px] font-bold text-slate-900">
                {attribution.authorLine}
              </p>
              <p className="truncate font-mono text-[9.5px] text-slate-500">
                {attribution.hostedLine}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex min-w-0 items-center gap-2.5">
            <Mov3Logo alt="MOV3" compactHat className="h-8 w-8 shrink-0" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[11px] font-bold text-slate-900">
                {attribution.authorLine}
              </p>
              <p className="truncate font-mono text-[9.5px] text-slate-500">
                {attribution.type === "mov3"
                  ? attribution.metaLine
                  : attribution.hostedLine}
              </p>
            </div>
          </div>
        )}

        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#185CFF] transition-transform group-hover:translate-x-0.5">
          {ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full text-left">
        {inner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="block h-full w-full text-left"
    >
      {inner}
    </button>
  );
}
