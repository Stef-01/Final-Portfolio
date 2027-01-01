import type { Share } from "../types/publications";

const COLUMNS = 10;
const GAP = 10;

/** A hundred people as dots, with the share the paper found filled in. */
export const PeopleDots = ({
    share: { value, label },
    quiet = false,
    alone = false,
}: {
    share: Share;
    /** The comparison, in gray. */
    quiet?: boolean;
    /** No second grid beside it, so the words go there. */
    alone?: boolean;
}) => (
    <figure className={alone ? "flex items-start gap-8 md:gap-10" : "w-[7.5rem] md:w-[8.5rem]"}>
        <svg viewBox="0 0 100 100" className={alone ? "block w-[7.5rem] shrink-0 self-start md:w-[8.5rem]" : "block w-full"} role="img" aria-label={`${value} in 100 ${label}`}>
            {Array.from({ length: 100 }, (_, i) => (
                <circle
                    key={i}
                    cx={(i % COLUMNS) * GAP + GAP / 2}
                    cy={Math.floor(i / COLUMNS) * GAP + GAP / 2}
                    r={3.6}
                    className={i < value ? (quiet ? "fill-gray-600" : "fill-oxblood") : "fill-gray-300"}
                />
            ))}
        </svg>
        <figcaption aria-hidden="true" className={`text-[15px] leading-snug text-gray-600 ${alone ? "max-w-[9rem]" : "mt-3"}`}>
            <span className="block text-2xl font-bold leading-none tracking-[-0.03em] text-gray-900">
                {value} <span className="text-base font-medium tracking-normal text-gray-600">in 100</span>
            </span>
            <span className="mt-1.5 block">{label}</span>
        </figcaption>
    </figure>
);
