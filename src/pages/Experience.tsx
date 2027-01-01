import { ArrowRight, ChevronDown, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import { PageIntro, PageShell } from "../components/PageShell";
import { DotsKey, SkillDots } from "../components/SkillDots";
import { Tags } from "../components/Tags";
import { projectLabel } from "../lib/projectLabel";
import { skills, tally } from "../types/experience";
import { roleGroups } from "../types/roles";
import type { Role } from "../types/roles";

const RoleRow = ({ role }: { role: Role }) => (
    <li id={`role-${role.id}`} className="scroll-mt-8">
        <details className="group/role">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-4 md:grid-cols-[1fr_10.5rem_10rem_auto] md:py-5 [&::-webkit-details-marker]:hidden">
                <span>
                    <h4 className="text-lg font-semibold leading-snug text-gray-900">{role.title}</h4>
                    <span className="mt-0.5 block leading-snug text-gray-600">{role.organization}</span>
                </span>
                <span className="col-start-1 text-gray-600 md:col-start-2">
                    {role.period}
                    <span className="md:hidden">
                        {role.period && ", "}
                        {role.share.charAt(0).toLowerCase() + role.share.slice(1)}
                    </span>
                </span>
                <span className="hidden text-pretty leading-snug text-gray-600 md:block">{role.share}</span>
                <ChevronDown
                    className="col-start-2 row-span-2 row-start-1 h-5 w-5 text-gray-600 transition-transform duration-300 group-open/role:rotate-180 md:col-start-4 md:row-span-1"
                    aria-hidden="true"
                />
            </summary>
            <div className="pb-7">
                <p className="max-w-[62ch] leading-relaxed text-gray-700">{role.detail}</p>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-gray-700">
                    <span className="font-semibold text-gray-900">My part:</span> {role.ownership}
                </p>
                <ul className="mt-3 max-w-[62ch] list-disc space-y-1.5 pl-5 text-gray-600 marker:text-tan-deep">
                    {role.deliverables.map((item) => (
                        <li key={item} className="pl-1 leading-relaxed">
                            {item}
                        </li>
                    ))}
                </ul>
                <Tags tags={role.tags} className="mt-4" />
                {role.link && (
                    <Link to={role.link} className="btn btn-ink mt-5">
                        {projectLabel(role.link)}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                )}
            </div>
        </details>
    </li>
);

/** Everything I've done, two ways: by skill, and by role. */
export function Experience(): JSX.Element {
    return (
        <PageShell>
            <PageIntro
                title="What I can do"
                description="Each dot is one piece of work. Pick a skill to see them all."
            >
                <DotsKey className="mt-6" />
            </PageIntro>

            <nav aria-label="Skills" className="px-3 pt-10 md:px-8 md:pt-14">
                <ul className="mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-white">
                    {skills.map((skill) => (
                        <li key={skill.id} className="border-t border-gray-200 first:border-t-0">
                            <Link
                                to={`/experience/${skill.id}`}
                                className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 px-5 py-5 transition-colors duration-300 -outline-offset-4 hover:bg-sand md:grid-cols-[minmax(0,1fr)_15rem_auto] md:px-10 md:py-6"
                            >
                                <span>
                                    <span className="block text-[clamp(1.35rem,1.1rem+1.1vw,2rem)] font-bold leading-[1.1] tracking-[-0.03em] text-gray-900">
                                        {skill.name}
                                    </span>
                                    <span className="mt-1.5 block text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
                                        {tally(skill)}
                                    </span>
                                </span>
                                <span className="col-start-1 md:col-start-2">
                                    <SkillDots skill={skill} />
                                </span>
                                <span className="col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full bg-paper text-gray-900 transition-[background-color,color,translate] duration-300 group-hover:translate-x-1 group-hover:bg-gray-900 group-hover:text-white md:col-start-3 md:row-span-1">
                                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <section className="px-4 pt-20 md:px-8 md:pt-28" aria-labelledby="roles-title">
                <div className="mx-auto max-w-6xl">
                    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                        <h2 id="roles-title" className="t-h1 font-bold text-gray-900">
                            Every role
                        </h2>
                        <Link to="/cv" className="btn btn-ink">
                            <FileText className="h-4 w-4" aria-hidden="true" />
                            See my CV
                        </Link>
                    </div>
                    <div className="mt-10 space-y-12 md:mt-14 md:space-y-16">
                        {roleGroups.map((group) => (
                            <section
                                key={group.title}
                                className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-x-12"
                            >
                                <h3 className="t-h2 self-start text-balance font-bold text-gray-900 lg:sticky lg:top-16 lg:pt-4">
                                    {group.title}
                                </h3>
                                <ul className="divide-y divide-gray-300 border-y border-gray-300">
                                    {group.roles.map((role) => (
                                        <RoleRow key={role.id} role={role} />
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </section>
        </PageShell>
    );
}
