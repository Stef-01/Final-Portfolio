import React, { useState } from "react";
import { ContactModal } from "./ContactModal";
import { ContactSection } from "./ContactSection";
import { ReturningHeader } from "./ReturningHeader";
import { SiteHeader } from "./SiteHeader";
import { RevealText } from "./RevealText";
import { fitLongestWord } from "../lib/fitLongestWord";
import { enterAfter } from "../lib/motion";
import { usePageMeta } from "../hooks/usePageMeta";
import type { PageMeta } from "../lib/pageMeta";

interface PageShellProps {
    /** Title and description, for pages that aren't listed in lib/pageMeta. */
    meta?: PageMeta;
    children: React.ReactNode;
}

/** Paper background, shared header, and footer around an inner page. */
export function PageShell({ meta, children }: PageShellProps) {
    usePageMeta(meta);
    const [isContactOpen, setIsContactOpen] = useState(false);
    const openContact = () => setIsContactOpen(true);

    return (
        <div className="min-h-[100svh] overflow-x-clip bg-paper text-gray-900">
            <div className="px-3 pt-[max(0.75rem,env(safe-area-inset-top))] md:px-5 md:pt-4">
                <SiteHeader mobileNav onContact={openContact} />
            </div>
            <ReturningHeader onContact={openContact} />
            <main>{children}</main>
            <ContactSection />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        </div>
    );
}

/** A page's drawing, from scripts/covers.mjs. */
export const PageDrawing = ({ src }: { src: string }) => (
    <img src={src} alt="" width={1280} height={720} decoding="async" className="h-auto w-full rounded-[28px]" />
);

interface PageIntroProps {
    title: string;
    description?: React.ReactNode;
    stats?: Array<{ value: React.ReactNode; label: string }>;
    /** A drawing or photo: beside the title on wide screens, under it on phones. */
    picture?: React.ReactNode;
    children?: React.ReactNode;
}

/** Page title, short description, and an optional row of figures. The title
 *  rises word by word; the rest follows. */
export function PageIntro({ title, description, stats, picture, children }: PageIntroProps) {
    return (
        <div className="px-4 pt-14 md:px-8 md:pt-24">
            <div className={`mx-auto max-w-6xl ${picture ? "grid items-center gap-x-14 gap-y-10 lg:grid-cols-2" : ""}`}>
            <div className="@container">
                <h1
                    className="t-display max-w-4xl font-bold text-gray-900"
                    style={fitLongestWord(title, "0rem", "100cqw")}
                >
                    <RevealText text={title} delay={0.05} />
                </h1>
                {description && (
                    <p
                        className="enter mt-6 max-w-[62ch] text-lg leading-relaxed text-gray-700"
                        style={enterAfter(0.25)}
                    >
                        {description}
                    </p>
                )}
                {stats && stats.length > 0 && (
                    <dl style={enterAfter(0.32)} className="enter mt-8 flex flex-wrap gap-x-10 gap-y-3">
                        {stats.map((stat) => (
                            <div key={stat.label} className="flex flex-row-reverse items-baseline justify-end gap-2">
                                <dt className="text-pretty text-base text-gray-600">{stat.label}</dt>
                                <dd className="whitespace-nowrap text-xl font-bold text-gray-900">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {children && <div className="enter" style={enterAfter(0.38)}>{children}</div>}
            </div>
            {picture && (
                <div className="enter" style={enterAfter(0.15)}>
                    {picture}
                </div>
            )}
            </div>
        </div>
    );
}
