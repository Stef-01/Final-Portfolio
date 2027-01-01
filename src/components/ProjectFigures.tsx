import { ArrowDown, ArrowRight } from "lucide-react";
import type { ProjectFigure, ProjectLedger, ProjectRoutes } from "../types/project";

const Routes = ({ routes }: ProjectRoutes) => (
    <div className="space-y-7">
        {routes.map((route, index) => {
            const ours = index === routes.length - 1;
            return (
                <div key={route.name}>
                    <h3 className="font-semibold text-gray-900">{route.name}</h3>
                    <ol className="mt-3 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
                        {route.steps.map((step, i) => (
                            <li key={step} className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center">
                                <span
                                    className={`rounded-2xl px-3.5 py-2 text-[15px] leading-snug ${
                                        ours ? "bg-sand text-gray-900" : "bg-paper text-gray-700"
                                    }`}
                                >
                                    {step}
                                </span>
                                {i < route.steps.length - 1 && (
                                    <>
                                        <ArrowRight className="hidden h-4 w-4 text-gray-500 sm:block" aria-hidden="true" />
                                        <ArrowDown className="ml-4 h-4 w-4 text-gray-500 sm:hidden" aria-hidden="true" />
                                    </>
                                )}
                            </li>
                        ))}
                    </ol>
                    {route.end && (
                        <p className={`mt-3 text-xl font-bold tracking-[-0.02em] ${ours ? "text-oxblood" : "text-gray-900"}`}>
                            {route.end}
                        </p>
                    )}
                </div>
            );
        })}
    </div>
);

const Ledger = ({ rows }: ProjectLedger) => (
    <dl>
        {rows.map((row) => (
            <div
                key={row.label}
                className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 border-t py-2.5 first:border-t-0 ${
                    row.total ? "border-gray-900" : "border-gray-200"
                }`}
            >
                <dt className={row.total ? "font-semibold text-gray-900" : "text-gray-700"}>{row.label}</dt>
                <dd className={`font-semibold ${row.total ? "text-oxblood" : "text-gray-900"}`}>{row.value}</dd>
            </div>
        ))}
    </dl>
);

/** The project's numbers and steps, drawn as part of the page so they stay
 *  readable on a phone. */
export const ProjectFigures = ({ figures }: { figures: ProjectFigure[] }) => (
    <div className="grid gap-3 pt-14 md:gap-4 md:pt-20 lg:grid-cols-2">
        {figures.map((figure) => (
            <section key={figure.title} className="flex flex-col rounded-[28px] bg-white p-5 md:p-8">
                <h2 className="mb-5 text-2xl font-bold leading-[1.1] tracking-[-0.03em] text-gray-900">{figure.title}</h2>
                {figure.kind === "routes" ? <Routes {...figure} /> : <Ledger {...figure} />}
                {figure.note && (
                    <p className="mt-auto pt-6 text-[15px] leading-relaxed text-gray-600">{figure.note}</p>
                )}
            </section>
        ))}
    </div>
);
