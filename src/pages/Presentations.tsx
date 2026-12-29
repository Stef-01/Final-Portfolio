import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PageIntro, PageShell } from "../components/PageShell";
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
    <section className="w-full px-4 pt-10 pb-8 md:px-8 md:pt-16 md:pb-12">
        <div className="mx-auto max-w-6xl">
            <h2 className="mb-10 t-h2 font-bold tracking-[-0.03em] text-gray-900">
                {title}
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
                {talks.map((talk, index) => {
                    const url = fileUrl(talk);

                    return (
                        <motion.div
                            key={`${talk.title}-${talk.date}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-60px" }}
                            transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.25) }}
                            className="flex flex-col rounded-[28px] bg-white p-6 md:p-8 md:last:odd:col-span-2"
                        >
                            <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900 md:text-2xl">
                                {talk.title}
                            </h3>
                            <p className="mt-2 text-sm text-gray-600">
                                {[talk.role, talk.venue, talk.location, talk.date].filter(Boolean).join(" · ")}
                            </p>

                            <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-gray-700">{talk.topic}</p>

                            {talk.collaborators && (
                                <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-gray-600">{talk.collaborators}</p>
                            )}

                            {url && (
                                <div className="mt-auto pt-6">
                                    <a
                                        href={url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition-[color,background-color,transform] active:scale-[0.97] hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/40 focus-visible:ring-offset-2"
                                    >
                                        {url.endsWith(".mp4") ? "Watch the video" : "See the slides"}
                                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                    </a>
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    </section>
);

export function Presentations() {
    return (
        <PageShell>
            <PageIntro
                title="Talks, posters, and grand rounds"
                description="These are conference and invited talks on precision medicine, pharmacogenomics, oculomics, Indigenous health, and biosecurity."
                stats={[
                    { value: String(conferenceTalks.length), label: "conference presentations" },
                    { value: String(invitedTalks.length), label: "invited talks and grand rounds" },
                ]}
            />

            <TalkSection title="Conference presentations" talks={conferenceTalks} />
            <TalkSection title="Invited talks and grand rounds" talks={invitedTalks} />
        </PageShell>
    );
}
