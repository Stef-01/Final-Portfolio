import React from "react";
import { motion } from "motion/react";
import { RevealText } from "./RevealText";
import { WorkCard } from "./WorkCard";
import { projects } from "../types/project";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export const LatestWorkSection = () => {
    const prefersReducedMotion = usePrefersReducedMotion();

    return (
        <section className="relative overflow-hidden px-3 md:px-5" id="work">
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex snap-start snap-always flex-col items-center justify-center pb-8 pt-16 text-center md:min-h-[100svh] md:py-20">
                        <h2 className="t-h1 font-bold leading-none tracking-[-0.04em] text-gray-900">
                            <RevealText
                                text={[
                                    { text: "Selected" },
                                    {
                                        text: "projects",
                                        className: "font-['Playfair_Display',_serif] font-semibold italic text-oxblood",
                                    },
                                ]}
                            />
                        </h2>
                    </div>

                    <div className="grid grid-cols-1">
                        {projects.map((project, index) => (
                            <div
                                key={project.id}
                                className="box-border flex items-center snap-start snap-always py-2 md:h-[100svh] md:py-6"
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: prefersReducedMotion ? 12 : 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6, delay: Math.min(index * 0.06, 0.28) }}
                                    className="w-full"
                                >
                                    <WorkCard
                                        id={project.id}
                                        title={project.title}
                                        subtitle={project.subtitle}
                                        description={project.description}
                                        image={project.image}
                                        imageFit={project.heroFit}
                                        imageAspect={project.heroAspect}
                                    />
                                </motion.div>
                            </div>
                        ))}
                    </div>
            </div>
        </section>
    );
};
