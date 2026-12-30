import { PageIntro, PageShell } from "../components/PageShell";
import { RolesTimeline } from "../components/RolesTimeline";
import { policyRoles } from "../types/roles";

export function Policy() {
  return (
    <PageShell>
      <PageIntro
        title="Public policy, and putting it into practice"
        description="Three teams at Australia's Department of Social Services, the Parliamentary Library, and research in Indigenous primary care."
      />

      <RolesTimeline roles={policyRoles} title="Policy and implementation roles" />
    </PageShell>
  );
}
