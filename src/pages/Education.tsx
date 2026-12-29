import { useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";
import { PageIntro, PageShell } from "../components/PageShell";
import { RoleCard } from "../components/RoleCard";
import { TeachingSection } from "../components/TeachingSection";
import { educationRoles } from "../types/roles";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const TLIA_ID = "tlia-entrepreneurship-bootcamp";

const educationStats = [
  { value: String(educationRoles.length), label: "roles" },
  {
    value: String(educationRoles.filter((role) => role.organization.includes("Stanford")).length),
    label: "at Stanford",
  },
  { value: String(new Set(educationRoles.map((role) => role.location)).size), label: "countries" },
];

export function Education(): JSX.Element {
  const [showCurriculum, setShowCurriculum] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const scrollTo = (element: HTMLElement | null, block: ScrollLogicalPosition) =>
    requestAnimationFrame(() =>
      element?.scrollIntoView({ behavior: prefersReducedMotion ? "instant" : "smooth", block }),
    );

  const toggle = () => {
    const next = !showCurriculum;
    setShowCurriculum(next);
    if (next) requestAnimationFrame(() => scrollTo(panelRef.current, "start"));
  };

  // Closing from the bottom removes everything above the button, so the reader
  // is taken back to the card they opened it from.
  const closeFromEnd = () => {
    setShowCurriculum(false);
    toggleRef.current?.focus({ preventScroll: true });
    scrollTo(toggleRef.current, "center");
  };

  return (
    <PageShell title="Education">
      <PageIntro
        title="Teaching research methods, nutrition, and how to start a venture"
        description="I led a Stanford Health Consulting Group project, and I mentor thesis students in Stanford's CHPR program. I've taught research methods at ANU and run the TLIA entrepreneurship bootcamp. I also write the residency curriculum for NOURISH PFEME."
        stats={educationStats}
      />

      <section className="px-3 pt-16 md:px-8 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="t-h2 mb-6 px-1 font-bold text-gray-900 md:mb-8 md:px-0">Teaching and curriculum roles</h2>

          <ul className="grid gap-3 md:grid-cols-2 md:gap-4">
            {educationRoles.map((role) => (
              <RoleCard
                key={role.id}
                role={role}
                action={
                  role.id === TLIA_ID ? (
                    <button
                      ref={toggleRef}
                      type="button"
                      onClick={toggle}
                      aria-expanded={showCurriculum}
                      aria-controls="tlia-bootcamp-detail"
                      className="btn btn-ink"
                    >
                      {showCurriculum ? "Hide the curriculum" : "See the curriculum"}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${showCurriculum ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    role.link && (
                      <Link to={role.link} className="btn btn-ink">
                        Read the case study
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )
                  )
                }
              />
            ))}
          </ul>
        </div>
      </section>

      <div id="tlia-bootcamp-detail" ref={panelRef} className="scroll-mt-2" hidden={!showCurriculum}>
        {showCurriculum && (
          <>
            <TeachingSection />
            <div className="px-4 pt-8 text-center">
              <button type="button" onClick={closeFromEnd} className="btn btn-white">
                Hide the curriculum
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </PageShell>
  );
}
