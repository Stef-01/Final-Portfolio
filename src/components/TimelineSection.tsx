import { chapters } from "../types/timeline";
import { Spine, SpineDot } from "./Spine";

const Logo = ({ src, small = false }: { src: string; small?: boolean }) => (
    <span
        className={`flex shrink-0 overflow-hidden bg-white ${
            small ? "h-14 w-20 rounded-2xl p-2" : "h-20 w-20 rounded-[20px] p-2.5 md:h-24 md:w-24"
        }`}
    >
        <img src={src} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
    </span>
);

export const TimelineSection = () => (
    <section className="px-4 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="t-display self-start font-bold text-gray-900 lg:sticky lg:top-10">How I got here</h2>

            <Spine>
                <ol className="space-y-14 md:space-y-20">
                    {chapters.map((chapter) => {
                        const along = chapter.along?.filter((entry) => entry.text) ?? [];
                        return (
                        <li key={chapter.school} className="relative pl-9 md:pl-14">
                            <SpineDot className="top-3" />
                            <div className="flex items-start gap-4 md:gap-6">
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-gray-900">
                                        {chapter.school}
                                    </h3>
                                    <p className="mt-2 text-base font-medium leading-snug text-gray-700">
                                        {[chapter.degree, chapter.period].filter(Boolean).join(", ")}
                                    </p>
                                    {chapter.text && (
                                        <p className="mt-3 max-w-[56ch] text-lg leading-snug text-gray-700">
                                            {chapter.text}
                                        </p>
                                    )}
                                </div>
                                <Logo src={chapter.logo} />
                            </div>

                            {along.length > 0 && (
                                <ul className="mt-7 space-y-6">
                                    {along.map((entry) => (
                                        <li key={entry.title} className="flex items-start gap-4 md:gap-5">
                                            <Logo src={entry.logo} small />
                                            <div className="min-w-0">
                                                <h4 className="text-lg font-semibold leading-snug text-gray-900">
                                                    {entry.title}{" "}
                                                    <span className="whitespace-nowrap font-normal text-gray-600">
                                                        {entry.period}
                                                    </span>
                                                </h4>
                                                <p className="mt-1 max-w-[56ch] leading-relaxed text-gray-600">
                                                    {entry.text}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                        );
                    })}
                </ol>
            </Spine>
        </div>
    </section>
);
