import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { EASE_OUT } from "../lib/motion";
import { fitLongestWord } from "../lib/fitLongestWord";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import type { Project } from "../types/project";
import { ImageWithFallback } from "./ImageWithFallback";

interface WorkCardProps {
    project: Project;
    /** Full-width card with the picture beside the text, for the rows that anchor the grid. */
    wide?: boolean;
}

export const WorkCard = ({ project, wide = false }: WorkCardProps) => {
    const prefersReducedMotion = usePrefersReducedMotion();
    const contain = project.heroFit === "contain";

    return (
        <Link
            to={`/project/${project.id}`}
            className={`group grid h-full overflow-hidden rounded-[28px] bg-white p-3 transition-transform duration-300 active:scale-[0.99] ${
                wide ? "md:grid-cols-[1.35fr_1fr]" : "content-start"
            }`}
        >
            {/* The picture opens from a slight inset, echoing the hero panel. */}
            <motion.div
                initial={prefersReducedMotion ? false : { clipPath: "inset(6% 6% 6% 6% round 20px)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 20px)" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
                className={`picture-edge aspect-video overflow-hidden rounded-[20px] bg-paper ${wide ? "md:self-center" : ""}`}
            >
                <ImageWithFallback
                    src={project.image}
                    alt=""
                    wrapperClassName="h-full w-full"
                    // One shape for every card, so titles line up across a row. The
                    // taller 8:5 pictures lose a sliver at the bottom.
                    className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        contain && project.heroAspect !== "8/5" ? "object-contain" : "object-cover object-top"
                    }`}
                    loading="lazy"
                    decoding="async"
                    sizes={wide ? "(max-width: 768px) 92vw, 720px" : "(max-width: 768px) 92vw, 600px"}
                />
            </motion.div>

            <div className={`flex flex-col px-3 pb-3 pt-6 md:px-4 ${wide ? "md:justify-center md:px-9 md:py-6" : ""}`}>
                <div className="flex items-start justify-between gap-5">
                    <h3
                        className={`min-w-0 font-bold text-gray-900 ${wide ? "t-h1" : "t-card"}`}
                        style={fitLongestWord(project.title, "8.75rem")}
                    >
                        {project.title}
                    </h3>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gray-900 text-white transition-[rotate,background-color] duration-300 ease-out group-hover:-rotate-45 group-hover:bg-oxblood">
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                </div>
                <p className={`mt-3 max-w-[46ch] text-gray-700 ${wide ? "text-lg leading-snug" : "leading-relaxed"}`}>
                    {project.subtitle}
                </p>
                {wide && <p className="mt-4 max-w-[52ch] leading-relaxed text-gray-600">{project.description}</p>}
            </div>
        </Link>
    );
};
