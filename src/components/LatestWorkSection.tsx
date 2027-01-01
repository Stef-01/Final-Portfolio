import { WorkCard } from "./WorkCard";
import { projects } from "../types/project";

// Eight cards in rows of one, two, two, and three. Phones get a list.
const layout = (index: number) => (index === 0 ? "wide" : index < 5 ? "half" : "third");
const span = { wide: "md:col-span-6", half: "md:col-span-3", third: "md:col-span-6 lg:col-span-2" };

export const LatestWorkSection = () => (
    <section className="scroll-mt-6 px-3 pt-24 md:px-8 md:pt-36" id="work">
        <div className="mx-auto max-w-6xl">
            <h2 className="t-h1 px-1 font-bold text-gray-900 md:px-0">Selected projects</h2>

            <ul className="mt-8 grid gap-3 md:mt-12 md:grid-cols-6 md:gap-4">
                {projects.map((project, index) => (
                    <li key={project.id} className={span[layout(index)]}>
                        <WorkCard project={project} layout={layout(index)} />
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
