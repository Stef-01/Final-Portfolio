import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../types/project";
import { writeups } from "../types/writeups";
import { NotFound } from "../components/NotFound";
import { PageIntro, PageShell } from "../components/PageShell";
import { writeupMeta } from "../lib/pageMeta";

/** A project in full. The project page links here, and search engines and AI
 *  assistants read it as its own page. */
export const ProjectWriteup = (): JSX.Element => {
    const { id } = useParams<{ id: string }>();
    const project = projects.find((item) => item.id === id);
    if (!project) return <NotFound />;

    return (
        <PageShell meta={writeupMeta(project)}>
            <PageIntro title={`${project.title} in full`} description={project.subtitle}>
                <div className="mt-7 flex flex-wrap gap-2.5">
                    <Link to={`/project/${project.id}`} className="btn btn-ink">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Pictures and short version
                    </Link>
                    {project.links?.map((link) => (
                        <a key={link.url} href={link.url} target="_blank" rel="noreferrer" className="btn btn-white">
                            {link.label}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                    ))}
                </div>
            </PageIntro>

            <article className="px-4 pt-14 md:px-8 md:pt-24">
                <div className="mx-auto max-w-6xl space-y-12 md:space-y-16">
                    {writeups[project.id].map((section) => (
                        <section key={section.title} className="grid gap-4 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
                            <h2 className="t-h2 font-bold text-gray-900">{section.title}</h2>
                            <div className="space-y-4">
                                {section.body.map((paragraph) => (
                                    <p key={paragraph} className="max-w-[60ch] text-lg leading-relaxed text-gray-700">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </article>
        </PageShell>
    );
};
