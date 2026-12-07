"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowRight, ExternalLink, Lock, Share2 } from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { CLIENT_PROJECTS } from "@/data/projects";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";
import { HeroOfferBand } from "./HeroOfferBand";
import { ImageReveal, Reveal, TextReveal } from "./motion";

interface HeroSectionProps {
  onOpenShare: () => void;
  introReady?: boolean;
}

const SHORT_TAB_LABELS: Record<string, string> = {
  "sri-dhuthi-enterprises": "Sri Dhuthi",
  "dluxus-interiors": "D'Luxus",
  trupthi: "TRUPTHI",
};

export function HeroSection({ onOpenShare, introReady = true }: HeroSectionProps) {
  const heroProjects = CLIENT_PROJECTS.filter((p) => p.featured !== false);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = heroProjects[activeIndex] ?? heroProjects[0];

  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative overflow-hidden border-b border-slate-200/70 bg-white"
    >
      {/* Subtle architectural hairline grid with scroll parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: gridParallaxY }}
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-blue-50/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-12 sm:px-6 sm:pt-10 sm:pb-16 lg:px-8 lg:pt-12 lg:pb-18">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
          {/* Preserved Primary Brand Headline & Copy Column */}
          <div className="flex flex-col justify-between lg:col-span-6 xl:col-span-5">
            <div className="flex flex-1 flex-col justify-center">
              <Reveal trigger="mount" delay={0.04} y={10}>
                <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50/95 px-3.5 py-1.5">
                  <span
                    className="bg-klyva-bar h-2 w-2 rounded-full"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-slate-700 uppercase sm:text-[10.5px]">
                    <TextReveal
                      text={COMPANY_CONFIG.heroLabel}
                      mode="chars"
                      trigger="mount"
                      delay={0.04}
                      stagger={0.01}
                    />
                  </span>
                </span>
              </Reveal>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                >
                  <h1 className="mt-5 text-[1.95rem] leading-[1.12] font-bold tracking-[-0.03em] text-[#0b1220] sm:text-[2.6rem] lg:text-[2.55rem] xl:text-[2.95rem]">
                    <span className="block">
                      {activeProject.heroSpotlight?.titleLine1 ?? "Digital Experiences."}
                    </span>
                    <span className="block">
                      <span className="text-klyva-gradient">
                        {activeProject.heroSpotlight?.titleLine2 ?? "Built With Purpose."}
                      </span>
                    </span>
                  </h1>

                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">
                    {activeProject.heroSpotlight?.description ?? COMPANY_CONFIG.heroSubheadline}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Preserved Primary & Secondary CTAs */}
              <Reveal
                trigger="mount"
                delay={0.28}
                y={14}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <motion.a
                  href="#projects"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
                >
                  Explore Our Projects
                  <ArrowDownRight className="h-4 w-4" />
                </motion.a>
                <motion.a
                  href="#contact"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#0b1220] transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Contact Our Team
                  <ArrowRight className="h-4 w-4 text-slate-500" />
                </motion.a>
              </Reveal>
            </div>

            {/* Bottom Positioning Bar aligned flush with the Switcher Bar */}
            <Reveal
              trigger="mount"
              delay={0.34}
              y={10}
              className="mt-8 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-slate-200/80 pt-4 text-xs text-slate-500 lg:mt-6"
            >
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase">
                {COMPANY_CONFIG.positioning}
              </span>
              <button
                type="button"
                onClick={onOpenShare}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-600 transition hover:text-blue-700"
              >
                <Share2 className="h-3.5 w-3.5" />
                Share Client Portfolio
              </button>
            </Reveal>
          </div>

          {/* Interactive Multi-Device Preview Column */}
          <div className="flex flex-col justify-between lg:col-span-6 xl:col-span-7">
            {/* ₹0 Development Cost graphic nestled cleanly above the upper-left of the preview */}
            <HeroOfferBand ready={introReady} />

            {/* Layered Browser + Smartphone Composition with subtle scroll depth */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: stageParallaxY }}
              className="relative sm:pr-8 sm:pb-6 lg:pr-10 lg:pb-6 xl:pr-12"
            >
              {/* Desktop Browser Window with clip-path reveal */}
              <ImageReveal trigger="mount" delay={0.12} direction="up" rounded="16px">
                <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_28px_70px_-24px_rgba(11,18,32,0.18)]">
                  <div className="flex h-9 items-center justify-between border-b border-slate-200/80 bg-slate-50 px-3.5">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex max-w-[68%] items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-0.5 text-[10.5px] text-slate-500">
                      <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
                      <span className="truncate font-mono">{activeProject.displayUrl}</span>
                    </div>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${activeProject.name} in new tab`}
                      className="text-slate-400 transition hover:text-blue-600"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.id}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0.35, scale: 1.02 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0.35, transition: { duration: 0.01 } }}
                        transition={{ duration: 8.00, ease: MOTION_EASE }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeProject.desktopImage}
                          alt={`${activeProject.name} live website preview`}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 720px"
                          className="object-cover object-top"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </ImageReveal>

              {/* Paired Smartphone Mockup (tablet/desktop overlap) */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: phoneParallaxY }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 26, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: MOTION_DURATION.slow,
                  delay: 0.26,
                  ease: MOTION_EASE,
                }}
                className="hidden sm:block sm:absolute sm:right-0 sm:bottom-0 z-10 w-[130px] md:w-[144px] lg:w-[140px] xl:w-[162px]"
              >
                <div className="rounded-[26px] border-[5px] border-[#0f172a] bg-[#0f172a] p-1 shadow-[0_24px_48px_-12px_rgba(11,18,32,0.34)] ring-1 ring-white/25 transition-transform duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden rounded-[19px] bg-white">
                    <div
                      className="pointer-events-none absolute top-1.5 left-1/2 z-10 h-2.5 w-11 -translate-x-1/2 rounded-full bg-[#0f172a]"
                      aria-hidden="true"
                    />
                    <div className="relative aspect-[390/844] w-full">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeProject.id}
                          initial={prefersReducedMotion ? false : { opacity: 0.35 }}
                          animate={{ opacity: 1 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0.35 }}
                          transition={{ duration: 8.00, ease: MOTION_EASE }}
                          className="absolute inset-0 "
                        >
                          <Image
                            src={activeProject.mobileImage}
                            alt={`${activeProject.name} mobile website preview`}
                            fill
                            loading="eager"
                            sizes="170px"
                            className="object-cover object-top"
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Unified Project Switcher Bar aligned cleanly with Left Footer Bar */}
            <Reveal
              trigger="mount"
              delay={0.32}
              y={12}
              className="mt-5 flex min-h-11 flex-col gap-3 sm:mr-8 sm:flex-row sm:items-center sm:justify-between lg:mt-6 lg:mr-10 xl:mr-12"
            >
              <div
                className="grid grid-cols-3 gap-1.5 rounded-full border border-slate-200/90 bg-slate-50/90 p-1 sm:inline-flex"
                role="tablist"
                aria-label="Preview completed client websites"
              >
                {heroProjects.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold transition sm:px-3.5 sm:py-1.5 sm:text-xs ${isActive
                        ? "bg-[#0b1220] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#0b1220]"
                        }`}
                    >
                      <span className="font-mono text-[10px] opacity-75">
                        {project.number}
                      </span>
                      <span className="truncate sm:hidden">
                        {SHORT_TAB_LABELS[project.id] || project.name}
                      </span>
                      <span className="hidden sm:inline">{project.name}</span>
                    </button>
                  );
                })}
              </div>

              <motion.a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex min-h-10 shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-blue-600 transition hover:border-blue-200 hover:bg-blue-50/50 sm:justify-center"
              >
                <span className="truncate sm:hidden">
                  Visit {activeProject.name}
                </span>
                <span className="hidden sm:inline">Visit Live Site</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </motion.a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
