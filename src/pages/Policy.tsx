import { PageDrawing, PageIntro, PageShell } from "../components/PageShell";
import policyCover from "../assets/covers/policy.svg";
import { RolesTimeline } from "../components/RolesTimeline";
import { policyRoles } from "../types/roles";

export function Policy() {
  return (
    <PageShell>
      <PageIntro
        title="Public policy, from Parliament to primary care"
        picture={<PageDrawing src={policyCover} />}
        description="At Australia's Department of Social Services, at the Parliamentary Library, and in Indigenous primary care."
      />

      <RolesTimeline roles={policyRoles} title="Policy roles" />
    </PageShell>
  );
}
