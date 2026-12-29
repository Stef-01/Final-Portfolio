import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Role } from "../types/roles";
import { Spine, SpineDot } from "./Spine";
import { Tags } from "./Tags";

interface RolesTimelineProps {
    roles: Role[];
    title: string;
}

export const RolesTimeline = ({ roles, title }: RolesTimelineProps) => (
    <section className="px-4 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="t-h1 self-start font-bold text-gray-900 lg:sticky lg:top-10">{title}</h2>

            <Spine>
                <ol className="space-y-12 md:space-y-16">
                    {roles.map((role) => (
                        <li key={role.id} id={`role-${role.id}`} className="relative scroll-mt-8 pl-9 md:pl-14">
                            <SpineDot className="top-2" />
                            <h3 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold leading-[1.1] tracking-[-0.03em] text-gray-900">
                                {role.title}
                            </h3>
                            <p className="mt-2 leading-snug text-gray-600">
                                <span className="font-medium text-gray-900">{role.organization}</span>
                                {role.location ? `, ${role.location}` : ""}
                                <br />
                                {role.period}
                            </p>
                            <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-gray-700">{role.summary}</p>

                            {role.deliverables.length > 0 && (
                                <ul className="mt-4 max-w-[62ch] list-disc space-y-1.5 pl-5 text-gray-600 marker:text-tan-deep">
                                    {role.deliverables.map((item) => (
                                        <li key={item} className="pl-1 leading-relaxed">
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <Tags tags={role.tags} className="mt-5" />

                            {role.link && (
                                <Link to={role.link} className="btn btn-ink mt-6">
                                    Read the case study
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            )}
                        </li>
                    ))}
                </ol>
            </Spine>
        </div>
    </section>
);
