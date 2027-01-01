import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { press } from "../types/bio";
import { headlinePapers, publications } from "../types/publications";
import { PeopleDots } from "./PeopleDots";

/** A long gene report with the few lines that matter picked out. */
const LongReport = () => (
    <svg viewBox="0 0 250 100" className="h-[7.5rem] w-auto md:h-[8.5rem]" aria-hidden="true">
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

/** What the papers found, each with its picture and a link to the paper. */
export const FindingsSection = () => {
    const [news] = press;

    return (
        <section className="px-4 md:px-8" aria-labelledby="findings-title">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
                    <h2 id="findings-title" className="t-h1 font-bold text-gray-900">
                        What our papers found
                    </h2>
                    <Link
                        to="/research#papers"
                        className="text-link inline-flex min-h-11 items-center gap-1.5 font-semibold text-gray-900"
                    >
                        All {publications.length} papers
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                </div>

                <ul className="mt-6 grid border-b border-gray-300 md:mt-10 md:grid-cols-2 md:gap-x-14">
                    {headlinePapers.map((paper) => (
                        <li key={paper.id} className="flex flex-col border-t border-gray-300 py-8 md:py-10">
                            <div className="flex gap-8 md:min-h-[13.5rem] md:gap-10">
                                {paper.headline?.shares ? (
                                    paper.headline.shares.map((share, index) => (
                                        <PeopleDots
                                            key={share.label}
                                            share={share}
                                            quiet={index > 0}
                                            alone={paper.headline?.shares?.length === 1}
                                        />
                                    ))
                                ) : (
                                    <LongReport />
                                )}
                            </div>
                            <h3 className="t-card mt-6 max-w-[30ch] text-balance font-bold text-gray-900 md:mt-7">
                                {paper.headline?.finding}
                            </h3>
                            <p className="mt-3 text-gray-600">
                                <a
                                    href={paper.paperUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-link py-3 font-medium text-gray-900"
                                >
                                    {paper.journal.split(",")[0]}
                                    <ArrowUpRight className="mb-0.5 ml-1 inline h-4 w-4" aria-hidden="true" />
                                    <span className="sr-only">: {paper.title}</span>
                                </a>
                                , {paper.year}. {paper.authorRole}.
                            </p>
                        </li>
                    ))}
                </ul>

                <p className="mt-6 max-w-[62ch] leading-relaxed text-gray-600">
                    In the news:{" "}
                    <a href={news.url} target="_blank" rel="noreferrer" className="text-link py-3 font-medium text-gray-900">
                        {news.title}
                        <ArrowUpRight className="mb-0.5 ml-1 inline h-4 w-4" aria-hidden="true" />
                    </a>
                    , {news.outlet}, <span className="whitespace-nowrap">{news.date}</span>.
                </p>
            </div>
        </section>
    );
};
