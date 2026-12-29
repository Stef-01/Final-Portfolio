import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { PageIntro, PageShell } from "../components/PageShell";
import { PublicationsSection } from "../components/PublicationsSection";
import { PrecisionMedicineSection } from "../components/PrecisionMedicineSection";
import { SystemsMapSection } from "../components/SystemsMapSection";
import { RolesTimeline } from "../components/RolesTimeline";
import { researchRoles } from "../types/roles";
import { googleScholarUrl, publications, scholarMetrics } from "../types/publications";

export function Research() {
  const [showPublications, setShowPublications] = useState(false);

  return (
    <PageShell title="Research">
      <PageIntro
        title="Research, from the clinic to whole populations"
        description="I study gene-guided prescribing, lung cancer, and AI diagnostics. I also look at what helps Indigenous health programs work in practice."
        stats={[
          { value: scholarMetrics.publications, label: "publications" },
          { value: scholarMetrics.citations, label: "citations" },
          { value: scholarMetrics.hIndex, label: "h-index" },
          { value: scholarMetrics.i10Index, label: "i10-index" },
        ]}
      >
        <a
          href={googleScholarUrl}
          target="_blank"
          rel="noreferrer"
          className="text-link mt-5 inline-flex min-h-11 items-center gap-1.5 font-semibold text-gray-900"
        >
          Google Scholar
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </PageIntro>

      <PrecisionMedicineSection />

      <RolesTimeline roles={researchRoles} title="Research roles" />

      <SystemsMapSection />

      <section className="px-3 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 px-1 md:px-0 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="t-h1 font-bold text-gray-900">Peer-reviewed publications</h2>
              <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-gray-700">
                Ten papers on pharmacogenomics, global health, implementation, and clinical outcomes.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button
                type="button"
                aria-expanded={showPublications}
                aria-controls="publications-panel"
                onClick={() => setShowPublications((visible) => !visible)}
                className="btn btn-ink"
              >
                {showPublications ? "Show titles only" : "Show summaries and talks"}
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ${showPublications ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <a href={googleScholarUrl} target="_blank" rel="noreferrer" className="btn btn-white">
                Google Scholar
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div id="publications-panel" className="mt-8 md:mt-10">
            {showPublications ? (
              <PublicationsSection />
            ) : (
              <ul className="rounded-[28px] bg-white px-5 md:px-10">
                {publications.map((paper) => (
                  <li key={paper.id} className="border-t border-gray-200 first:border-t-0">
                    <a
                      href={paper.paperUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group grid grid-cols-[1fr_auto] gap-x-5 gap-y-1 py-5 md:grid-cols-[4.5rem_1fr_auto] md:py-6"
                    >
                      <span className="col-span-2 text-gray-600 md:col-span-1 md:pt-px">{paper.year}</span>
                      <span>
                        <span className="block max-w-[62ch] text-lg font-semibold leading-snug text-gray-900 transition-colors group-hover:text-oxblood">
                          {paper.title}
                        </span>
                        <span className="mt-1.5 block leading-relaxed text-gray-600">
                          <span className="italic">{paper.journal}</span>. {paper.authorRole}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="mt-1 h-5 w-5 text-gray-500 transition-colors group-hover:text-oxblood"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
