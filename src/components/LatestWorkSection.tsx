import { WorkCard } from "./WorkCard";
import { projects } from "../types/project";

// Eight cards in rows of one, two, two, and three. Phones get a list.
const span = (index: number) => (index === 0 ? "md:col-span-6" : index < 5 ? "md:col-span-3" : "md:col-span-2");

export const LatestWorkSection = () => (
    <section className="scroll-mt-6 px-3 pt-24 md:px-8 md:pt-36" id="work">
        <div className="mx-auto max-w-6xl">
            <h2 className="t-display px-1 font-bold text-gray-900 md:px-0">Selected projects</h2>

            <ul className="mt-8 grid gap-3 md:mt-12 md:grid-cols-6 md:gap-4">
                {projects.map((project, index) => (
                    <li key={project.id} className={span(index)}>
                        <WorkCard project={project} wide={index === 0} />
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
