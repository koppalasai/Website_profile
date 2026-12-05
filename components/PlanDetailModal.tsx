"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  MessageCircle,
  ShieldCheck,
  X,
} from "lucide-react";
import type { PricingPlan } from "@/data/pricing";
import { buildWhatsAppUrl } from "@/data/company";

interface PlanDetailModalProps {
  plan: PricingPlan | null;
  onClose: () => void;
  onRequestQuotation: (plan: PricingPlan) => void;
}

export function PlanDetailModal({
  plan,
  onClose,
  onRequestQuotation,
}: PlanDetailModalProps) {
  useEffect(() => {
    if (!plan) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [plan, onClose]);

  return (
    <AnimatePresence>
      {plan && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-blue-600">
                    PLAN {plan.number}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      plan.recommended
                        ? "bg-blue-600 text-white"
                        : plan.distinctDark
                          ? "bg-[#0b1220] text-white"
                          : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {plan.tierLabel}
                  </span>
                </div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3
                    id="plan-modal-title"
                    className="text-xl font-bold tracking-tight text-[#0b1220] sm:text-2xl"
                  >
                    {plan.name}
                  </h3>
                  <span className="font-mono text-lg font-bold text-blue-600 sm:text-xl">
                    {plan.monthlyFee}
                    <span className="text-xs font-medium text-slate-500"> / month</span>
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  {plan.bestFor}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close plan details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-[#0b1220]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Summary Strip */}
              <div className="grid gap-3 rounded-2xl border border-slate-200/90 bg-slate-50 p-4 sm:grid-cols-4">
                <div>
                  <span className="block font-mono text-[10.5px] font-semibold tracking-wider text-slate-500 uppercase">
                    Upfront Dev Fee
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-[#0b1220]">
                    ₹0 (Waived*)
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10.5px] font-semibold tracking-wider text-slate-500 uppercase">
                    18-Month Total
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-[#0b1220]">
                    {plan.commitmentTotal}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10.5px] font-semibold tracking-wider text-slate-500 uppercase">
                    Update Quota
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-[#0b1220]">
                    {plan.updateQuota}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10.5px] font-semibold tracking-wider text-slate-500 uppercase">
                    Support SLA
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-blue-700">
                    {plan.supportSla}
                  </span>
                </div>
              </div>

              {/* Website Features & Monthly Maintenance Split */}
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/80 bg-[#fafbfc] p-5">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-blue-600" />
                    <h4 className="text-xs font-bold tracking-wider text-[#0b1220] uppercase">
                      Website Features Included
                    </h4>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    Planning limit: {plan.pagesLimit}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {plan.websiteFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#fafbfc] p-5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <h4 className="text-xs font-bold tracking-wider text-[#0b1220] uppercase">
                      Monthly Maintenance &amp; Care
                    </h4>
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {plan.backupFrequency
                      ? `${plan.backupFrequency} • ${plan.supportSla}`
                      : plan.supportSla}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {plan.monthlyMaintenance.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {(plan.suggestedType || plan.scopeNote) && (
                <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
                  {plan.suggestedType && (
                    <p>
                      <span className="font-semibold">Suggested website type:</span>{" "}
                      {plan.suggestedType}
                    </p>
                  )}
                  {plan.scopeNote && (
                    <p className={plan.suggestedType ? "mt-1" : ""}>
                      <span className="font-semibold">Scope note:</span>{" "}
                      {plan.scopeNote}
                    </p>
                  )}
                </div>
              )}

              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                *Development charges waived subject to a minimum 18-month maintenance
                contract. Monthly fees exclude applicable GST, yearly domain
                registration, hosting services, and third-party subscriptions.
              </p>
            </div>

            {/* Footer CTAs */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <a
                href={buildWhatsAppUrl(
                  `Hello KLYVA Technologies, I am interested in the ${plan.name} (${plan.monthlyFee}/month, 18-month maintenance plan). Please share quotation details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                Enquire on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => onRequestQuotation(plan)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-6 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Get a Quotation
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
