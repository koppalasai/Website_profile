"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/company";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2">
            <span className="bg-klyva-bar h-1.5 w-6 rounded-full" aria-hidden="true" />
            <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
              Our Development Approach
            </span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl">
            From Strategy to{" "}
            <span className="text-klyva-gradient">Reliable Launch.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            A clear, collaborative four-stage engineering workflow designed for
            predictable quality and lasting performance.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative rounded-2xl border border-slate-200/85 bg-[#fafbfc] p-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-klyva-gradient font-mono text-sm font-bold tracking-wider">
                  {item.step}
                </span>
                <span className="bg-klyva-bar ml-3 h-[2px] flex-1 opacity-25" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0b1220]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
