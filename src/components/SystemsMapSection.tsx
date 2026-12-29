import { motion } from "motion/react";
import { StakeholderEcosystem } from "./StakeholderEcosystem";

export const SystemsMapSection = () => {
  return (
    <section className="w-full px-4 py-20 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="t-h2 font-bold tracking-[-0.03em] text-gray-900">
          Where my work fits in the health system
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
          A treatment can fail anywhere between the people who pay for it, approve
          it, deliver it, and need it. I've worked in most of those places.
        </p>

        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <StakeholderEcosystem />
        </motion.div>
      </div>
    </section>
  );
};
