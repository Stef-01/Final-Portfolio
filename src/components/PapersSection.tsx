import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { googleScholarUrl, publications, researchPipeline, scholarMetrics } from "../types/publications";
import type { Publication } from "../types/publications";
import { conferenceTalks, invitedTalks } from "../types/talks";
import { Authors } from "./Authors";
import { PaperFigure } from "./PaperFigure";

const citations = (count?: number) => count !== undefined && `${count} ${count === 1 ? "citation" : "citations"}`;

const Paper = ({ paper }: { paper: Publication }) => (
    <li className="grid gap-x-8 gap-y-1 border-t border-gray-200 py-7 first:border-t-0 md:grid-cols-[4.5rem_1fr] md:py-9 lg:grid-cols-[4.5rem_1fr_20rem]">
        <p className="tabular-nums text-gray-600 md:pt-0.5">{paper.year}</p>
        <div>
            <h3 className="max-w-[60ch] text-pretty text-lg font-bold leading-snug tracking-[-0.01em] text-gray-900 md:text-xl">
                <a href={paper.paperUrl} target="_blank" rel="noreferrer" className="group transition-colors hover:text-oxblood">
                    {paper.title}
                    <ArrowUpRight
                        className="mb-0.5 ml-1.5 inline h-4 w-4 text-gray-500 transition-colors group-hover:text-oxblood"
                        aria-hidden="true"
                    />
                </a>
            </h3>
            <p className="mt-3 max-w-[62ch] text-lg leading-snug text-gray-800">{paper.summary}</p>
            <p className="mt-3 max-w-[70ch] leading-relaxed text-gray-600">
                <Authors names={paper.authors} /> <span className="italic">{paper.journal}</span>.
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-5 text-gray-600">
                <span>
                    {[paper.authorRole, paper.kind, citations(paper.citations)].filter(Boolean).join(", ")}
                </span>
                {paper.documentUrl && paper.documentUrl !== paper.paperUrl && (
                    <a
                        href={paper.documentUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link inline-flex min-h-11 items-center font-medium text-gray-900 md:min-h-8"
                    >
                        {paper.documentLabel ?? "Read full text"}
                        <span className="sr-only">: {paper.title}</span>
                    </a>
                )}
            </p>
        </div>
        {paper.headline && (
            <div className="hidden items-start gap-8 self-center pl-4 lg:flex">
                <PaperFigure paper={paper} narrow />
            </div>
        )}
    </li>
);

/** Every paper, with what it found, who wrote it, and where to read it. */
export const PapersSection = () => (
    <section id="papers" className="scroll-mt-6 px-3 pt-16 md:px-8 md:pt-24">
        <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2 px-1 md:px-0">
                <h2 className="t-h1 font-bold text-gray-900">Papers</h2>
                <a
                    href={googleScholarUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-link inline-flex min-h-11 items-center gap-1.5 font-semibold text-gray-900"
                >
                    Google Scholar
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
            </div>

            <ul className="mt-6 rounded-[28px] bg-white px-5 md:mt-8 md:px-10">
                {publications.map((paper) => (
                    <Paper key={paper.id} paper={paper} />
                ))}
            </ul>
            <p className="mt-4 px-1 text-[15px] text-gray-600 md:px-0">
                Citation counts are from Google Scholar, {scholarMetrics.verified}.
            </p>

            <div className="mt-14 grid gap-5 px-1 md:mt-20 md:px-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
                <h2 className="t-h2 font-bold text-gray-900">Still in progress</h2>
                <div>
                    <ul className="divide-y divide-gray-300 border-y border-gray-300">
                        {researchPipeline.map((item) => (
                            <li key={item.title} className="py-5">
                                <h3 className="max-w-[56ch] text-lg font-semibold leading-snug text-gray-900">{item.title}</h3>
                                <p className="mt-1.5 text-gray-600">
                                    {item.status}, {item.venue}
                                    {item.url && (
                                        <>
                                            .{" "}
                                            <a
                                                href={item.url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-link py-3 font-medium text-gray-900"
                                            >
                                                Read the conference version
                                            </a>
                                        </>
                                    )}
                                </p>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-5 text-gray-700">
                        I've also given{" "}
                        <Link to="/presentations" className="text-link py-3 font-semibold text-gray-900">
                            {conferenceTalks.length + invitedTalks.length} talks and posters
                        </Link>{" "}
                        on this work.
                    </p>
                </div>
            </div>
        </div>
    </section>
);
