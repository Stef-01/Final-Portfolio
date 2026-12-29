import { motion } from "motion/react";
import { Sparkles, Activity, Dna, Microscope, Stethoscope, Brain, Leaf, Bot } from "lucide-react";
import { usePhoneLayout } from "../hooks/usePhoneLayout";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

// Final resting spots (px from the centre), set out in rows so no two pills touch:
// four rows of two on a phone (fits a 320px screen), a looser cloud on desktop.
const TOPICS = [
    { text: "Pharmacogenomics", icon: Dna, phone: [-72, -84], desk: [-95, -105] },
    { text: "AI in healthcare", icon: Brain, phone: [70, -84], desk: [95, -105] },
    { text: "LLM decision support", icon: Bot, phone: [-90, -28], desk: [-150, -35] },
    { text: "Digital health", icon: Stethoscope, phone: [40, -28], desk: [0, -35] },
    { text: "Indigenous health", icon: Sparkles, phone: [-70, 28], desk: [-90, 35] },
    { text: "Health systems", icon: Activity, phone: [75, 28], desk: [160, -35] },
    { text: "Precision medicine", icon: Microscope, phone: [-60, 84], desk: [100, 35] },
    { text: "Nutrition", icon: Leaf, phone: [75, 84], desk: [0, 105] },
] as const;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const PILL_CLASS =
    "absolute left-1/2 top-1/2 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-black/10 bg-white px-3 py-1.5 text-[12px] font-medium text-gray-900 shadow-[0_8px_24px_-14px_rgba(0,0,0,0.3)] md:gap-2 md:px-4 md:py-2 md:text-sm";

export function AboutSection() {
    const isPhoneLayout = usePhoneLayout();
    const reduceMotion = usePrefersReducedMotion();

    return (
        <section className="relative flex flex-col items-center justify-center overflow-hidden px-4 py-16 md:min-h-[100svh] md:px-8 md:py-8">
            <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 md:gap-16 lg:grid-cols-2">
                {/* Research topics spread out from one point: one authored moment, no frame around it. */}
                <div className="relative aspect-[4/3]" role="list" aria-label="Research topics">
                    {TOPICS.map((topic, index) => {
                        const [x, y] = isPhoneLayout ? topic.phone : topic.desk;
                        const Icon = topic.icon;
                        const pill = (
                            <>
                                <Icon className="h-3.5 w-3.5 text-gray-500 md:h-4 md:w-4" strokeWidth={1.75} aria-hidden="true" />
                                {topic.text}
                            </>
                        );
                        // Reduced motion: no spread, the pills simply sit where the current layout puts them.
                        if (reduceMotion) {
                            return (
                                <div
                                    key={topic.text}
                                    role="listitem"
                                    className={PILL_CLASS}
                                    style={{ translate: `calc(-50% + ${x}px) calc(-50% + ${y}px)` }}
                                >
                                    {pill}
                                </div>
                            );
                        }
                        return (
                            <motion.div
                                key={topic.text}
                                role="listitem"
                                className={PILL_CLASS}
                                style={{ translate: "-50% -50%" }}
                                initial={{ x: 0, y: 0, scale: 0.9, opacity: 0 }}
                                whileInView={{ x, y, scale: 1, opacity: 1 }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{ type: "spring", stiffness: 140, damping: 20, delay: 0.1 + index * 0.05 }}
                            >
                                {pill}
                            </motion.div>
                        );
                    })}
                </div>

                <div className="space-y-10 md:space-y-12">
                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
                        className="font-['Clash_Grotesk',_sans-serif] text-lg leading-relaxed text-gray-700 md:text-2xl"
                    >
                        Stanford labs, the Australian government, and the clinics that see patients don't talk to each other much. I work across all three.
                    </motion.p>

                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
                        className="font-['Clash_Grotesk',_sans-serif] text-lg font-medium leading-relaxed text-gray-900 md:text-2xl"
                    >
                        What I care about is getting health technology to the people health systems leave out. That means remote Indigenous clinics, hospitals with few resources, and patients whose medications nobody has checked against each other.
                    </motion.p>

                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
                        className="font-['Playfair_Display',_serif] text-2xl font-bold italic text-gray-900"
                    >
                        Stefan T.
                    </motion.p>
                </div>
            </div>
        </section>
    );
}
