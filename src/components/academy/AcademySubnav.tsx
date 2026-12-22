import Link from "next/link";
import { BookOpen, GraduationCap, LayoutGrid } from "lucide-react";

interface AcademySubnavProps {
  active: "hub" | "corsi" | "ricerca";
}

const LINKS = [
  {
    id: "hub" as const,
    href: "/academy",
    label: "Panoramica Academy",
    icon: LayoutGrid,
  },
  {
    id: "corsi" as const,
    href: "/academy/corsi",
    label: "Corsi & Workshop",
    icon: GraduationCap,
  },
  {
    id: "ricerca" as const,
    href: "/academy/ricerca",
    label: "Ricerca & Metodo",
    icon: BookOpen,
  },
];

export function AcademySubnav({ active }: AcademySubnavProps) {
  return (
    <div className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Sezioni MOV3 Academy"
          className="flex flex-wrap items-center gap-2 py-3.5"
        >
          {LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                  isActive
                    ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#185CFF]/50 hover:text-[#185CFF]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
