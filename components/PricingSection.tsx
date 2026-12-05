"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  FileEdit,
  Gauge,
  Headset,
  Info,
  Layers,
  ListChecks,
  Minus,
  Shield,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  COMMERCIAL_TERMS,
  COMPARISON_ROWS,
  COMPLIMENTARY_DEVELOPMENT_INCLUSIONS,
  MAINTENANCE_EXCLUSIONS,
  MAINTENANCE_PILLARS,
  MINOR_UPDATE_DEFINITION,
  PRICING_OVERVIEW,
  PRICING_PLANS,
  type MaintenancePillar,
  type PricingPlan,
} from "@/data/pricing";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { PlanDetailModal } from "./PlanDetailModal";
import { Reveal, StaggerContainer, StaggerItem, TextReveal } from "./motion";

interface PricingSectionProps {
  onSelectPlanForQuote: (plan: PricingPlan) => void;
}

type DetailTab = "comparison" | "maintenance" | "commercial";

function PillarIcon({
  icon,
}: {
  icon: MaintenancePillar["icon"];
}) {
  const cls = "h-5 w-5 text-blue-600";
  switch (icon) {
    case "shield":
      return <Shield className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "gauge":
      return <Gauge className={cls} />;
    case "file-edit":
      return <FileEdit className={cls} />;
    case "check-square":
      return <ListChecks className={cls} />;
    case "headset":
      return <Headset className={cls} />;
  }
}

function MatrixCell({ value, highlight }: { value: string; highlight?: boolean }) {
  if (value === "✓") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (value === "—") {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center text-slate-300">
        <Minus className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span
      className={`text-xs font-medium ${
        highlight ? "font-semibold text-blue-700" : "text-slate-700"
      }`}
    >
      {value}
    </span>
  );
}

export function PricingSection({ onSelectPlanForQuote }: PricingSectionProps) {
  const [showAllPlans, setShowAllPlans] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>("comparison");
  const [selectedPlanForModal, setSelectedPlanForModal] =
    useState<PricingPlan | null>(null);

  const visiblePlans = showAllPlans
    ? PRICING_PLANS
    : PRICING_PLANS.filter((plan) => plan.spotlight);

  const handleQuotationClick = (plan: PricingPlan) => {
    setSelectedPlanForModal(null);
    onSelectPlanForQuote(plan);
    window.setTimeout(() => {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <section
      id="pricing"
      className="border-t border-slate-200/70 bg-[#fafbfc] py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Reveal y={10} className="inline-flex items-center gap-2">
              <span
                className="bg-klyva-bar h-1.5 w-6 rounded-full"
                aria-hidden="true"
              />
              <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
                {PRICING_OVERVIEW.eyebrow}
              </span>
            </Reveal>

            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl lg:text-[2.65rem]">
              <TextReveal text={PRICING_OVERVIEW.titleLine1} mode="words" />{" "}
              <TextReveal
                text={PRICING_OVERVIEW.titleLine2}
                mode="words"
                delay={0.14}
                wordClassName="text-klyva-gradient"
              />
            </h2>

            <Reveal delay={0.14} y={14}>
              <p className="mt-3 text-sm font-semibold text-[#0b1220] sm:text-base">
                {PRICING_OVERVIEW.positioning}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {PRICING_OVERVIEW.description}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.16} y={10} className="shrink-0 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setShowAllPlans((prev) => !prev)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-[#0b1220] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50 sm:text-sm"
            >
              <Layers className="h-4 w-4 text-blue-600" />
              {showAllPlans
                ? "Show Highlighted 3 Plans"
                : "View All 6 Plans (₹3K – ₹20K)"}
              {showAllPlans ? (
                <ChevronUp className="h-4 w-4 text-slate-500" />
              ) : (
                <ChevronDown className="h-4 w-4 text-slate-500" />
              )}
            </button>
          </Reveal>
        </div>

        {/* 3 Model Key Highlights */}
        <StaggerContainer
          stagger={MOTION_STAGGER.tight}
          className="mt-8 grid gap-4 sm:grid-cols-3"
        >
          {PRICING_OVERVIEW.highlights.map((item) => (
            <StaggerItem key={item.label} y={16}>
              <div className="h-full rounded-2xl border border-slate-200/85 bg-white p-5">
                <p className="text-klyva-gradient text-2xl font-bold tracking-tight sm:text-[1.65rem]">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0b1220]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">
                  {item.note}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Pricing Cards Grid — 3 Spotlighted by default, expandable to all 6 */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-500">
            {showAllPlans
              ? "Showing all 6 Website Development & Maintenance Plans"
              : "Spotlighting 3 core plans (Starter, Recommended Business & E-Commerce) — click below to compare all 6 tiers."}
          </p>
          <span className="font-mono text-[11px] font-semibold text-slate-500">
            *18-month contract • Excl. GST, domain &amp; hosting
          </span>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visiblePlans.map((plan) => {
            const isDark = Boolean(plan.distinctDark);
            const isRecommended = Boolean(plan.recommended);

            return (
              <motion.article
                key={plan.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: MOTION_EASE }}
                className={`relative flex h-full flex-col justify-between rounded-3xl border p-6 transition duration-200 sm:p-7 ${
                  isDark
                    ? "border-slate-800 bg-[#0b1220] text-white shadow-[0_24px_50px_-24px_rgba(11,18,32,0.55)]"
                    : isRecommended
                      ? "border-blue-500/70 bg-white shadow-[0_24px_54px_-22px_rgba(37,99,235,0.22)] ring-1 ring-blue-500/20"
                      : "border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-[0_18px_40px_-24px_rgba(11,18,32,0.14)]"
                }`}
              >
                <div>
                  {/* Card Top Header */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isDark ? "text-klyva-gradient-light" : "text-klyva-gradient"
                      }`}
                    >
                      {plan.number}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        isRecommended
                          ? "bg-blue-600 text-white"
                          : isDark
                            ? "bg-blue-500/20 text-blue-300"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {isRecommended && <Sparkles className="h-3 w-3" />}
                      {plan.tierLabel}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 text-xl font-bold tracking-tight ${
                      isDark ? "text-white" : "text-[#0b1220]"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1.5 min-h-[2.6rem] text-xs leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    <span className="font-semibold">Best for:</span> {plan.bestFor}
                  </p>

                  {/* Pricing Readout */}
                  <div
                    className={`mt-5 rounded-2xl border p-4 ${
                      isDark
                        ? "border-slate-800 bg-slate-900/80"
                        : isRecommended
                          ? "border-blue-100 bg-blue-50/50"
                          : "border-slate-200/75 bg-[#fafbfc]"
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-3xl font-bold tracking-tight ${
                          isDark ? "text-white" : "text-[#0b1220]"
                        }`}
                      >
                        {plan.monthlyFee}
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        / month
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                      <span
                        className={`font-semibold ${
                          isDark ? "text-emerald-400" : "text-emerald-700"
                        }`}
                      >
                        ₹0 Upfront Dev Fee*
                      </span>
                      <span className={isDark ? "text-slate-400" : "text-slate-500"}>
                        18-mo total:{" "}
                        <strong className={isDark ? "text-white" : "text-[#0b1220]"}>
                          {plan.commitmentTotal}
                        </strong>
                      </span>
                    </div>
                  </div>

                  {/* Quick Spec Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                        isDark
                          ? "border border-slate-800 bg-slate-900 text-slate-300"
                          : "border border-slate-200/80 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {plan.pagesLimit}
                    </span>
                    <span
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium ${
                        isDark
                          ? "border border-slate-800 bg-slate-900 text-slate-300"
                          : "border border-slate-200/80 bg-slate-50 text-slate-700"
                      }`}
                    >
                      {plan.updateQuota}
                    </span>
                  </div>

                  {/* Website Features & Maintenance Preview */}
                  <div className="mt-5 space-y-4">
                    <div>
                      <p
                        className={`font-mono text-[10.5px] font-bold tracking-wider uppercase ${
                          isDark ? "text-blue-300" : "text-blue-700"
                        }`}
                      >
                        Website Features
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {plan.cardHighlights.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-xs leading-relaxed ${
                              isDark ? "text-slate-300" : "text-slate-600"
                            }`}
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isDark ? "text-blue-400" : "text-blue-600"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p
                        className={`font-mono text-[10.5px] font-bold tracking-wider uppercase ${
                          isDark ? "text-emerald-400" : "text-emerald-700"
                        }`}
                      >
                        Monthly Maintenance
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {plan.maintenanceHighlights.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2 text-xs leading-relaxed ${
                              isDark ? "text-slate-300" : "text-slate-600"
                            }`}
                          >
                            <ShieldCheck
                              className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                                isDark ? "text-emerald-400" : "text-emerald-600"
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Card CTAs */}
                <div
                  className={`mt-6 border-t pt-5 ${
                    isDark ? "border-slate-800" : "border-slate-100"
                  }`}
                >
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setSelectedPlanForModal(plan)}
                      className={`inline-flex min-h-10 flex-1 items-center justify-center whitespace-nowrap rounded-full border px-4 text-xs font-semibold transition ${
                        isDark
                          ? "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600 hover:bg-slate-800"
                          : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      View Full Features
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuotationClick(plan)}
                      className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition ${
                        isDark
                          ? "bg-blue-600 text-white hover:bg-blue-500"
                          : isRecommended
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-[#0b1220] text-white hover:bg-blue-600"
                      }`}
                    >
                      Get a Quotation
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Toggle when collapsed/expanded for easy thumb access */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAllPlans((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-[#0b1220]"
          >
            {showAllPlans ? (
              <>
                Show Highlighted 3 Core Plans
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                Compare All 6 Plans (Including Essential ₹5K, Professional ₹10K &amp; Premium ₹15K)
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        {/* Detailed Bifurcation Panel (Feature Comparison / Maintenance Scope / Commercial Terms) */}
        <div className="mt-14 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-26px_rgba(11,18,32,0.08)] sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-center">
            <div>
              <span className="font-mono text-xs font-bold tracking-[0.14em] text-blue-600 uppercase">
                Complete Plan &amp; Commercial Breakdown
              </span>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-[#0b1220] sm:text-2xl">
                Transparent Comparison, Maintenance Scope &amp; Terms
              </h3>
            </div>

            {/* Switchable Tabs */}
            <div
              className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 lg:shrink-0 lg:flex-nowrap"
              role="tablist"
              aria-label="Pricing and commercial details"
            >
              {(
                [
                  { id: "comparison", label: "Package Comparison" },
                  { id: "maintenance", label: "Maintenance Scope" },
                  { id: "commercial", label: "Commercial Terms" },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-xl px-3.5 py-2 whitespace-nowrap text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? "bg-[#0b1220] text-white shadow-2xs"
                        : "text-slate-600 hover:bg-white hover:text-[#0b1220]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content 1: Feature Comparison Matrix */}
          {activeTab === "comparison" && (
            <div className="mt-6">
              <p className="text-sm text-slate-600">
                Packages scale across UI/UX sophistication, functionality, content
                management, security, performance optimization, and priority support SLAs.
              </p>

              <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200/90">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/90">
                      <th className="sticky left-0 z-10 bg-slate-50/95 px-4 py-3.5 text-xs font-bold tracking-wider text-[#0b1220] uppercase">
                        Feature / Scope
                      </th>
                      <th className="px-3 py-3.5 text-center text-xs font-bold text-[#0b1220]">
                        Starter
                        <span className="mt-0.5 block font-mono text-[11px] font-semibold text-slate-500">
                          ₹3K/mo
                        </span>
                      </th>
                      <th className="px-3 py-3.5 text-center text-xs font-bold text-[#0b1220]">
                        Essential
                        <span className="mt-0.5 block font-mono text-[11px] font-semibold text-slate-500">
                          ₹5K/mo
                        </span>
                      </th>
                      <th className="bg-blue-50/80 px-3 py-3.5 text-center text-xs font-bold text-blue-700">
                        Business ★
                        <span className="mt-0.5 block font-mono text-[11px] font-semibold text-blue-600">
                          ₹7K/mo
                        </span>
                      </th>
                      <th className="px-3 py-3.5 text-center text-xs font-bold text-[#0b1220]">
                        Professional
                        <span className="mt-0.5 block font-mono text-[11px] font-semibold text-slate-500">
                          ₹10K/mo
                        </span>
                      </th>
                      <th className="px-3 py-3.5 text-center text-xs font-bold text-[#0b1220]">
                        Premium
                        <span className="mt-0.5 block font-mono text-[11px] font-semibold text-slate-500">
                          ₹15K/mo
                        </span>
                      </th>
                      <th className="bg-[#0b1220] px-3 py-3.5 text-center text-xs font-bold text-white">
                        E-Commerce
                        <span className="mt-0.5 block font-mono text-[11px] font-semibold text-blue-300">
                          ₹20K/mo
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.feature}
                        className="transition-colors hover:bg-slate-50/60"
                      >
                        <td className="sticky left-0 z-10 bg-white px-4 py-3 text-xs font-semibold text-[#0b1220] sm:text-[13px]">
                          {row.feature}
                        </td>
                        <td className="px-3 py-3 text-center">
                          <MatrixCell value={row.starter} />
                        </td>
                        <td className="px-3 py-3 text-center">
                          <MatrixCell value={row.essential} />
                        </td>
                        <td className="bg-blue-50/35 px-3 py-3 text-center">
                          <MatrixCell value={row.business} highlight />
                        </td>
                        <td className="px-3 py-3 text-center">
                          <MatrixCell value={row.professional} />
                        </td>
                        <td className="px-3 py-3 text-center">
                          <MatrixCell value={row.premium} />
                        </td>
                        <td className="bg-slate-900/[0.03] px-3 py-3 text-center">
                          <MatrixCell value={row.ecommerce} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <p>
                  Optional features outside the defined package require a separate
                  quotation. Page counts are planning limits, not unlimited content
                  uploads. {PRICING_OVERVIEW.pricingFootnote}
                </p>
              </div>
            </div>
          )}

          {/* Tab Content 2: 6 Maintenance Service Pillars */}
          {activeTab === "maintenance" && (
            <div className="mt-6">
              <p className="text-sm text-slate-600">
                Monthly maintenance is ongoing engineering care — keeping your website
                secure, backed up, fast, accurate, and continuously supported.
              </p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {MAINTENANCE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="rounded-2xl border border-slate-200/85 bg-[#fafbfc] p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-100 bg-blue-50/80">
                      <PillarIcon icon={pillar.icon} />
                    </div>
                    <h4 className="mt-4 text-base font-bold text-[#0b1220]">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <span className="font-semibold text-[#0b1220]">
                  Minor Content-Change Quota Clarification:
                </span>{" "}
                {MINOR_UPDATE_DEFINITION}
              </div>
            </div>
          )}

          {/* Tab Content 3: Commercial Terms, Inclusions & Exclusions */}
          {activeTab === "commercial" && (
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Left: Commercial Terms Table */}
              <div className="lg:col-span-6">
                <h4 className="text-sm font-bold tracking-wider text-[#0b1220] uppercase">
                  Commercial Terms &amp; Conditions
                </h4>
                <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/90">
                  <table className="w-full border-collapse text-left">
                    <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                      {COMMERCIAL_TERMS.map((row) => (
                        <tr key={row.item} className="bg-white">
                          <th
                            scope="row"
                            className="w-[42%] bg-slate-50/80 px-4 py-3 font-semibold text-[#0b1220]"
                          >
                            {row.item}
                          </th>
                          <td className="px-4 py-3 text-slate-700">{row.term}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 18-Month Financial Commitment Transparency */}
                <h4 className="mt-6 text-sm font-bold tracking-wider text-[#0b1220] uppercase">
                  18-Month Financial Commitment Summary
                </h4>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {PRICING_PLANS.map((plan) => (
                    <div
                      key={plan.id}
                      className="rounded-xl border border-slate-200/90 bg-[#fafbfc] p-3"
                    >
                      <p className="text-xs font-bold text-[#0b1220]">{plan.name}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                        {plan.monthlyFee}/mo × 18
                      </p>
                      <p className="mt-1 font-mono text-sm font-bold text-blue-700">
                        {plan.commitmentTotal}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  Domain, hosting, third-party services and applicable taxes (GST)
                  are additional.
                </p>
              </div>

              {/* Right: Complimentary Dev Inclusions vs Exclusions */}
              <div className="space-y-5 lg:col-span-6">
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/35 p-5">
                  <h4 className="text-sm font-bold text-[#0b1220]">
                    Included in Complimentary Website Development
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {COMPLIMENTARY_DEVELOPMENT_INCLUSIONS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-[#fafbfc] p-5">
                  <h4 className="text-sm font-bold text-[#0b1220]">
                    Not Included in Monthly Maintenance
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {MAINTENANCE_EXCLUSIONS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm"
                      >
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Plan Full Features Modal */}
      <PlanDetailModal
        plan={selectedPlanForModal}
        onClose={() => setSelectedPlanForModal(null)}
        onRequestQuotation={handleQuotationClick}
      />
    </section>
  );
}
