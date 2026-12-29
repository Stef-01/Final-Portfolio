import { PageIntro, PageShell } from "../components/PageShell";
import { RolesGrid } from "../components/RolesGrid";
import { VentureOrbit } from "../components/VentureOrbit";
import { industryRoles } from "../types/roles";

const stats = [
  { value: String(industryRoles.length), label: "ventures and advisory roles" },
  { value: "7th of 3,500", label: "worldwide at Harvard HSIL" },
  { value: "1st", label: "for Social Good at Stanford XR Hack the Bay" },
];

export function Industry() {
  return (
    <PageShell title="Industry">
      <PageIntro
        title="Ventures I've founded, built, and advised"
        description="I founded Casa, and I led GenieRX to 2nd in the US at Harvard HSIL. I've also worked with Coethia, on the Adcem Fidson dialysis joint venture in Nigeria, on Stanford Medicine's HFTE with Microsoft, and on a Stanford XR project."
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
        intro="This was product, strategy, and operations work for companies in nutrition, clinical decision support, diagnostics, and medical devices."
      />
    </PageShell>
  );
}
