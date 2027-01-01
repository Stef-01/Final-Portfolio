import { ArrowUpRight } from "lucide-react";
import { Authors } from "../components/Authors";
import { PageDrawing, PageIntro, PageShell } from "../components/PageShell";
import talksCover from "../assets/covers/talks.svg";
import { conferenceTalks, invitedTalks } from "../types/talks";
import type { Talk } from "../types/talks";

// Slides, posters, and recordings live in src/assets/talks/. Vite only bundles
// what is there, so a talk gets its button when its file is added and never
// links to a missing one.
const talkFiles = import.meta.glob<string>("../assets/talks/*.{pdf,mp4}", {
    eager: true,
    query: "?url",
    import: "default",
});

const fileUrl = (talk: Talk) => (talk.file ? talkFiles[`../assets/talks/${talk.file}`] : undefined);

const TalkSection = ({ title, talks }: { title: string; talks: Talk[] }) => (
    <section className="px-4 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <h2 className="t-h2 self-start font-bold text-gray-900 lg:sticky lg:top-10">{title}</h2>

            <ul className="divide-y divide-gray-300 border-y border-gray-300">
                {talks.map((talk) => {
                    const url = fileUrl(talk);

                    return (
                        <li key={`${talk.title}-${talk.date}`} className="py-7">
                            <h3 className="max-w-[46ch] text-xl font-bold leading-snug tracking-[-0.015em] text-gray-900 md:text-2xl">
                                {talk.topic}
                            </h3>
                            <p className="mt-3 max-w-[62ch] leading-relaxed text-gray-700">
                                <span className="font-medium text-gray-900">{talk.title}</span>
                                {talk.venue ? `, ${talk.venue}` : ""}
                                {talk.location ? `, ${talk.location}` : ""}, {talk.date}
                            </p>
                            {(talk.role || talk.collaborators) && (
                                <p className="mt-1 max-w-[62ch] leading-relaxed text-gray-600">
                                    {talk.role && `${talk.role}. `}
                                    {talk.collaborators && (
                                        <>
                                            Authors: <Authors names={talk.collaborators} />
                                        </>
                                    )}
                                </p>
                            )}
                            {url && (
                                <a href={url} target="_blank" rel="noreferrer" className="btn btn-ink mt-5">
                                    {url.includes(".mp4") ? "Watch the video" : "See the slides"}
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </a>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    </section>
);

export function Presentations() {
    return (
        <PageShell>
            <PageIntro
                title="Talks, posters, and grand rounds"
                picture={<PageDrawing src={talksCover} />}
                description="On gene-guided prescribing, oculomics, Indigenous health, and biosecurity."
            />

            <TalkSection title="Conference presentations" talks={conferenceTalks} />
            <TalkSection title="Invited talks and grand rounds" talks={invitedTalks} />
        </PageShell>
    );
}
