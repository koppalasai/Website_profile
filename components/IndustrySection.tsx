"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Compass, GraduationCap, HeartPulse, ShoppingBag, Utensils } from "lucide-react";
import { INDUSTRIES } from "@/data/company";

function IndustryIcon({ id }: { id: string }) {
  const cls = "h-5 w-5 text-slate-700";
  switch (id) {
    case "business-enterprise":
      return <Building2 className={cls} />;
    case "interior-design":
      return <Compass className={cls} />;
    case "food-restaurant":
      return <Utensils className={cls} />;
    case "retail-ecommerce":
      return <ShoppingBag className={cls} />;
    case "healthcare":
      return <HeartPulse className={cls} />;
    default:
      return <GraduationCap className={cls} />;
  }
}

export function IndustrySection() {
  return (
    <section
      id="industries"
      className="border-t border-slate-200/70 bg-[#fafbfc] py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <span className="bg-klyva-bar h-1.5 w-6 rounded-full" aria-hidden="true" />
              <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
                Industries We Work With
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl">
              Tailored Digital Craft{" "}
              <span className="text-klyva-gradient">Across Sectors.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Live client launches are represented in our portfolio above, alongside
            dedicated solution domains ready for new engagements.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {INDUSTRIES.map((industry, idx) => {
            const hasPortfolio = industry.status === "portfolio" && industry.portfolioProjectId;
            return (
              <motion.div
                key={industry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-6 transition hover:border-slate-300 hover:shadow-[0_14px_34px_-18px_rgba(11,18,32,0.1)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50">
                      <IndustryIcon id={industry.id} />
                    </div>
                    {hasPortfolio ? (
                      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                        Live Portfolio Work
                      </span>
                    ) : (
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                        Solution Domain
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-[#0b1220]">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {industry.description}
                  </p>
                </div>

                {hasPortfolio && (
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <a
                      href={`#project-${industry.portfolioProjectId}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      <span>{industry.portfolioProjectLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
