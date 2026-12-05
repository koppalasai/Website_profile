"use client";

import React, { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ProjectShowcase } from "./ProjectShowcase";
import { CapabilitySection } from "./CapabilitySection";
import { IndustrySection } from "./IndustrySection";
import { ProcessSection } from "./ProcessSection";
import { PricingSection } from "./PricingSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { FloatingContactAction } from "./FloatingContactAction";
import { SharePortfolioModal } from "./SharePortfolioModal";
import { PageTransition, ParticleMorphIntro, ScrollProgress } from "./motion";
import type { PricingPlan } from "@/data/pricing";

export function PortfolioShell() {
  const [shareOpen, setShareOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedPlanOption, setSelectedPlanOption] = useState(
    "Business Website (₹7,000/mo • 18-Mo Maintenance)"
  );

  const handleSelectPlanForQuote = useCallback((plan: PricingPlan) => {
    setSelectedPlanOption(
      `${plan.name} (${plan.monthlyFee}/mo • 18-Mo Maintenance)`
    );
  }, []);

  const handleIntroComplete = useCallback(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }

    const snapToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    };

    snapToTop();
    const rafId = window.requestAnimationFrame(snapToTop);

    const handleBeforeUnload = () => {
      snapToTop();
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  const handleRootClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;

    if (href.startsWith("#project-") && !document.querySelector(href)) {
      e.preventDefault();
      setShowAllProjects(true);
      window.setTimeout(() => {
        document
          .querySelector(href)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 140);
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ParticleMorphIntro onComplete={handleIntroComplete} />
      <ScrollProgress />
      <PageTransition className="flex min-h-screen flex-col">
        <div className="flex min-h-screen flex-col" onClick={handleRootClick}>
          <Navbar onOpenShare={() => setShareOpen(true)} />
          <main className="flex-1">
            <HeroSection
              onOpenShare={() => setShareOpen(true)}
              introReady={introComplete}
            />
            <ProjectShowcase
              showAll={showAllProjects}
              onToggleShowAll={setShowAllProjects}
            />
            <CapabilitySection />
            <IndustrySection />
            <ProcessSection />
            <PricingSection onSelectPlanForQuote={handleSelectPlanForQuote} />
            <ContactSection
              onOpenShare={() => setShareOpen(true)}
              projectType={selectedPlanOption}
              onProjectTypeChange={setSelectedPlanOption}
            />
          </main>
          <Footer onOpenShare={() => setShareOpen(true)} />
          <FloatingContactAction onOpenShare={() => setShareOpen(true)} />
          <SharePortfolioModal
            isOpen={shareOpen}
            onClose={() => setShareOpen(false)}
          />
        </div>
      </PageTransition>
    </MotionConfig>
  );
}
