import React from "react";
import { ContactSection } from "./ContactSection";
import { SiteHeader } from "./SiteHeader";
import { RevealText } from "./RevealText";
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
    return (
        <div className="px-4 pt-14 md:px-8 md:pt-24">
            <div className="mx-auto max-w-6xl">
                <h1 className="t-display max-w-4xl font-bold text-gray-900">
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
                                <dt className="text-base text-gray-600">{stat.label}</dt>
                                <dd className="whitespace-nowrap text-xl font-bold text-gray-900">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>
                )}
                {children && <div className="enter" style={enterAfter(0.38)}>{children}</div>}
            </div>
        </div>
    );
}
