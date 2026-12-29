import React, { Suspense, lazy, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { DnaHelix } from "./DnaHelix";

// The 3D model + renderer (~3.4 MB GLB) only loads once the section is reached.
const DnaModel = lazy(() => import("./DnaModel").then((m) => ({ default: m.DnaModel })));

const categories = [
  {
    id: "precision-oncology",
    label: "Precision oncology",
    shortLabel: "Oncology",
    targetId: "role-han-lab",
    ctaLabel: "See this role",
    blurb:
      "I annotate tumor burden with the Han Lab at Stanford Medicine. The aim is to turn lung cancer scans into something a clinician can act on.",
  },
  {
    id: "nourish-meal-explorer",
    label: "Precision nutrition",
    shortLabel: "Nutrition",
    route: "/project/nourish-meal-explorer",
    ctaLabel: "Read the case study",
    blurb:
      "NOURISH puts behavior-change design together with meal recommendations, so that eating well lasts.",
  },
  {
    id: "pgx-llm-copilot",
    label: "Pharmacogenomics",
    shortLabel: "Pharmacogenomics",
    route: "/project/pgx-llm-copilot",
    ctaLabel: "Read the case study",
    blurb:
      "GenieRX takes pharmacogenomic evidence and CPIC guidelines and helps clinicians prescribe more safely while the patient is still in front of them.",
  },
];

export const PrecisionMedicineSection = () => {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const prefersReducedMotion = usePrefersReducedMotion();

  const activeIndex = hovered ?? selected;
  const active = categories[activeIndex];
  const open = (index: number) => {
    const category = categories[index];
    setSelected(index);

    if ("route" in category && category.route) {
      navigate(category.route);
      return;
    }

    if ("targetId" in category && category.targetId) {
      document.getElementById(category.targetId)?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const fallbackHelix = (
    <DnaHelix
      className="absolute inset-0 block h-full w-full"
      orientation="horizontal"
      activeIndex={activeIndex}
      segments={categories.length}
      accent="#8e2c36"
    />
  );

  return (
    <section className="w-full px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl t-h2 font-bold tracking-[-0.03em] text-gray-900">
          Precision medicine projects
        </h2>
      </div>

      {/* 3D helix stage */}
      <div className="mx-auto mt-10 max-w-6xl">
        <div className="relative">
          <div className="relative aspect-[5/2] w-full">
            {prefersReducedMotion ? (
              fallbackHelix
            ) : (
              <Suspense fallback={fallbackHelix}>
                <DnaModel
                  className="absolute inset-0 h-full w-full"
                  hovered={hovered}
                  segments={categories.length}
                  reducedMotion={false}
                />
              </Suspense>
            )}

            {/* Transparent hover zones drive category selection over the model */}
            <div
              className="absolute inset-0 z-10 grid grid-cols-3"
              onMouseLeave={() => setHovered(null)}
            >
              {categories.map((category, index) => (
                <button
                  key={category.id}
                  type="button"
                  aria-label={`Open ${category.label}`}
                  onMouseEnter={() => setHovered(index)}
                  onFocus={() => {
                    setHovered(index);
                    setSelected(index);
                  }}
                  onBlur={() => setHovered(null)}
                  onClick={() => open(index)}
                  className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood/40 focus-visible:ring-inset"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Minimal segment ticks — keyboard-accessible, align under each band */}
        <div className="mt-5 grid grid-cols-3">
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => {
                setHovered(index);
                setSelected(index);
              }}
              onBlur={() => setHovered(null)}
              onClick={() => open(index)}
              className={`px-1 text-center text-[11px] md:text-sm font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:text-oxblood ${
                activeIndex === index ? "text-oxblood" : "text-gray-400 hover:text-oxblood"
              }`}
            >
              {category.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Minimal active readout — text only, no card */}
      <div className="mx-auto mt-12 max-w-2xl text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            <p className="text-base md:text-lg leading-relaxed text-gray-600">
              {active.blurb}
            </p>
            <button
              type="button"
              onClick={() => open(activeIndex)}
              className="group mt-5 inline-flex items-center gap-1.5 rounded text-sm font-semibold text-gray-900 underline decoration-gray-900/20 underline-offset-4 transition-colors hover:decoration-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30 focus-visible:ring-offset-2"
            >
              {active.ctaLabel}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
