import { motion } from "motion/react";
import { Sparkles, Activity, Dna, Microscope, Stethoscope, Brain, Leaf, Bot } from "lucide-react";
import { usePhoneLayout } from "../hooks/usePhoneLayout";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

const TOPICS = [
    { text: "pharmacogenomics", icon: Dna, phone: [-68, -78], desk: [-120, -80] },
    { text: "AI healthcare", icon: Brain, phone: [64, -78], desk: [100, -90] },
    { text: "digital health", icon: Stethoscope, phone: [74, -4], desk: [140, -10] },
    { text: "indigenous health", icon: Sparkles, phone: [-70, 52], desk: [-130, 60] },
    { text: "health systems", icon: Activity, phone: [0, 22], desk: [0, 20] },
    { text: "precision medicine", icon: Microscope, phone: [66, 84], desk: [110, 90] },
    { text: "nutrition", icon: Leaf, phone: [-58, 90], desk: [130, 50] },
    { text: "LLM CDS", icon: Bot, phone: [-14, -18], desk: [-90, -40] },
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
                        I work across three worlds that rarely talk to each other: Stanford labs, Australian government, and the clinics that see patients.
                    </motion.p>

                    <motion.p
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2, ease: EASE_OUT }}
                        className="font-['Clash_Grotesk',_sans-serif] text-lg font-medium leading-relaxed text-gray-900 md:text-2xl"
                    >
                        My focus is health technology reaching the people systems leave out: remote Indigenous clinics, low-resource hospitals, and patients on medications no one has reconciled.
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
