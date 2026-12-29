import { PageIntro, PageShell } from "../components/PageShell";
import { RolesTimeline } from "../components/RolesTimeline";
import { policyRoles } from "../types/roles";

const stats = [
  { value: String(policyRoles.length), label: "policy and implementation roles" },
  { value: "3", label: "Department of Social Services teams" },
  { value: "1", label: "Parliamentary Library internship" },
];

export function Policy() {
  return (
    <PageShell title="Policy">
      <PageIntro
        title="Public policy, and putting it into practice"
        description="I worked in three teams at Australia's Department of Social Services: NDIS outcomes, NDIS financial policy, and the National Redress Scheme. I also interned at the Parliamentary Library, and I've researched how preventive care gets delivered in Indigenous primary care."
        stats={stats}
      />

      <RolesTimeline roles={policyRoles} title="Policy and implementation roles" />
    </PageShell>
  );
}
