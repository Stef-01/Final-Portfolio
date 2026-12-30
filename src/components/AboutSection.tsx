import { motion } from "motion/react";
import { Users, Activity, Dna, Microscope, Stethoscope, Brain, Leaf, Bot } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { SPRING } from "../lib/motion";

const TOPICS = [
    { text: "Pharmacogenomics", icon: Dna },
    { text: "AI in healthcare", icon: Brain },
    { text: "LLM decision support", icon: Bot },
    { text: "Digital health", icon: Stethoscope },
    { text: "Indigenous health", icon: Users },
    { text: "Precision medicine", icon: Microscope },
    { text: "Health systems", icon: Activity },
    { text: "Nutrition", icon: Leaf },
];

export function AboutSection() {
    const reduceMotion = usePrefersReducedMotion();

    return (
        <section className="px-4 py-24 md:px-8 md:py-36">
            <div className="mx-auto grid max-w-6xl items-end gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
                <div>
                    <p className="max-w-[34ch] text-[clamp(1.5rem,1.1rem+1.7vw,2.4rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-gray-900">
                        Labs, government, and clinics don't talk to each other much. I've worked in all three.
                    </p>
                </div>

                {/* The topics spread out from their shared center as the section arrives. */}
                <ul className="flex flex-wrap gap-2.5 lg:justify-end" aria-label="What I work on">
                    {TOPICS.map(({ text, icon: Icon }, index) => (
                        <motion.li
                            key={text}
                            initial={reduceMotion ? false : { x: index % 2 ? -36 : 36, y: (3.5 - index) * 9, scale: 0.92 }}
                            whileInView={{ x: 0, y: 0, scale: 1 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ ...SPRING, duration: 0.8, delay: index * 0.03 }}
                            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[15px] font-medium text-gray-900"
                        >
                            <Icon className="h-4 w-4 text-oxblood" strokeWidth={1.75} aria-hidden="true" />
                            {text}
                        </motion.li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
