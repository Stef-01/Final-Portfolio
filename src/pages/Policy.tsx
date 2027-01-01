import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageDrawing, PageIntro, PageShell } from "../components/PageShell";
import policyCover from "../assets/covers/policy.svg";
import { RolesTimeline } from "../components/RolesTimeline";
import { SkillLinks } from "../components/SkillLinks";
import { policyRoles, researchRoles } from "../types/roles";

const isResearch = (id: string) => id === "anu-atsi-implementation" || id === "who-goarn";
const government = policyRoles.filter((role) => !isResearch(role.id));
const research = [...policyRoles, ...researchRoles].filter((role) => isResearch(role.id));

export function Policy() {
  return (
    <PageShell>
      <PageIntro
        title="Public policy, from Parliament to primary care"
        picture={<PageDrawing src={policyCover} />}
        description="I was a policy officer at Australia's Department of Social Services. Before that I was an intern at the Parliamentary Library."
      >
        <Link to="/experience/health-policy" className="btn btn-ink mt-7">
          Policy work in detail
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageIntro>

      <RolesTimeline roles={government} title="In government" />

      <RolesTimeline roles={research} title="Policy research" />

      <SkillLinks ids={["health-policy", "medical-devices", "global-health"]} />
    </PageShell>
  );
}
