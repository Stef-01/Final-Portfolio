import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useScroll } from "motion/react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

/** A vertical line that fills as the reader scrolls past it. Pair the list
 *  items with <SpineDot />. The line only decorates: nothing waits for it. */
export function Spine({ children, className = "" }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = usePrefersReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });

    return (
        <div ref={ref} className={`relative ${className}`}>
            <div aria-hidden="true" className="absolute bottom-0 left-[7px] top-3 w-0.5 rounded-full bg-gray-300">
                <motion.div
                    className="h-full w-full origin-top rounded-full bg-oxblood"
                    style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
                />
            </div>
            {children}
        </div>
    );
}

export const SpineDot = ({ className = "" }: { className?: string }) => (
    <span
        aria-hidden="true"
        className={`absolute left-0 h-4 w-4 rounded-full border-[3px] border-paper bg-oxblood ${className}`}
    />
);
