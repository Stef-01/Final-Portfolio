import { Fragment } from "react";
import { motion } from "motion/react";
import { EASE_OUT } from "../lib/motion";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/**
 * Page-title reveal: each word rises out of its own clipped line box, 40ms
 * apart, matching the hero name. It plays once when the page opens. Headings
 * further down are plain text, so they never depend on a scroll trigger.
 */
export function RevealText({ text, delay = 0 }: { text: string; delay?: number }) {
    const prefersReducedMotion = usePrefersReducedMotion();
    if (prefersReducedMotion) return <>{text}</>;

    const words = text.split(/\s+/).filter(Boolean);

    return (
        <motion.span
            initial="hidden"
            animate="shown"
            transition={{ staggerChildren: 0.04, delayChildren: delay }}
        >
            {words.map((word, i) => (
                <Fragment key={i}>
                    {/* Padding keeps descenders from being clipped; the matching
                        negative margin keeps the spacing. */}
                    <span className="-mx-[0.05em] -mb-[0.14em] inline-block overflow-hidden px-[0.05em] pb-[0.14em] align-bottom">
                        <motion.span
                            className="inline-block"
                            variants={{
                                hidden: { y: "105%" },
                                shown: { y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
                            }}
                        >
                            {word}
                        </motion.span>
                    </span>
                    {i < words.length - 1 && " "}
                </Fragment>
            ))}
        </motion.span>
    );
}
