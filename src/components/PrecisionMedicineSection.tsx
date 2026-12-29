import { Suspense, lazy, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { DnaHelix } from "./DnaHelix";

// The 3D model and its renderer only load once the section is on the page.
const DnaModel = lazy(() => import("./DnaModel").then((m) => ({ default: m.DnaModel })));

const topics = [
  {
    title: "Precision oncology",
    to: "/research#role-han-lab",
    link: "See this role",
    text: "I annotate tumor burden with the Han Lab at Stanford Medicine. The aim is to turn lung cancer scans into something a clinician can act on.",
  },
  {
    title: "Precision nutrition",
    to: "/project/nourish-meal-explorer",
    link: "Read the case study",
    text: "NOURISH puts behavior-change design together with meal recommendations, so that eating well lasts.",
  },
  {
    title: "Pharmacogenomics",
    to: "/project/pgx-llm-copilot",
    link: "Read the case study",
    text: "GenieRX takes pharmacogenomic evidence and CPIC guidelines and helps clinicians prescribe more safely while the patient is still in front of them.",
  },
];

export const PrecisionMedicineSection = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [modelFailed, setModelFailed] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  const flatHelix = (
    <DnaHelix
      className="absolute inset-0 block h-full w-full"
      orientation="horizontal"
      activeIndex={hovered ?? 0}
      segments={topics.length}
      accent="#8e2c36"
    />
  );

  return (
    <section className="px-4 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="t-h1 font-bold text-gray-900">Precision medicine projects</h2>

        {/* The helix is split in three. Each third lights up with its project. */}
        <div className="relative mt-6 aspect-[5/2] w-full" aria-hidden="true" onMouseLeave={() => setHovered(null)}>
          {prefersReducedMotion || modelFailed ? (
            flatHelix
          ) : (
            <Suspense fallback={flatHelix}>
              <DnaModel
                className="absolute inset-0 h-full w-full"
                hovered={hovered}
                segments={topics.length}
                onError={() => setModelFailed(true)}
              />
            </Suspense>
          )}
          <div className="absolute inset-0 hidden grid-cols-3 md:grid">
            {topics.map((topic, index) => (
              <div key={topic.title} onMouseEnter={() => setHovered(index)} />
            ))}
          </div>
        </div>

        <ul className="mt-8 grid gap-9 md:grid-cols-3 md:gap-10">
          {topics.map((topic, index) => (
            <li
              key={topic.title}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(index)}
              onBlur={() => setHovered(null)}
            >
              <h3
                className={`text-2xl font-bold leading-tight tracking-[-0.03em] transition-colors duration-300 ${
                  hovered === index ? "text-oxblood" : "text-gray-900"
                }`}
              >
                {topic.title}
              </h3>
              <p className="mt-2.5 max-w-[48ch] leading-relaxed text-gray-700">{topic.text}</p>
              <Link
                to={topic.to}
                className="text-link mt-2 inline-flex min-h-11 items-center gap-1.5 font-semibold text-gray-900"
              >
                {topic.link}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">: {topic.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
