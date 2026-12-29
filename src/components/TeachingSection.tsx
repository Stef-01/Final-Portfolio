import { ImageWithFallback } from "./ImageWithFallback";
import tliaAdvantage from "../assets/teaching/tlia-advantage.webp";
import tliaCuriosityMap from "../assets/teaching/tlia-curiosity-map.webp";
import tliaInnovationLenses from "../assets/teaching/tlia-innovation-lenses.webp";
import tliaNeedsFinding from "../assets/teaching/tlia-needs-finding.webp";
import tliaPainScoring from "../assets/teaching/tlia-pain-scoring.webp";
import tliaPitching from "../assets/teaching/tlia-pitching.webp";
import tliaTitle from "../assets/teaching/tlia-title.webp";

const stages = [
  {
    title: "From curiosity to advantage",
    image: tliaCuriosityMap,
    text: "Students map their interests, strengths, and life experience first. That way an idea starts from an advantage they really have, and nobody has to answer a generic startup prompt.",
  },
  {
    title: "Needs before ideas",
    image: tliaNeedsFinding,
    text: "They study how customers work, what goes wrong, and what's missing before they settle on a solution.",
  },
  {
    title: "Test before you build",
    image: tliaPainScoring,
    text: "Each problem gets a score for how urgent it is and how much it matters. Then it becomes a hypothesis and a quick test, before anyone commits real resources.",
  },
  {
    title: "One clear pitch",
    image: tliaPitching,
    text: "At the end, students bring the customer, the problem, the market, their advantage, and the economics together in a single pitch.",
  },
];

const Slide = ({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) => (
  <div className="aspect-video overflow-hidden rounded-[20px] bg-paper">
    <ImageWithFallback
      src={src}
      alt={alt}
      wrapperClassName="h-full w-full"
      className="h-full w-full object-cover"
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      sizes="(max-width: 768px) 92vw, 560px"
    />
  </div>
);

export function TeachingSection(): JSX.Element {
  return (
    <section id="tlia-bootcamp" className="px-3 pt-20 md:px-8 md:pt-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="px-1 md:px-0">
            <h2 className="t-h1 font-bold text-gray-900">
              Teaching entrepreneurship the way you'd teach design
            </h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-gray-700">
              I led the program, and I wanted students to leave with something they could do again. They watch real people, name the pain, test it cheaply, and pitch it clearly.
            </p>
          </div>
          <Slide
            eager
            src={tliaTitle}
            alt="Title slide of the TLIA Entrepreneurship Bootcamp, naming Stefan Thottunkal as Entrepreneurship Bootcamp Lead"
          />
        </div>

        <div className="mt-14 grid gap-8 px-1 md:mt-20 md:grid-cols-2 md:gap-14 md:px-0">
          <div>
            <h3 className="t-h2 font-bold text-gray-900">How the bootcamp runs</h3>
            <p className="mt-3 max-w-[56ch] leading-relaxed text-gray-700">
              I built it in stages. Students start by mapping what they're curious about, and they finish with a thesis that's ready to pitch. Every stage is a hands-on exercise.
            </p>
          </div>
          <div>
            <h3 className="t-h2 font-bold text-gray-900">Teaching creative savants</h3>
            <p className="mt-3 max-w-[56ch] leading-relaxed text-gray-700">
              Students looked at their own experience and creative strengths and found opportunities they could test.
            </p>
          </div>
        </div>

        <ol className="mt-12 grid gap-3 md:mt-16 md:grid-cols-2 md:gap-4">
          {stages.map((stage) => (
            <li key={stage.title} className="rounded-[28px] bg-white p-3">
              <Slide src={stage.image} alt={`Slide from the bootcamp deck: ${stage.title}`} />
              <div className="px-3 pb-4 pt-5 md:px-4">
                <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900 md:text-2xl">
                  {stage.title}
                </h3>
                <p className="mt-2.5 max-w-[56ch] leading-relaxed text-gray-700">{stage.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-3 grid gap-3 md:mt-4 md:grid-cols-2 md:gap-4">
          <Slide
            src={tliaAdvantage}
            alt="Slide on the TLIA advantage, an approach to building ventures that includes everyone"
          />
          <Slide
            src={tliaInnovationLenses}
            alt="Slide on four ways to innovate: process, technology, narrative, and business model"
          />
        </div>
      </div>
    </section>
  );
}
