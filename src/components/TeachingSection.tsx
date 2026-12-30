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
    text: "Students map their interests, strengths, and experience, so ideas start from an advantage they already have.",
  },
  {
    title: "Needs before ideas",
    image: tliaNeedsFinding,
    text: "They study how customers work and what goes wrong before picking a solution.",
  },
  {
    title: "Test before you build",
    image: tliaPainScoring,
    text: "They score each problem for urgency and importance, then run a quick test.",
  },
  {
    title: "One clear pitch",
    image: tliaPitching,
    text: "Customer, problem, market, advantage, and economics, in a single pitch.",
  },
];

const Slide = ({ src, alt }: { src: string; alt: string }) => (
  <div className="aspect-video overflow-hidden rounded-[20px] bg-paper">
    <ImageWithFallback
      src={src}
      alt={alt}
      wrapperClassName="h-full w-full"
      className="h-full w-full object-cover"
      loading="lazy"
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
              Watch real people, name the pain, test it cheaply, and pitch it clearly.
            </p>
          </div>
          <Slide
            src={tliaTitle}
            alt="Title slide of the TLIA Entrepreneurship Bootcamp, naming Stefan Thottunkal as Entrepreneurship Bootcamp Lead"
          />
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
