import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { chapters } from "../types/timeline";
import { Spine, SpineDot } from "./Spine";

export const TimelineSection = () => (
    <section className="px-4 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <div className="self-start lg:sticky lg:top-20">
                <h2 className="t-h1 font-bold text-gray-900">How I got here</h2>
                <Link
                    to="/bio"
                    className="text-link mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold text-gray-900"
                >
                    Bio and awards
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
            </div>

            <Spine>
                <ol className="space-y-12 md:space-y-16">
                    {chapters.map((chapter) => (
                        <li key={chapter.school} className="relative flex items-start gap-4 pl-9 md:gap-6 md:pl-14">
                            <SpineDot className="top-3" />
                            <div className="min-w-0 flex-1">
                                <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-gray-900">
                                    {chapter.school}
                                </h3>
                                <p className="mt-2 text-base font-medium leading-snug text-gray-700">
                                    {[chapter.degree, chapter.period].filter(Boolean).join(", ")}
                                </p>
                                {chapter.text && (
                                    <p className="mt-3 max-w-[56ch] text-lg leading-snug text-gray-700">{chapter.text}</p>
                                )}
                            </div>
                            <span className="flex h-20 w-20 shrink-0 overflow-hidden rounded-[20px] bg-white p-2.5 md:h-24 md:w-24">
                                <img
                                    src={chapter.logo}
                                    alt=""
                                    className="h-full w-full object-contain"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </span>
                        </li>
                    ))}
                </ol>
            </Spine>
        </div>
    </section>
);
