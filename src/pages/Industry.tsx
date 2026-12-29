import { motion } from "motion/react";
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
    <PageShell>
      <PageIntro
        title="Ventures I've founded, built, and advised"
        description="I founded Casa, and I led GenieRX to 2nd in the US at Harvard HSIL. I've also worked with Coethia, on the Adcem Fidson dialysis joint venture in Nigeria, on Stanford Medicine's HFTE with Microsoft, and on a Stanford XR project."
        stats={stats}
      />

      <section className="w-full px-4 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <VentureOrbit />
          </motion.div>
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
