import { BookMarked } from "lucide-react";

export interface BibliographyEntry {
  authors: string;
  title: string;
  journal: string;
}

interface ResearchBibliographyProps {
  title?: string;
  references: BibliographyEntry[];
}

export function ResearchBibliography({
  title = "Riferimenti Bibliografici",
  references,
}: ResearchBibliographyProps) {
  return (
    <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
      <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
        <BookMarked className="h-4 w-4" />
        {title}
      </div>
      <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-xs leading-relaxed text-slate-700 sm:text-[13px]">
        {references.map((ref, i) => (
          <li key={i}>
            <span className="font-semibold text-slate-900">{ref.authors}</span>{" "}
            <em>{ref.title}</em> {ref.journal}
          </li>
        ))}
      </ol>
    </div>
  );
}

export const RUGBY_7S_REFERENCES: BibliographyEntry[] = [
  {
    authors:
      "di Prampero, P. E., Fusi, S., Sepulcri, L., Morin, J. B., Belli, A., & Antonutto, G. (2005).",
    title: "Sprint running: A new energetic approach.",
    journal: "Journal of Experimental Biology, 208(14), 2809–2816.",
  },
  {
    authors:
      "Osgnach, C., Poser, S., Bernardini, R., Rinaldo, R., & di Prampero, P. E. (2010).",
    title:
      "Energy cost and metabolic power in elite soccer: A new match analysis approach.",
    journal: "Medicine & Science in Sports & Exercise, 42(1), 170–178.",
  },
  {
    authors: "Higham, D. G., Pyne, D. B., Anson, J. M., & Eddy, A. (2012).",
    title: "Movement patterns in international rugby sevens.",
    journal:
      "International Journal of Sports Physiology and Performance, 7(1), 107–115.",
  },
  {
    authors:
      "Suarez-Arrones, L. J., Nuñez, F. J., Portillo, J., & Mendez-Villanueva, A. (2012).",
    title: "Running demands and heart rate responses in men rugby sevens.",
    journal:
      "Journal of Strength and Conditioning Research, 26(11), 3155–3159.",
  },
  {
    authors: "Ross, A., Gill, N., & Cronin, J. (2014).",
    title: "Match analysis and player characteristics in rugby sevens.",
    journal: "Sports Medicine, 44(3), 357–367.",
  },
  {
    authors:
      "Furlan, N., Waldron, M., Shorter, K., Gabbett, T. J., Mitchell, J., Fitzgerald, E., Osborne, M. A., & Gray, A. J. (2015).",
    title: "Running-intensity fluctuations in elite rugby sevens performance.",
    journal:
      "International Journal of Sports Physiology and Performance, 10(6), 802–807.",
  },
  {
    authors: "Sonderegger, K., Tschopp, M., & Taube, W. (2016).",
    title:
      "The challenge of evaluating the intensity of short actions in soccer: A new methodological approach using percentage acceleration.",
    journal: "PLOS ONE, 11(11), e0166534.",
  },
];
