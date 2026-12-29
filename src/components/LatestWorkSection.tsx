import { WorkCard } from "./WorkCard";
import { projects } from "../types/project";

// One wide card, two pairs, then the same again: 1 + 2 + 2 + 1 + 2.
const isWide = (index: number) => index % 5 === 0;

export const LatestWorkSection = () => (
    <section className="scroll-mt-6 px-3 pt-24 md:px-5 md:pt-36" id="work">
        <div className="mx-auto max-w-7xl">
            <h2 className="t-display px-1 font-bold text-gray-900 md:px-3">Selected projects</h2>

            <ul className="mt-8 grid gap-3 md:mt-12 md:grid-cols-2 md:gap-4">
                {projects.map((project, index) => (
                    <li key={project.id} className={isWide(index) ? "md:col-span-2" : ""}>
                        <WorkCard project={project} wide={isWide(index)} />
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
