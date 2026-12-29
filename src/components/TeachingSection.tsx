import React from "react";
import { Lightbulb, Map, Presentation, Search } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./ImageWithFallback";
import tliaAdvantage from "../assets/teaching/tlia-advantage.webp";
import tliaCuriosityMap from "../assets/teaching/tlia-curiosity-map.webp";
import tliaInnovationLenses from "../assets/teaching/tlia-innovation-lenses.webp";
import tliaNeedsFinding from "../assets/teaching/tlia-needs-finding.webp";
import tliaPainScoring from "../assets/teaching/tlia-pain-scoring.webp";
import tliaPitching from "../assets/teaching/tlia-pitching.webp";
import tliaTitle from "../assets/teaching/tlia-title.webp";

const roleCards = [
  {
    title: "How the bootcamp runs",
    text: "I built it in stages. Students start by mapping what they're curious about, and they finish with a thesis that's ready to pitch.",
  },
  {
    title: "Teaching creative savants",
    text: "I taught entrepreneurship the way you'd teach design. Students looked at their own experience and creative strengths and found opportunities they could test.",
  },
];

const methodCards = [
  {
    title: "From curiosity to advantage",
    icon: Map,
    image: tliaCuriosityMap,
    text: "Students map their interests, strengths, and life experience first. That way an idea starts from an advantage they really have, and nobody has to answer a generic startup prompt.",
  },
  {
    title: "Needs before ideas",
    icon: Search,
    image: tliaNeedsFinding,
    text: "They study how customers work, what goes wrong, and what's missing before they settle on a solution.",
  },
  {
    title: "Test before you build",
    icon: Lightbulb,
    image: tliaPainScoring,
    text: "Each problem gets a score for how urgent it is and how much it matters. Then it becomes a hypothesis and a quick test, before anyone commits real resources.",
  },
  {
    title: "One clear pitch",
    icon: Presentation,
    image: tliaPitching,
    text: "At the end, students bring the customer, the problem, the market, their advantage, and the economics together in a single pitch.",
  },
];

export function TeachingSection(): JSX.Element {
  return (
    <section id="tlia-bootcamp" className="relative overflow-hidden px-4 py-16 md:px-8 md:py-20">
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.46fr_0.54fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="max-w-3xl t-h2 font-bold tracking-[-0.03em] text-gray-900">
              Teaching entrepreneurship the way you'd teach design
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600">
              I led the program, and I wanted students to leave with something they could do again. They watch real people, name the pain, test it cheaply, and pitch it clearly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.62, delay: 0.08 }}
            className="overflow-hidden rounded-[28px] bg-gray-900"
          >
            <ImageWithFallback
              src={tliaTitle}
              alt="TLIA Entrepreneurship Bootcamp title slide identifying Stefan Thottunkal as Entrepreneurship Bootcamp Lead"
              fallbackInitial="T"
              accent="#8e2c36"
              wrapperClassName="aspect-video w-full"
              className="h-full w-full object-cover opacity-95"
              loading="lazy"
              decoding="async"
              sizes="(max-width: 1024px) 92vw, 52vw"
            />
          </motion.div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {roleCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.07 }}
              className="rounded-[28px] bg-white p-6 md:p-7"
            >
              <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900 md:text-2xl">{card.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-600">{card.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.36fr_0.64fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.58 }}
            className="self-start rounded-[28px] bg-white p-6 lg:sticky lg:top-28"
          >
            <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900 md:text-2xl">
              From a curiosity to a thesis you can test
            </h3>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              The TLIA deck is a series of hands-on exercises. It starts with who you are and ends with a thesis you could pitch.
            </p>
            <div className="mt-6 overflow-hidden rounded-2xl">
              <ImageWithFallback
                src={tliaAdvantage}
                alt="TLIA Advantage slide describing an inclusive venture-building framework"
                fallbackInitial="T"
                accent="#8e2c36"
                wrapperClassName="aspect-video w-full"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                sizes="(max-width: 1024px) 92vw, 32vw"
              />
            </div>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2">
            {methodCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="overflow-hidden rounded-[28px] bg-white"
                >
                  <div className="aspect-video overflow-hidden bg-paper">
                    <ImageWithFallback
                      src={card.image}
                      alt={`${card.title} slide from the TLIA Entrepreneurship Bootcamp deck`}
                      fallbackInitial="T"
                      accent="#8e2c36"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                      sizes="(max-width: 768px) 92vw, (max-width: 1280px) 45vw, 30vw"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5 text-oxblood" aria-hidden="true" />
                      <h4 className="text-xl font-semibold tracking-[-0.02em] text-gray-900">{card.title}</h4>
                    </div>
                    <p className="mt-3 text-base leading-relaxed text-gray-600">{card.text}</p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.58 }}
          className="mt-8 overflow-hidden rounded-[28px] bg-gray-900"
        >
          <ImageWithFallback
            src={tliaInnovationLenses}
            alt="TLIA slide showing process, technology, narrative, and business model innovation lenses"
            fallbackInitial="T"
            accent="#8e2c36"
            wrapperClassName="aspect-video w-full"
            className="h-full w-full object-cover opacity-95"
            loading="lazy"
            decoding="async"
            sizes="100vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
