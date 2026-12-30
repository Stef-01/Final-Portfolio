import React, { useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { projects } from "../types/project";
import type { Project, ProjectMedia, ProjectSection } from "../types/project";
import { PageShell } from "../components/PageShell";
import { NotFound } from "../components/NotFound";
import { ImageWithFallback } from "../components/ImageWithFallback";
import { ProjectPopout } from "../components/ProjectPopout";
import { RevealText } from "../components/RevealText";
import { Tags } from "../components/Tags";
import { fitLongestWord } from "../lib/fitLongestWord";
import { projectMeta } from "../lib/pageMeta";

const aspectClass: Record<NonNullable<ProjectMedia["aspect"]>, string> = {
    "16/9": "aspect-video",
    "8/5": "aspect-[8/5]",
    "9/16": "aspect-[9/16]",
    "4/3": "aspect-[4/3]",
};

const Figure = ({ media, sizes, brief = false }: { media: ProjectMedia; sizes: string; brief?: boolean }) => (
    <figure>
        <div className={`picture-edge ${aspectClass[media.aspect ?? "4/3"]} overflow-hidden rounded-[20px] bg-white`}>
            <ImageWithFallback
                src={media.src}
                alt={media.alt}
                wrapperClassName="h-full w-full"
                className={`h-full w-full ${media.fit === "contain" ? "object-contain" : "object-cover"}`}
                loading="lazy"
                decoding="async"
                sizes={sizes}
            />
        </div>
        <figcaption className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-gray-600">
            {brief ? media.short : media.caption}
        </figcaption>
    </figure>
);

/** Text beside its picture. Sections without one put the heading in that column. */
const StorySection = ({ section }: { section: ProjectSection }) => {
    const heading = <h2 className="t-h2 font-bold text-gray-900">{section.title}</h2>;
    const body = section.body.map((paragraph) => (
        <p key={paragraph} className="max-w-[62ch] text-lg leading-relaxed text-gray-700">
            {paragraph}
        </p>
    ));

    return (
        <section className="grid gap-6 lg:grid-cols-2 lg:gap-14">
            {section.media ? (
                <>
                    <div className="space-y-4">
                        {heading}
                        {body}
                    </div>
                    <Figure media={section.media} sizes="(max-width: 1024px) 92vw, 560px" />
                </>
            ) : (
                <>
                    {heading}
                    <div className="space-y-4">{body}</div>
                </>
            )}
        </section>
    );
};

const Fact = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="border-t border-gray-300 py-4">
        <dt className="text-[15px] text-gray-600">{label}</dt>
        <dd className="mt-1 max-w-[48ch] font-medium leading-snug text-gray-900">{children}</dd>
    </div>
);

/** Reading time of the full case study at 220 words a minute. */
const readingMinutes = ({ description, outcome, highlights, sections, caseStudy }: Project) => {
    const text = [
        description,
        outcome,
        ...highlights.flatMap((item) => [item.title, item.text]),
        ...sections.flatMap((section) => [section.title, ...section.body]),
        ...(caseStudy
            ? [
                  caseStudy.question,
                  caseStudy.framing,
                  caseStudy.processSummary,
                  ...caseStudy.steps.flatMap((step) => [step.title, step.rationale, step.execution]),
              ]
            : []),
    ].join(" ");
    return Math.max(1, Math.round(text.split(/\s+/).length / 220));
};

const ProjectPage = ({ project }: { project: Project }): JSX.Element => {
    const next = projects[(projects.indexOf(project) + 1) % projects.length];
    const { brief } = project;
    const upFront = project.media.filter((item) => item.short);
    const behind = project.media.filter((item) => !item.short);
    const fullRef = useRef<HTMLDetailsElement>(null);

    // Closing from the bottom removes everything above the button, so the reader
    // goes back to where they opened it.
    const closeFull = () => {
        const full = fullRef.current;
        if (!full) return;
        full.open = false;
        full.querySelector("summary")?.focus({ preventScroll: true });
        full.scrollIntoView({ behavior: "instant", block: "start" });
    };

    const heroShape = project.heroAspect ? aspectClass[project.heroAspect] : "aspect-[4/3] md:aspect-[2/1]";

    return (
        <PageShell meta={projectMeta(project)}>
            <header className="px-4 pt-14 md:px-8 md:pt-24">
                <div className="mx-auto max-w-6xl">
                    <h1
                        className="t-display max-w-4xl font-bold text-gray-900"
                        style={fitLongestWord(project.title, "2rem")}
                    >
                        <RevealText text={project.title} delay={0.05} />
                    </h1>
                    <p className="mt-6 max-w-[44ch] text-xl leading-snug text-gray-700 md:text-2xl">
                        {project.subtitle}
                    </p>
                    {project.links && project.links.length > 0 && (
                        <div className="mt-7 flex flex-wrap gap-2.5">
                            {project.links.map((link) => (
                                <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="btn btn-ink">
                                    {link.label}
                                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                                </a>
                            ))}
                        </div>
                    )}
                </div>
            </header>

            <div className="mt-10 px-3 md:mt-14 md:px-5">
                <div className="picture-edge mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-white">
                    <ImageWithFallback
                        src={project.image}
                        alt={`${project.title}, main image`}
                        wrapperClassName={`w-full ${heroShape}`}
                        className={`w-full ${heroShape} ${project.heroFit === "contain" ? "object-contain" : "object-cover"}`}
                        loading="eager"
                        decoding="async"
                        sizes="(max-width: 1280px) 96vw, 1280px"
                    />
                </div>
            </div>

            <div className="px-4 md:px-8">
                <div className="mx-auto max-w-6xl">
                    <dl className="grid gap-x-10 pt-10 sm:grid-cols-2 md:pt-16 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
                        <Fact label="My role">{brief.role}</Fact>
                        <Fact label="When">{brief.when}</Fact>
                        <Fact label="With">{brief.with}</Fact>
                        <Fact label="Result">
                            {brief.result}
                            {brief.status && (
                                <span className="mt-1.5 block font-normal text-gray-600">{brief.status}</span>
                            )}
                        </Fact>
                    </dl>

                    <ul className="grid gap-x-10 gap-y-8 pt-12 md:grid-cols-3 md:pt-20" aria-label="Main points">
                        {brief.points.map((point) => (
                            <li key={point.title}>
                                <h2 className="text-2xl font-bold leading-[1.1] tracking-[-0.03em] text-gray-900 md:text-[1.75rem]">
                                    {point.title}
                                </h2>
                                <p className="mt-3 max-w-[40ch] text-lg leading-snug text-gray-700">{point.text}</p>
                            </li>
                        ))}
                    </ul>

                    {upFront.length > 0 && (
                        <div className="grid items-start gap-x-6 gap-y-8 pt-14 md:grid-cols-2 md:gap-x-8 md:pt-20">
                            {upFront.map((item) => (
                                <Figure key={item.src} media={item} brief sizes="(max-width: 768px) 92vw, 560px" />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {project.video && (
                <section className="mt-14 px-3 md:mt-20 md:px-5">
                    <div className="on-ink mx-auto grid max-w-7xl overflow-hidden rounded-[28px] bg-gray-900 xl:grid-cols-[0.3fr_0.7fr]">
                        <div className="flex flex-col items-start justify-between gap-8 p-6 text-white md:p-10">
                            <div>
                                <h2 className="t-h2 font-bold">{project.video.title}</h2>
                                <p className="mt-4 max-w-[56ch] leading-relaxed text-white/80">{project.video.caption}</p>
                            </div>
                            <a href={project.video.src} target="_blank" rel="noreferrer" className="btn btn-sand">
                                Open the video file
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                        </div>
                        <video
                            className="aspect-video h-full w-full bg-black object-contain"
                            controls
                            playsInline
                            preload="none"
                            poster={project.video.poster}
                            aria-label={project.video.title}
                        >
                            <source src={project.video.src} type="video/mp4" />
                            Your browser can't play this video here. Use the link to open the file.
                        </video>
                    </div>
                </section>
            )}

            <details ref={fullRef} className="group/full scroll-mt-4 pt-14 md:pt-20">
                <summary className="block cursor-pointer list-none px-3 md:px-5 [&::-webkit-details-marker]:hidden">
                    <span className="mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-[28px] bg-sand px-5 py-6 transition-colors duration-300 hover:bg-tan md:px-14 md:py-9">
                        <span className="t-h2 font-bold text-gray-900">
                            Full case study{" "}
                            <span className="whitespace-nowrap font-medium text-gray-700">
                                {readingMinutes(project)} min read
                            </span>
                        </span>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gray-900 text-white">
                            <ChevronDown
                                className="h-5 w-5 transition-transform duration-300 group-open/full:rotate-180"
                                aria-hidden="true"
                            />
                        </span>
                    </span>
                </summary>

                <div className="px-4 md:px-8">
                    <div className="mx-auto max-w-6xl">
                        <section className="grid gap-10 pt-10 md:pt-14 lg:grid-cols-2 lg:gap-14" aria-label="Overview">
                            <div className="space-y-4">
                                <p className="max-w-[60ch] text-lg leading-relaxed text-gray-700">{project.description}</p>
                                <p className="max-w-[60ch] text-lg leading-relaxed text-gray-700">{project.outcome}</p>
                                <Tags tags={project.tools} className="pt-3" />
                            </div>
                            <dl>
                                <Fact label="My role in full">{project.role}</Fact>
                                <Fact label="Partners">{project.client}</Fact>
                                <Fact label="Timing">{project.duration}</Fact>
                                {project.stats.map((stat) => (
                                    <Fact key={stat.label} label={stat.label}>
                                        {stat.value}
                                    </Fact>
                                ))}
                            </dl>
                        </section>

                        <section className="pt-16 md:pt-24">
                            <h2 className="t-h1 font-bold text-gray-900">What mattered most</h2>
                            <ul className="mt-8 grid gap-x-10 gap-y-8 md:mt-10 md:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
                                {project.highlights.map((highlight) => (
                                    <li key={highlight.title} className="border-t-2 border-gray-900 pt-4">
                                        <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900">
                                            {highlight.title}
                                        </h3>
                                        <p className="mt-2.5 max-w-[56ch] leading-relaxed text-gray-700">{highlight.text}</p>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <div className="space-y-16 pt-20 md:space-y-24 md:pt-32">
                            {project.sections.map((section) => (
                                <StorySection key={section.title} section={section} />
                            ))}
                        </div>
                    </div>
                </div>

                {project.caseStudy && (
                    <section className="mt-16 px-3 md:mt-24 md:px-5">
                        <div className="mx-auto max-w-7xl rounded-[28px] bg-sand px-5 py-10 md:px-14 md:py-16">
                            <h2 className="t-h1 max-w-[24ch] font-bold text-gray-900">
                                {project.caseStudy.question}
                            </h2>
                            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-gray-800">
                                {project.caseStudy.framing}
                            </p>
                        </div>
                    </section>
                )}

                {project.caseStudy && (
                    <section className="mt-20 px-3 md:mt-32 md:px-5">
                        <div className="mx-auto grid max-w-7xl gap-12 rounded-[28px] bg-white px-5 py-10 md:px-14 md:py-16 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
                            <div className="self-start lg:sticky lg:top-10">
                                <h2 className="t-h1 font-bold text-gray-900">
                                    {project.caseStudy.processHeading}
                                </h2>
                                <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-gray-700">
                                    {project.caseStudy.processSummary}
                                </p>
                            </div>

                            <ol className="space-y-12">
                                {project.caseStudy.steps.map((step, index) => (
                                    <li key={step.title} className="grid gap-4 sm:grid-cols-[3rem_1fr] sm:gap-6">
                                        <span
                                            aria-hidden="true"
                                            className="grid h-10 w-10 place-items-center rounded-full bg-oxblood text-base font-bold tabular-nums text-white"
                                        >
                                            {index + 1}
                                        </span>
                                        <div>
                                            <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900 sm:pt-1.5 md:text-2xl">
                                                {step.title}
                                            </h3>
                                            <p className="mt-3 max-w-[62ch] leading-relaxed text-gray-700">{step.rationale}</p>
                                            <p className="mt-3 max-w-[62ch] leading-relaxed text-gray-700">{step.execution}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                )}

                {behind.length > 0 && (
                    <section className="px-4 pt-16 md:px-8 md:pt-24">
                        <div className="mx-auto max-w-6xl">
                            <h2 className="t-h2 max-w-[22ch] font-bold text-gray-900">
                                {project.mediaHeading ?? "Screens and slides"}
                            </h2>
                            <div className="mt-8 grid items-start gap-x-6 gap-y-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
                                {behind.map((item) => (
                                    <Figure key={item.src} media={item} sizes="(max-width: 768px) 92vw, 560px" />
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <div className="px-4 pt-14 text-center md:pt-20">
                    <button type="button" onClick={closeFull} className="btn btn-white">
                        Close the case study
                        <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                </div>
            </details>

            <div className="px-3 pt-20 md:px-5 md:pt-32">
                <Link
                    to={`/project/${next.id}`}
                    className="group mx-auto flex max-w-7xl items-center justify-between gap-6 rounded-[28px] bg-white px-5 py-7 transition-colors duration-300 hover:bg-sand md:px-14 md:py-10"
                >
                    <span
                        className="t-h1 min-w-0 font-bold text-gray-900"
                        style={fitLongestWord(next.title, "8.5rem")}
                    >
                        <span className="font-medium text-gray-500 transition-colors duration-300 group-hover:text-gray-700">
                            Next:
                        </span>{" "}
                        {next.title}
                    </span>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gray-900 text-white transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </span>
                </Link>
            </div>

            {project.popout && (
                <ProjectPopout {...project.popout} image={project.media[1]?.src ?? project.image} />
            )}
        </PageShell>
    );
};

export const ProjectDetail = (): JSX.Element => {
    const { id } = useParams<{ id: string }>();
    const project = projects.find((p) => p.id === id);

    // Keyed by id, so a project's own state starts fresh on the next one.
    return project ? <ProjectPage key={project.id} project={project} /> : <NotFound />;
};
