"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { academyItems, type AcademyItem } from "@/content/academy";
import {
  researchCollections,
  standaloneResearchArticles,
} from "@/data/researchArticles";
import { ResearchCard } from "@/components/research/ResearchCard";
import { AcademyItemModal } from "./AcademyItemModal";

export function AcademyResearchClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedItem, setSelectedItem] = useState<AcademyItem | null>(null);

  const researchWhitepapers = academyItems.filter(
    (item) => item.category === "Research & Method"
  );

  useEffect(() => {
    const idParam = searchParams.get("id");
    if (!idParam) return;
    const match = researchWhitepapers.find((item) => item.id === idParam);
    if (match) setSelectedItem(match);
  }, [searchParams, researchWhitepapers]);

  function handleCloseModal() {
    setSelectedItem(null);
    if (searchParams.get("id")) {
      router.replace("/academy/ricerca", { scroll: false });
    }
  }

  const totalStudies =
    researchCollections.length +
    standaloneResearchArticles.length +
    researchWhitepapers.length;

  return (
    <section className="relative bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
              LIBRERIA SCIENTIFICA // RICERCA &amp; METODO
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900">
              Studi Scientifici, Modelli di Prestazione &amp; Whitepaper
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Ricerche longitudinali ospitate e approfondimenti metodologici
              MOV3: un unico formato standardizzato per consultare dati,
              protocolli e grafici interattivi.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            {totalStudies}{" "}
            {totalStudies === 1 ? "STUDIO PUBBLICATO" : "STUDI PUBBLICATI"}
          </span>
        </div>

        {/* Uniform 3-Column Standard Card Grid for ALL studies & technical articles */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {standaloneResearchArticles.map((paper) => {
            const isMov3 = paper.brand === "MOV3";
            return (
              <ResearchCard
                key={paper.id}
                brand={paper.brand ?? "RDM"}
                categoryBadge={paper.categoryBadge}
                formatLabel={paper.formatLabel}
                title={paper.title}
                abstract={paper.subtitle}
                pills={paper.pills}
                attribution={
                  isMov3
                    ? {
                        type: "mov3",
                        authorLine: paper.authorName,
                        metaLine: `Ricerca Originale MOV3 · ${paper.originalYear}`,
                      }
                    : {
                        type: "rdm",
                        logoSrc: paper.authorLogo,
                        authorLine:
                          paper.cardAuthorLine ??
                          `${paper.authorName} (${paper.authorBrand}, ${paper.originalYear})`,
                        hostedLine: `Ospitato su ${paper.hostedBy}`,
                      }
                }
                ctaLabel="Apri Studio"
                href={`/academy/ricerca/${paper.slug}`}
              />
            );
          })}

          {researchWhitepapers.map((item) => (
            <ResearchCard
              key={item.id}
              categoryBadge={item.code}
              formatLabel="Articolo Tecnico"
              title={item.title}
              abstract={item.summary}
              pills={item.tags.slice(0, 3)}
              attribution={{
                type: "mov3",
                authorLine: "MOV3 Academy",
                metaLine: item.readTimeOrDuration,
              }}
              ctaLabel="Apri Studio"
              onClick={() => setSelectedItem(item)}
            />
          ))}

          {researchCollections.map((study) => (
            <ResearchCard
              key={study.id}
              categoryBadge={study.sportCategory}
              formatLabel={`${study.chapterSlugs.length} Capitoli`}
              title={study.title}
              abstract={study.executiveSummary}
              pills={["2014–2020", ">100 Match", "Grafici Interattivi"]}
              attribution={{
                type: "rdm",
                logoSrc: study.authorLogo,
                authorLine: `${study.authorName} (${study.authorBrand}, ${study.year})`,
                hostedLine: `Ospitato su ${study.hostedBy}`,
              }}
              ctaLabel="Apri Studio"
              href={`/academy/ricerca/${study.collectionSlug}`}
            />
          ))}
        </div>
      </div>

      <AcademyItemModal item={selectedItem} onClose={handleCloseModal} />
    </section>
  );
}
