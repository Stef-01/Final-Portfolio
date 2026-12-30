import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface MoreProps {
    label: string;
    /** What this panel is about, read out after the label. Several panels on a
     *  page share the same label. */
    about?: string;
    children: ReactNode;
    className?: string;
}

/**
 * The full account behind a short summary. It is a plain <details>, so the text
 * is in the page from the start: people open it if they want it, and search
 * engines, AI assistants, and find-in-page can always read it.
 */
export const More = ({ label, about, children, className = "" }: MoreProps) => (
    <details className={`group/more ${className}`}>
        <summary className="text-link inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
            {label}
            {about && <span className="sr-only">: {about}</span>}
            <ChevronDown
                className="h-4 w-4 transition-transform duration-300 group-open/more:rotate-180"
                aria-hidden="true"
            />
        </summary>
        <div className="pb-1 pt-2">{children}</div>
    </details>
);
