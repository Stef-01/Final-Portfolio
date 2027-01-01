import React, { useState } from "react";
import { HeroBento } from "../components/HeroBento";
import { IntroSection } from "../components/IntroSection";
import { FindingsSection } from "../components/FindingsSection";
import { LatestWorkSection } from "../components/LatestWorkSection";
import { TimelineSection } from "../components/TimelineSection";
import { LanesSection } from "../components/LanesSection";
import { ContactModal } from "../components/ContactModal";
import { ContactSection } from "../components/ContactSection";
import { ReturningHeader } from "../components/ReturningHeader";
import { usePageMeta } from "../hooks/usePageMeta";

export const ScalehubStartupLp = (): JSX.Element => {
  usePageMeta();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const openContact = () => setIsContactModalOpen(true);

  return (
    // `clip`, not `hidden`: hidden turns this wrapper into its own scroller, and
    // on phones it swallowed the first swipe so the page appeared stuck.
    <div className="flex w-full flex-col overflow-x-clip bg-paper">
      <ReturningHeader onContact={openContact} />
      <main>
        <HeroBento onContact={openContact} />
        <IntroSection />
        <FindingsSection />
        <LatestWorkSection />
        <TimelineSection />
        <LanesSection />
      </main>
      <ContactSection />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
};
