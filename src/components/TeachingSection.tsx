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
    title: "Program architecture",
    text: "Built the bootcamp as a staged curriculum that runs from curiosity mapping to a pitch-ready thesis.",
  },
  {
    title: "Facilitation for creative savants",
    text: "Entrepreneurship taught as a design discipline: lived context and creative strengths turned into testable opportunities.",
  },
];

const methodCards = [
  {
    title: "Curiosity to advantage",
    icon: Map,
    image: tliaCuriosityMap,
    text: "Students map interests, strengths, and lived context first, so ideas start from a real advantage rather than a generic startup prompt.",
  },
  {
    title: "Needs before ideas",
    icon: Search,
    image: tliaNeedsFinding,
    text: "Learners study customer workflows, pain points, and unmet needs before locking onto a solution.",
  },
  {
    title: "Validation discipline",
    icon: Lightbulb,
    image: tliaPainScoring,
    text: "Problems are scored by urgency and impact, then turned into hypotheses and fast tests before resources are committed.",
  },
  {
    title: "Pitch-ready synthesis",
    icon: Presentation,
    image: tliaPitching,
    text: "The bootcamp closes by pulling customer, problem, market, advantage, and economics into one pitch.",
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
              Teaching entrepreneurship like a design discipline
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-600">
              As Program Lead, I turned entrepreneurship from advice into a repeatable practice: observe real people, define the pain, test cheaply, and pitch clearly.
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
              From curiosity to a testable venture thesis
            </h3>
            <p className="mt-4 text-base leading-relaxed text-gray-600">
              The TLIA deck turns startup education into a sequence of hands-on exercises, from mapping identity to a pitch-ready thesis.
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
