import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { scholarMetrics } from "../types/publications";

const lanes = [
  {
    to: "/research",
    title: "Research",
    text: `${scholarMetrics.publications} papers, from gene-guided prescribing to Indigenous health.`,
  },
  {
    to: "/policy",
    title: "Policy",
    text: "Disability and redress policy for the Australian government.",
  },
  {
    to: "/industry",
    title: "Industry",
    text: "Nine ventures I founded, helped build, or advised.",
  },
  {
    to: "/education",
    title: "Education",
    text: "From PhD research methods to a bootcamp for founders.",
  },
];

/** The four ways into the site, as one list with room for a line each. */
export function LanesSection() {
  return (
    <nav aria-label="Areas of work" className="px-3 md:px-5">
      <ul className="mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-white">
        {lanes.map((lane) => (
          <li key={lane.to} className="border-t border-gray-200 first:border-t-0">
            <Link
              to={lane.to}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 px-5 py-6 transition-colors duration-300 -outline-offset-4 hover:bg-sand md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:px-10 md:py-9"
            >
              <span className="text-[clamp(1.9rem,1.2rem+2.8vw,3.5rem)] font-bold leading-none tracking-[-0.04em] text-gray-900">
                {lane.title}
              </span>
              <span className="col-start-1 max-w-[44ch] text-pretty text-base leading-snug text-gray-600 transition-colors duration-300 group-hover:text-gray-800 md:col-start-2 md:text-lg">
                {lane.text}
              </span>
              <span className="col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full bg-paper text-gray-900 transition-[background-color,color,translate] duration-300 group-hover:translate-x-1 group-hover:bg-gray-900 group-hover:text-white md:col-start-3 md:row-span-1">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
