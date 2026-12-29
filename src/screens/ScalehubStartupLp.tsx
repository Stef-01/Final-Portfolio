import React, { useEffect, useRef, useState } from "react";
import { HeroBento } from "../components/HeroBento";
import { IntroSection } from "../components/IntroSection";
import { AboutSection } from "../components/AboutSection";
import { LanesSection } from "../components/LanesSection";
import { PressSection } from "../components/PressSection";
import { LatestWorkSection } from "../components/LatestWorkSection";
import { ContactModal } from "../components/ContactModal";
import { ContactSection } from "../components/ContactSection";
import { FloatingSocials } from "../components/FloatingSocials";
import { TimelineSection } from "../components/TimelineSection";
import { usePageTitle } from "../hooks/usePageTitle";

export const ScalehubStartupLp = (): JSX.Element => {
  usePageTitle();
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  // The floating social icons would sit on top of the hero's bento cards and
  // the footer's links, so they only show between the two.
  const heroRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const [heroInView, setHeroInView] = useState(true);
  const [footerInView, setFooterInView] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const footer = footerRef.current;
    if (!hero || !footer) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) setHeroInView(entry.isIntersecting);
          else setFooterInView(entry.isIntersecting);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(hero);
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    // `clip`, not `hidden`: hidden turns this wrapper into its own scroller, and
    // on phones it swallowed the first swipe so the page appeared stuck.
    <div className="flex w-full flex-col overflow-x-clip bg-paper">
      <main>
        <div ref={heroRef}>
          <HeroBento onContact={() => setIsContactModalOpen(true)} />
        </div>
        <IntroSection />
        <LanesSection />
        <TimelineSection />
        <LatestWorkSection />
        <AboutSection />
        <PressSection />
      </main>

      <div ref={footerRef}>
        <ContactSection />
      </div>

      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {!heroInView && !footerInView && <FloatingSocials />}
    </div>
  );
};
