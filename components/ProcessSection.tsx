"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/company";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, MOTION_VIEWPORT } from "@/lib/motion";
import { Reveal, StaggerContainer, StaggerItem, TextReveal } from "./motion";

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Reveal y={10} className="inline-flex items-center gap-2">
            <span className="bg-klyva-bar h-1.5 w-6 rounded-full" aria-hidden="true" />
            <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
              Our Development Approach
            </span>
          </Reveal>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl">
            <TextReveal text="From Strategy to" mode="words" />{" "}
            <TextReveal
              text="Reliable Launch."
              mode="words"
              delay={0.14}
              wordClassName="text-klyva-gradient"
            />
          </h2>
          <Reveal delay={0.14} y={14}>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A clear, collaborative four-stage engineering workflow designed for
              predictable quality and lasting performance.
            </p>
          </Reveal>
        </div>

        <StaggerContainer
          stagger={MOTION_STAGGER.normal}
          className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {PROCESS_STEPS.map((item, idx) => (
            <StaggerItem key={item.step} y={20}>
              <div className="relative h-full rounded-2xl border border-slate-200/85 bg-[#fafbfc] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-[0_14px_34px_-18px_rgba(11,18,32,0.1)]">
                <div className="flex items-center justify-between">
                  <span className="text-klyva-gradient font-mono text-sm font-bold tracking-wider">
                    {item.step}
                  </span>
                  <motion.span
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={MOTION_VIEWPORT}
                    transition={{
                      duration: MOTION_DURATION.slow,
                      delay: 0.12 + idx * 0.08,
                      ease: MOTION_EASE,
                    }}
                    className="bg-klyva-bar ml-3 h-[2px] flex-1 origin-left opacity-25"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0b1220]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
