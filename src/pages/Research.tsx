import { PageDrawing, PageIntro, PageShell } from "../components/PageShell";
import researchCover from "../assets/covers/research.svg";
import { PapersSection } from "../components/PapersSection";
import { PrecisionMedicineSection } from "../components/PrecisionMedicineSection";
import { RolesTimeline } from "../components/RolesTimeline";
import { SkillLinks } from "../components/SkillLinks";
import { researchRoles } from "../types/roles";
import { publications, scholarMetrics } from "../types/publications";

const firstAuthor = publications.filter((paper) => paper.authorRole === "First author" || paper.authorRole === "Sole author").length;

export function Research() {
  return (
    <PageShell>
      <PageIntro
        title="Research, from the clinic to whole populations"
        picture={<PageDrawing src={researchCover} />}
        description="Gene-guided prescribing, lung cancer, AI diagnostics, and Indigenous health."
        stats={[
          { value: publications.length, label: "papers" },
          { value: firstAuthor, label: "as first author" },
          { value: scholarMetrics.citations, label: "citations" },
        ]}
      />

      <PapersSection />

      <PrecisionMedicineSection />

      <RolesTimeline roles={researchRoles} title="Research roles" />

      <SkillLinks ids={["clinical-ai", "epidemiology", "global-health"]} />
    </PageShell>
  );
}
