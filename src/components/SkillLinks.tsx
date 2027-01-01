import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { skills } from "../types/experience";

/** From a section page to the same work task by task. */
export const SkillLinks = ({ ids }: { ids: string[] }) => (
    <nav aria-labelledby="skill-links" className="px-4 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-6xl border-t border-gray-300 pt-8 md:flex md:items-start md:justify-between md:gap-10">
            <h2 id="skill-links" className="t-h2 font-bold text-gray-900">
                The detail, task by task
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2.5 md:mt-0 md:justify-end">
                {ids.flatMap((id) => skills.filter((skill) => skill.id === id)).map((skill) => (
                    <li key={skill.id}>
                        <Link to={`/experience/${skill.id}`} className="btn btn-white">
                            {skill.name}
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    </nav>
);
