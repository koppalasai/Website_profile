"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  MonitorSmartphone,
  Palette,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { CAPABILITIES, type CapabilityItem } from "@/data/company";

function CapabilityIcon({ icon }: { icon: CapabilityItem["icon"] }) {
  const cls = "h-5 w-5 text-blue-600";
  switch (icon) {
    case "globe":
      return <Globe className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "smartphone-monitor":
      return <MonitorSmartphone className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
  }
}

export function CapabilitySection() {
  return (
    <section
      id="capabilities"
      className="border-t border-slate-200/70 bg-white py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <span className="bg-klyva-bar h-1.5 w-6 rounded-full" aria-hidden="true" />
              <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
                Our Capabilities
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl">
              Engineering &amp; Design{" "}
              <span className="text-klyva-gradient">Built for Modern Businesses.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Focused technical execution from brand interfaces to full-stack digital
            products and intelligent workflows.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group rounded-2xl border border-slate-200/85 bg-[#fafbfc] p-6 transition duration-200 hover:border-slate-300 hover:bg-white hover:shadow-[0_14px_34px_-18px_rgba(11,18,32,0.12)]"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/70 transition group-hover:bg-blue-50">
                <CapabilityIcon icon={cap.icon} />
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0b1220]">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {cap.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
