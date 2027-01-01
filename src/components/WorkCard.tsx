import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE_OUT } from "../lib/motion";
import { fitLongestWord } from "../lib/fitLongestWord";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import type { Project } from "../types/project";

interface WorkCardProps {
    project: Project;
    /** Full-width card with the picture beside the text, for the rows that anchor the grid. */
    wide?: boolean;
}

export const WorkCard = ({ project, wide = false }: WorkCardProps) => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <Link
            to={`/project/${project.id}`}
            className={`group grid h-full overflow-hidden rounded-[28px] bg-white p-3 transition-transform duration-300 active:scale-[0.99] ${
                wide
                    ? "md:grid-cols-[1.35fr_1fr]"
                    : "grid-cols-[7.5rem_1fr] items-center md:grid-cols-1 md:content-start md:items-stretch"
            }`}
        >
            {/* The picture opens from a slight inset, echoing the hero panel. */}
            <motion.div
                initial={prefersReducedMotion ? false : { clipPath: "inset(6% 6% 6% 6% round 20px)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
                className={`picture-edge overflow-hidden rounded-[20px] bg-paper ${
                    wide ? "aspect-video md:self-center" : "aspect-square md:aspect-video"
                }`}
            >
                <img
                    src={project.cover}
                    alt=""
                    width={1280}
                    height={720}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                    decoding="async"
                />
            </motion.div>

            <div className={`flex flex-col ${
                    wide ? "px-3 pb-3 pt-6 md:justify-center md:px-9 md:py-6" : "py-1 pl-4 pr-2 md:px-4 md:pb-3 md:pt-6"
                }`}>
                <div className="flex items-start justify-between gap-5">
                    <h3
                        className={`min-w-0 font-bold text-gray-900 ${wide ? "t-h1" : "t-card"}`}
                        style={fitLongestWord(project.title, wide ? "8.75rem" : "11.5rem")}
                    >
                        {project.title}
                    </h3>
                    <span
                        className={`h-11 w-11 shrink-0 place-items-center rounded-full bg-gray-900 text-white transition-[rotate,background-color] duration-300 ease-out group-hover:-rotate-45 group-hover:bg-oxblood ${
                            wide ? "grid" : "hidden md:grid"
                        }`}
                    >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                </div>
                <p
                    className={`max-w-[46ch] text-gray-700 ${
                        wide ? "mt-3 text-lg leading-snug" : "mt-1.5 leading-snug md:mt-3 md:leading-relaxed"
                    }`}
                >
                    {project.subtitle}
                </p>
            </div>
        </Link>
    );
};
