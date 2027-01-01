import type { Publication } from "../types/publications";
import { PeopleDots } from "./PeopleDots";

/** A long gene report with the few lines that matter picked out. */
const LongReport = ({ className }: { className: string }) => (
    <svg viewBox="0 0 250 100" className={className} aria-hidden="true">
        {[0, 1, 2].map((page) => (
            <g key={page} transform={`translate(${page * 86} 0)`}>
                <rect x="1" y="1" width="74" height="98" rx="5" className="fill-white stroke-gray-300" strokeWidth="1.5" />
                {Array.from({ length: 10 }, (_, line) => {
                    const matters = (page === 0 && line === 6) || (page === 2 && line === 2);
                    return (
                        <rect
                            key={line}
                            x="11"
                            y={12 + line * 8}
                            width={[52, 46, 54, 38, 50, 44, 54, 48, 40, 30][(line + page * 3) % 10]}
                            height="3.6"
                            rx="1.8"
                            className={matters ? "fill-oxblood" : "fill-gray-300"}
                        />
                    );
                })}
            </g>
        ))}
    </svg>
);

/** The picture of what a paper found, for the papers that have one. */
export const PaperFigure = ({ paper, narrow = false }: { paper: Publication; narrow?: boolean }) => {
    if (!paper.headline) return null;
    const { shares } = paper.headline;
    if (!shares) return <LongReport className={narrow ? "h-auto w-full" : "h-[7.5rem] w-auto md:h-[8.5rem]"} />;
    return shares.map((share, index) => (
        <PeopleDots key={share.label} share={share} quiet={index > 0} alone={shares.length === 1} />
    ));
};
