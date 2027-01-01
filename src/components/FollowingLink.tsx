import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface FollowingLinkProps {
    label: string;
    url: string;
}

/**
 * A small button for something live, so the reader can try it from anywhere on
 * the page. It waits until the header's own link has scrolled away, and it
 * steps aside once the footer arrives.
 */
export const FollowingLink = ({ label, url }: FollowingLinkProps): JSX.Element | null => {
    const [between, setBetween] = useState(false);

    useEffect(() => {
        const ends = document.querySelectorAll("main header, footer");
        const inView = new Set<Element>(ends);
        const observer = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (entry.isIntersecting) inView.add(entry.target);
                else inView.delete(entry.target);
            }
            setBetween(inView.size === 0);
        });
        ends.forEach((end) => observer.observe(end));
        return () => observer.disconnect();
    }, []);

    if (!between) return null;

    return (
        <div
            data-testid="following-link"
            className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 xl:bottom-6 xl:justify-end xl:px-6"
        >
            <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="enter btn btn-ink pointer-events-auto shadow-[0_12px_32px_-12px_rgb(29_25_23/0.6)]"
            >
                {label}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
        </div>
    );
};
