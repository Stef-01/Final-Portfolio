import React from "react";
import { motion } from "motion/react";
import { ContactSection } from "./ContactSection";
import { SiteHeader } from "./SiteHeader";
import { RevealText } from "./RevealText";
import { EASE_OUT } from "../lib/motion";
import { usePageTitle } from "../hooks/usePageTitle";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface PageShellProps {
    /** Browser-tab title for this page. */
    title: string;
    children: React.ReactNode;
}

/** Paper background, shared header, and footer around an inner page. */
export function PageShell({ title, children }: PageShellProps) {
    usePageTitle(title);

    return (
        <div className="min-h-[100svh] overflow-x-clip bg-paper text-gray-900">
            <div className="px-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-5 md:pt-4">
                <SiteHeader mobileNav />
            </div>
            <main>{children}</main>
            <ContactSection />
        </div>
    );
}

interface PageIntroProps {
    title: string;
    description?: React.ReactNode;
    stats?: Array<{ value: React.ReactNode; label: string }>;
    children?: React.ReactNode;
}

/** Page title, short description, and an optional row of figures. The title
 *  rises word by word; the rest follows. */
export function PageIntro({ title, description, stats, children }: PageIntroProps) {
    const prefersReducedMotion = usePrefersReducedMotion();
    const rise = (delay: number) => ({
        initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, delay, ease: EASE_OUT },
    });

    return (
        <div className="px-4 pt-14 md:px-8 md:pt-24">
            <div className="mx-auto max-w-6xl">
                <h1 className="t-display max-w-4xl font-bold text-gray-900">
                    <RevealText text={title} delay={0.05} />
                </h1>
                {description && (
                    <motion.p
                        {...rise(0.25)}
                        className="mt-6 max-w-[62ch] text-lg leading-relaxed text-gray-700"
                    >
                        {description}
                    </motion.p>
                )}
                {stats && stats.length > 0 && (
                    <motion.dl {...rise(0.32)} className="mt-8 flex flex-wrap gap-x-10 gap-y-3">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-row-reverse items-baseline justify-end gap-2">
                                <dt className="text-base text-gray-600">{stat.label}</dt>
                                <dd className="text-xl font-bold text-gray-900">{stat.value}</dd>
                            </div>
                        ))}
                    </motion.dl>
                )}
                {children && <motion.div {...rise(0.38)}>{children}</motion.div>}
            </div>
        </div>
    );
}
