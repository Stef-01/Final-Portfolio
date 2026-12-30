import { PageIntro, PageShell } from "../components/PageShell";
import { RolesGrid } from "../components/RolesGrid";
import { VentureOrbit } from "../components/VentureOrbit";
import { industryRoles } from "../types/roles";

const stats = [
  { value: String(industryRoles.length), label: "ventures and advisory roles" },
  { value: "7th of 3,500", label: "teams worldwide at Harvard HSIL" },
  { value: "1st", label: "for Social Good at Stanford XR Hack the Bay" },
];

export function Industry() {
  return (
    <PageShell>
      <PageIntro
        title="Ventures I've founded, built, and advised"
        description="Product, strategy, and operations in nutrition, prescribing, diagnostics, and medical devices."
        stats={stats}
      />

      {/* The map repeats the cards below, so phones go straight to the cards. */}
      <section className="hidden px-8 pt-24 md:block">
        <div className="mx-auto max-w-6xl">
          <VentureOrbit />
        </div>
      </section>

      <RolesGrid
        roles={industryRoles}
        title="What I did at each one"
      />
    </PageShell>
  );
}
