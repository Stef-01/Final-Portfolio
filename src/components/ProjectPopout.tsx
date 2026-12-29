import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ImageWithFallback } from "./ImageWithFallback";

interface ProjectPopoutProps {
    heading: string;
    description: string;
    ctaLabel: string;
    collapsedLabel: string;
    accessibleLabel: string;
    url: string;
    image: string;
}

/**
 * Link to the project's live version. Wide screens get a small card in the
 * corner that can be closed. Everywhere else it is one button at the bottom, so
 * it never covers the reading, and it steps aside once the footer arrives.
 */
export const ProjectPopout = ({
    heading,
    description,
    ctaLabel,
    collapsedLabel,
    accessibleLabel,
    url,
    image,
}: ProjectPopoutProps): JSX.Element | null => {
    const [isCardOpen, setIsCardOpen] = useState(true);
    const [footerInView, setFooterInView] = useState(false);

    useEffect(() => {
        const footer = document.querySelector("footer");
        if (!footer) return;
        const observer = new IntersectionObserver(([entry]) => setFooterInView(entry.isIntersecting));
        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    if (footerInView) return null;

    return (
        <aside
            aria-label={accessibleLabel}
            data-testid="project-popout"
            className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 xl:bottom-6 xl:justify-end xl:px-6"
        >
            <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className={`btn btn-ink pointer-events-auto shadow-[0_12px_32px_-12px_rgb(29_25_23/0.6)] ${isCardOpen ? "xl:hidden" : ""}`}
            >
                {collapsedLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {isCardOpen && (
                <div className="pointer-events-auto relative hidden w-[22rem] rounded-[28px] bg-white p-3 shadow-[0_24px_60px_-24px_rgb(29_25_23/0.45)] xl:block">
                    <div className="aspect-[2/1] overflow-hidden rounded-[20px] bg-paper">
                        <ImageWithFallback
                            src={image}
                            alt=""
                            wrapperClassName="h-full w-full"
                            className="h-full w-full object-cover object-top"
                            decoding="async"
                            sizes="330px"
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsCardOpen(false)}
                        aria-label="Make this smaller"
                        className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white text-gray-900 transition-colors hover:bg-sand"
                    >
                        <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="px-3 pb-3 pt-4">
                        <h2 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900">{heading}</h2>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-gray-600">{description}</p>
                        <a href={url} target="_blank" rel="noreferrer" className="btn btn-ink mt-4">
                            {ctaLabel}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                    </div>
                </div>
            )}
        </aside>
    );
};
