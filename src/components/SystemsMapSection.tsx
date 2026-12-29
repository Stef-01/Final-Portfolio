import { StakeholderEcosystem } from "./StakeholderEcosystem";

export const SystemsMapSection = () => (
  <section className="px-3 pt-20 md:px-8 md:pt-32">
    <div className="mx-auto max-w-6xl">
      <h2 className="t-h1 px-1 font-bold text-gray-900 md:px-0">
        Where my work fits in the health system
      </h2>
      <p className="mt-4 max-w-[62ch] px-1 text-lg leading-relaxed text-gray-700 md:px-0">
        A treatment can fail anywhere between the people who pay for it, approve it, deliver it, and need it.
        I've worked in most of those places.
        <span className="hidden md:inline"> Point at a group with a dot to see what I did there.</span>
      </p>
      <div className="mt-8">
        <StakeholderEcosystem />
      </div>
    </div>
  </section>
);
