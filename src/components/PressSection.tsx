import { ArrowUpRight } from "lucide-react";

const pressItems = [
  {
    outlet: "Healio",
    date: "May 7, 2026",
    title: "AI copilot in development guides healthy cooking step-by-step",
    url: "https://www.healio.com/news/primary-care/20260507/ai-copilot-in-development-guides-healthy-cooking-stepbystep",
  },
];

export function PressSection(): JSX.Element {
  return (
    <section id="press" className="px-3 md:px-5">
      <div className="mx-auto max-w-7xl">
        <h2 className="t-h2 mb-6 px-1 font-bold text-gray-900 md:px-3">In the press</h2>

        <div className="grid gap-3 md:gap-4">
          {pressItems.map((item) => (
            <a
              key={item.url}
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-6 rounded-[28px] bg-white p-6 transition-colors duration-300 hover:bg-sand md:p-10"
            >
              <div>
                <h3 className="max-w-[24ch] text-[clamp(1.4rem,1.1rem+1.4vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.03em] text-gray-900 md:max-w-[30ch]">
                  {item.title}
                </h3>
                <p className="mt-3 text-base text-gray-600 group-hover:text-gray-800">
                  {item.outlet}, {item.date}
                </p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gray-900 text-white">
                <ArrowUpRight
                  className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
