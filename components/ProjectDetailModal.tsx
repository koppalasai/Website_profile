"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  MessageCircle,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { ClientProject } from "@/data/projects";
import { buildWhatsAppUrl } from "@/data/company";

interface ProjectDetailModalProps {
  project: ClientProject | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [tabSelection, setTabSelection] = useState<{
    projectId: string;
    tab: "desktop" | "inner" | "mobile";
  } | null>(null);

  const activeTab =
    project && tabSelection?.projectId === project.id
      ? tabSelection.tab
      : "desktop";

  const setActiveTab = (tab: "desktop" | "inner" | "mobile") => {
    if (project) {
      setTabSelection({ projectId: project.id, tab });
    }
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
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
                  <span className="font-mono text-xs font-semibold text-blue-600">
                    PROJECT {project.number}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {project.category}
                  </span>
                  <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-semibold text-blue-700">
                    {project.pricingTier.planName} • {project.pricingTier.monthlyFee}/mo
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-xl font-bold tracking-tight text-[#0b1220] sm:text-2xl"
                >
                  {project.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-[#0b1220]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Device Preview Switcher */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab("desktop")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeTab === "desktop"
                        ? "bg-[#0b1220] text-white"
                        : "text-slate-600 hover:text-[#0b1220]"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                    Desktop Hero
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inner")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeTab === "inner"
                        ? "bg-[#0b1220] text-white"
                        : "text-slate-600 hover:text-[#0b1220]"
                    }`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Inner Section
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("mobile")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      activeTab === "mobile"
                        ? "bg-[#0b1220] text-white"
                        : "text-slate-600 hover:text-[#0b1220]"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                    Mobile View
                  </button>
                </div>

                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-600 hover:underline"
                >
                  <Lock className="h-3 w-3" />
                  {project.displayUrl}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Preview Stage */}
              <div className="rounded-2xl border border-slate-200/90 bg-slate-50 p-3 sm:p-5">
                {activeTab === "mobile" ? (
                  <div className="mx-auto w-[210px] sm:w-[230px]">
                    <div className="rounded-[32px] border-[6px] border-[#0f172a] bg-[#0f172a] p-1 shadow-xl">
                      <div className="relative overflow-hidden rounded-[24px] bg-white">
                        <div className="pointer-events-none absolute top-1.5 left-1/2 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-[#0f172a]" />
                        <div className="relative aspect-[390/844] w-full">
                          <Image
                            src={project.mobileImage}
                            alt={`${project.name} mobile view`}
                            fill
                            sizes="240px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={
                          activeTab === "desktop"
                            ? project.desktopImage
                            : project.secondaryDesktopImage
                        }
                        alt={`${project.name} desktop preview`}
                        fill
                        sizes="(max-width: 1024px) 92vw, 820px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Project Brief & Observations */}
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Project Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {project.siteObservations.brandFocus}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {project.siteObservations.userExperience}
                  </p>

                  <h4 className="mt-5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Delivered Scope
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.scope.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-bold tracking-wider text-blue-700 uppercase">
                        Equivalent KLYVA Maintenance Plan
                      </span>
                      <span className="font-mono text-xs font-bold text-[#0b1220]">
                        {project.pricingTier.monthlyFee}/mo • ₹0 Upfront Dev*
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      <strong className="text-[#0b1220]">
                        {project.pricingTier.planName}
                      </strong>{" "}
                      (18-month commitment: {project.pricingTier.commitmentTotal}) —{" "}
                      {project.pricingTier.rationale}
                    </p>
                    <a
                      href="#pricing"
                      onClick={onClose}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                    >
                      Compare All Maintenance Plans &amp; Commercial Terms →
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    Implemented Sections &amp; Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2.5">
                    {project.siteObservations.keySections.map((section) => (
                      <li
                        key={section}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                        <span>{section}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <a
                href={buildWhatsAppUrl(
                  `Hello KLYVA Technologies, I saw "${project.name}" in your portfolio and would like to build a similar website.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                <MessageCircle className="h-4 w-4 text-emerald-600" />
                Discuss a Similar Project
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-6 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Visit Live Website
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
