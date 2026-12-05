"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Lock, Monitor, Smartphone } from "lucide-react";
import type { ClientProject } from "@/data/projects";
import { MOTION_EASE } from "@/lib/motion";
import { ImageReveal, Reveal } from "./motion";

interface ProjectPreviewProps {
  project: ClientProject;
  priority?: boolean;
  reverse?: boolean;
}

export function ProjectPreview({
  project,
  priority = false,
  reverse = false,
}: ProjectPreviewProps) {
  const [desktopView, setDesktopView] = useState<"hero" | "inner">("hero");
  const activeDesktopSrc =
    desktopView === "hero" ? project.desktopImage : project.secondaryDesktopImage;

  return (
    <div className="w-full">
      {/* Subtle view switcher above browser frame */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          className="inline-flex items-center rounded-full border border-slate-200/90 bg-white p-1 shadow-2xs"
          role="group"
          aria-label={`${project.name} desktop preview view`}
        >
          <button
            type="button"
            onClick={() => setDesktopView("hero")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
              desktopView === "hero"
                ? "bg-[#0b1220] text-white"
                : "text-slate-600 hover:text-[#0b1220]"
            }`}
          >
            <Monitor className="h-3 w-3" />
            Landing View
          </button>
          <button
            type="button"
            onClick={() => setDesktopView("inner")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
              desktopView === "inner"
                ? "bg-[#0b1220] text-white"
                : "text-slate-600 hover:text-[#0b1220]"
            }`}
          >
            Inner Section
          </button>
        </div>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-slate-500 transition hover:text-blue-600"
        >
          <span>{project.displayUrl}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Multi-device stage */}
      <div
        className={`relative ${
          reverse ? "md:pl-10 lg:pl-14" : "md:pr-10 lg:pr-14"
        } md:pb-8`}
      >
        {/* Desktop Browser Mockup with clip-path curtain reveal */}
        <ImageReveal direction="up" delay={0.04} rounded="16px">
          <div className="group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-20px_rgba(11,18,32,0.14)] transition-shadow duration-300 hover:shadow-[0_28px_70px_-18px_rgba(11,18,32,0.2)]">
            {/* Browser Chrome */}
            <div className="flex h-9 items-center justify-between border-b border-slate-200/80 bg-slate-50/90 px-3.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              </div>
              <div className="flex max-w-[68%] items-center gap-1.5 rounded-md border border-slate-200/80 bg-white px-2.5 py-0.5 text-[10.5px] text-slate-500">
                <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-600" />
                <span className="truncate font-mono">{project.displayUrl}</span>
              </div>
              <div className="w-8" aria-hidden="true" />
            </div>

            {/* Desktop Screenshot */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <motion.div
                key={activeDesktopSrc}
                initial={{ opacity: 0.55, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: MOTION_EASE }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeDesktopSrc}
                  alt={`${project.name} desktop website preview`}
                  fill
                  loading="eager"
                  priority={priority}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 58vw, 680px"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </motion.div>
            </div>
          </div>
        </ImageReveal>

        {/* Desktop/Tablet Floating Realistic Smartphone Mockup */}
        <Reveal
          delay={0.18}
          y={24}
          scale={0.96}
          className={`hidden md:block md:absolute md:bottom-0 ${
            reverse ? "md:left-0" : "md:right-0"
          } z-10 w-[148px] lg:w-[172px]`}
        >
          <div className="rounded-[28px] border-[5px] border-[#0f172a] bg-[#0f172a] p-1 shadow-[0_24px_48px_-12px_rgba(11,18,32,0.32)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-1.5">
            <div className="relative overflow-hidden rounded-[21px] bg-white">
              {/* Dynamic Island */}
              <div
                className="pointer-events-none absolute top-1.5 left-1/2 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-[#0f172a]"
                aria-hidden="true"
              />
              <div className="relative aspect-[390/844] w-full">
                <Image
                  src={project.mobileImage}
                  alt={`${project.name} mobile website preview`}
                  fill
                  loading="eager"
                  sizes="180px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile-Optimized Dedicated Smartphone Showcase (visible on < md) */}
        <Reveal
          delay={0.12}
          y={18}
          className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 md:hidden"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
              <Smartphone className="h-3.5 w-3.5 text-blue-600" />
              Mobile Experience Preview
            </span>
            <span className="font-mono text-[10px] text-slate-500">390px Responsive</span>
          </div>
          <div className="mx-auto w-[184px]">
            <div className="rounded-[28px] border-[5px] border-[#0f172a] bg-[#0f172a] p-1 shadow-xl">
              <div className="relative overflow-hidden rounded-[21px] bg-white">
                <div
                  className="pointer-events-none absolute top-1.5 left-1/2 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-[#0f172a]"
                  aria-hidden="true"
                />
                <div className="relative aspect-[390/844] w-full">
                  <Image
                    src={project.mobileImage}
                    alt={`${project.name} mobile website preview`}
                    fill
                    loading="eager"
                    sizes="190px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
