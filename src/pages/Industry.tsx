import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageIntro, PageShell } from "../components/PageShell";
import { RolesGrid } from "../components/RolesGrid";
import { SkillLinks } from "../components/SkillLinks";
import { WorkCard } from "../components/WorkCard";
import { projects } from "../types/project";
import { industryRoles } from "../types/roles";

const pictured = ["pgx-llm-copilot", "dialysis-device-gtm", "casa", "neuragility-xr-prehab"].flatMap((id) =>
  projects.filter((project) => project.id === id),
);
/** Projects with a live link that stays with the reader. */
const running = projects.filter((project) => project.links?.some((link) => link.follows));

const stats = [
  { value: "7th of 3,500", label: "teams in Harvard's health innovation competition" },
  { value: "1st", label: "for Social Good at Stanford XR Hack the Bay" },
];

export function Industry() {
  return (
    <PageShell>
      <PageIntro
        title="Health startups and student projects"
        description="Product, strategy, and operations in nutrition, prescribing, diagnostics, and medical devices."
        stats={stats}
        picture={
          <ul className="grid grid-cols-2 gap-3 md:gap-4">
            {pictured.map((project) => (
              <li key={project.id}>
                <Link to={`/project/${project.id}`} className="group block overflow-hidden rounded-[20px]">
                  <img
                    src={project.cover}
                    alt={project.title}
                    width={1280}
                    height={720}
                    decoding="async"
                    className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </Link>
              </li>
            ))}
          </ul>
        }
      >
        <Link to="/experience/product-management" className="btn btn-ink mt-7">
          Product work in detail
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </PageIntro>

      <RolesGrid
        roles={industryRoles}
        title="What I did at each one"
      />

      <section className="px-3 pt-24 md:px-8 md:pt-32" aria-labelledby="try-title">
        <div className="mx-auto max-w-6xl">
          <h2 id="try-title" className="t-h1 px-1 font-bold text-gray-900 md:px-0">
            Two you can try today
          </h2>
          <ul className="mt-7 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-4">
            {running.map((project) => (
              <li key={project.id}>
                <WorkCard project={project} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SkillLinks ids={["product-management", "strategy-consulting", "medical-devices"]} />
    </PageShell>
  );
}
