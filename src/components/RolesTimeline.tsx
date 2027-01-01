import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projectLabel } from "../lib/projectLabel";
import type { Role } from "../types/roles";
import { Spine, SpineDot } from "./Spine";
import { RoleDetail } from "./RoleDetail";

interface RolesTimelineProps {
    roles: Role[];
    title: string;
}

export const RolesTimeline = ({ roles, title }: RolesTimelineProps) => (
    <section className="px-4 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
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
                                <br />
                                {role.period}
                            </p>
                            <p className="mt-4 max-w-[46ch] text-lg leading-snug text-gray-800">{role.summary}</p>
                            <RoleDetail role={role} />

                            {role.link && (
                                <Link to={role.link} className="btn btn-ink mt-3">
                                    {projectLabel(role.link)}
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
