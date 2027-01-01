import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { More } from "../components/More";
import { NotFound } from "../components/NotFound";
import { PageIntro, PageShell } from "../components/PageShell";
import { DotsKey, SkillDots } from "../components/SkillDots";
import { Tags } from "../components/Tags";
import { skillMeta } from "../lib/pageMeta";
import { parts, skills } from "../types/experience";
import type { Skill, Task } from "../types/experience";

const linkClass = "text-link inline-flex min-h-11 items-center gap-1.5 font-semibold text-gray-900";

const TaskLink = ({ link: { label, to } }: { link: NonNullable<Task["link"]> }) =>
    to.startsWith("http") ? (
        <a href={to} target="_blank" rel="noreferrer" className={linkClass}>
            {label}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
    ) : (
        <Link to={to} className={linkClass}>
            {label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
    );

const TaskRow = ({ task }: { task: Task }) => (
    <li className="py-6 md:py-7">
        <h3 className="max-w-[44ch] text-balance text-xl font-bold leading-snug tracking-[-0.015em] text-gray-900 md:text-2xl">
            {task.text}
        </h3>
        <p className="mt-2 leading-snug text-gray-600">
            {task.role && <span className="text-gray-900">{task.role}, </span>}
            {task.where}
            {task.when && (
                <>
                    , <span className="whitespace-nowrap">{task.when.replace("Ongoing", "ongoing")}</span>
                </>
            )}
            {task.stage && `. ${task.stage}.`}
        </p>
        <div className="mt-1 flex flex-wrap items-start gap-x-7">
            <More label="Details" about={task.text} className="open:w-full">
                <p className="max-w-[62ch] leading-relaxed text-gray-700">{task.detail}</p>
            </More>
            {task.link && <TaskLink link={task.link} />}
        </div>
    </li>
);

const AtAGlance = ({ skill }: { skill: Skill }) => (
    <div className="rounded-[28px] bg-white p-6 md:p-9">
        <SkillDots skill={skill} large />
        <DotsKey skill={skill} className="mt-5" />
        <dl className="mt-7 space-y-4 border-t border-gray-200 pt-6">
            {[
                { term: "Level", value: skill.level },
                { term: "Fits", value: skill.jobs.join(", ") },
            ].map(({ term, value }) => (
                <div key={term} className="grid grid-cols-[5rem_1fr] gap-4">
                    <dt className="text-gray-600">{term}</dt>
                    <dd className="text-pretty leading-snug text-gray-900">{value}</dd>
                </div>
            ))}
        </dl>
    </div>
);

/** One skill: every task, whose work it was, and where to check it. */
export function SkillDetail(): JSX.Element {
    const { id } = useParams<{ id: string }>();
    const skill = skills.find((entry) => entry.id === id);
    if (!skill) return <NotFound />;

    return (
        <PageShell meta={skillMeta(skill)}>
            <PageIntro title={skill.name} description={skill.line} picture={<AtAGlance skill={skill} />}>
                <Link to="/experience" className="btn btn-white mt-7">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    All skills and roles
                </Link>
            </PageIntro>

            <div className="px-4 pt-16 md:px-8 md:pt-24">
                <div className="mx-auto max-w-6xl space-y-16 md:space-y-24">
                    {parts
                        .map(({ part, title }) => ({ title, tasks: skill.tasks.filter((task) => task.part === part) }))
                        .filter(({ tasks }) => tasks.length > 0)
                        .map(({ title, tasks }) => (
                            <section
                                key={title}
                                className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16"
                            >
                                <h2 className="t-h2 self-start text-balance font-bold text-gray-900 lg:sticky lg:top-16 lg:pt-6">
                                    {title}
                                </h2>
                                <ul className="divide-y divide-gray-300 border-y border-gray-300">
                                    {tasks.map((task) => (
                                        <TaskRow key={task.text} task={task} />
                                    ))}
                                </ul>
                            </section>
                        ))}

                    <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
                        <h2 className="t-h2 font-bold text-gray-900">Methods and tools</h2>
                        <Tags tags={skill.methods} className="lg:pt-1.5" />
                    </section>

                    <nav
                        aria-labelledby="other-skills"
                        className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16"
                    >
                        <h2 id="other-skills" className="t-h2 font-bold text-gray-900">
                            Other skills
                        </h2>
                        <ul className="flex flex-wrap gap-2.5">
                            {skills
                                .filter((entry) => entry.id !== skill.id)
                                .map((entry) => (
                                    <li key={entry.id}>
                                        <Link to={`/experience/${entry.id}`} className="btn btn-white">
                                            {entry.name}
                                        </Link>
                                    </li>
                                ))}
                        </ul>
                    </nav>
                </div>
            </div>
        </PageShell>
    );
}
