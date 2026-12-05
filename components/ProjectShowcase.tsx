"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, Eye, Layers } from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { CLIENT_PROJECTS, type ClientProject } from "@/data/projects";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { ProjectPreview } from "./ProjectPreview";
import { ProjectDetailModal } from "./ProjectDetailModal";
import { Reveal, StaggerContainer, StaggerItem, TextReveal } from "./motion";

interface ProjectShowcaseProps {
  showAll: boolean;
  onToggleShowAll: (next: boolean) => void;
}

export function ProjectShowcase({
  showAll,
  onToggleShowAll,
}: ProjectShowcaseProps) {
  const [selectedProject, setSelectedProject] = useState<ClientProject | null>(
    null
  );

  const featuredProjects = CLIENT_PROJECTS.filter((p) => p.featured !== false);
  const additionalProjects = CLIENT_PROJECTS.filter((p) => p.featured === false);
  const visibleProjects = showAll ? CLIENT_PROJECTS : featuredProjects;

  const handleRevealProject = (projectId: string) => {
    onToggleShowAll(true);
    window.setTimeout(() => {
      document
        .getElementById(`project-${projectId}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  };

  const handleCollapse = () => {
    onToggleShowAll(false);
    window.setTimeout(() => {
      document
        .getElementById("more-projects-bar")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 80);
  };

  return (
    <section id="projects" className="bg-[#fafbfc] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <Reveal y={10} className="inline-flex items-center gap-2">
              <span
                className="bg-klyva-bar h-1.5 w-6 rounded-full"
                aria-hidden="true"
              />
              <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
                Selected Client Portfolio
              </span>
            </Reveal>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl lg:text-[2.65rem]">
              <TextReveal text="Turning Ideas Into" mode="words" />{" "}
              <TextReveal
                text="Digital Experiences."
                mode="words"
                delay={0.16}
                wordClassName="text-klyva-gradient"
              />
            </h2>
            <Reveal delay={0.18} y={14}>
              <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
                {COMPANY_CONFIG.portfolioSubheadline}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={10} className="flex items-center gap-2 self-start lg:self-end">
            <span className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-slate-600">
              Showing {visibleProjects.length} of {CLIENT_PROJECTS.length} Projects
            </span>
          </Reveal>
        </div>

        {/* Alternating Case-Study Showcase */}
        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24 lg:space-y-28">
          <AnimatePresence initial={false}>
            {visibleProjects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <motion.article
                  key={project.id}
                  id={`project-${project.id}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, ease: MOTION_EASE }}
                  className="grid items-center gap-8 border-t border-slate-200/80 pt-10 sm:gap-10 sm:pt-14 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Project Visual Preview */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ProjectPreview
                      project={project}
                      priority={index === 0}
                      reverse={isReversed}
                    />
                  </div>

                  {/* Editorial Details */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Reveal y={12} className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-slate-200 bg-white px-2.5 font-mono text-xs font-bold">
                        <span className="text-klyva-gradient">
                          {project.number}
                        </span>
                      </span>
                      <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-[#0b1220]">
                        {project.category}
                      </span>
                      <a
                        href="#pricing"
                        className="rounded-full border border-blue-200/80 bg-blue-50/80 px-3 py-1 font-mono text-xs font-semibold text-blue-700 transition hover:border-blue-300 hover:bg-blue-100/80"
                        title={`${project.pricingTier.planName} — ${project.pricingTier.monthlyFee}/month (18-month contract: ${project.pricingTier.commitmentTotal})`}
                      >
                        {project.pricingTier.planName} • {project.pricingTier.monthlyFee}/mo
                      </a>
                    </Reveal>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#0b1220] sm:text-3xl">
                      <TextReveal text={project.name} mode="words" delay={0.06} />
                    </h3>

                    <Reveal delay={0.12} y={12}>
                      <p className="mt-2 font-medium text-slate-800">
                        {project.tagline}
                      </p>

                      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                        {project.shortDescription}
                      </p>
                    </Reveal>

                    {/* Sequential Deliverable Pills */}
                    <StaggerContainer
                      delay={0.16}
                      stagger={MOTION_STAGGER.tight}
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {project.scope.map((item) => (
                        <StaggerItem key={item} y={10}>
                          <span className="inline-block rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-medium text-slate-600">
                            {item}
                          </span>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>

                    {/* Action Buttons */}
                    <Reveal
                      delay={0.22}
                      y={12}
                      className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
                    >
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-5.5 text-sm font-semibold text-white transition hover:bg-blue-600"
                      >
                        Visit Live Website
                        <ArrowUpRight className="h-4 w-4" />
                      </motion.a>
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#0b1220] transition hover:border-slate-300 hover:bg-slate-50"
                      >
                        <Eye className="h-4 w-4 text-slate-500" />
                        View Project Details
                      </motion.button>
                    </Reveal>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Show More / Show Less Editorial Control */}
        {additionalProjects.length > 0 && (
          <div
            id="more-projects-bar"
            className="mt-14 border-t border-slate-200/80 pt-10 sm:mt-20 sm:pt-12"
          >
            {!showAll ? (
              <Reveal
                y={20}
                className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_20px_50px_-24px_rgba(11,18,32,0.08)] sm:p-8"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div>
                    <div className="inline-flex items-center gap-2">
                      <span
                        className="bg-klyva-bar h-1.5 w-5 rounded-full"
                        aria-hidden="true"
                      />
                      <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.14em] uppercase">
                        More Completed Client Works
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-[#0b1220] sm:text-2xl">
                      Explore {additionalProjects.length} Additional Live Websites
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Click any preview below or expand all to inspect full desktop
                      and mobile showcases.
                    </p>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onToggleShowAll(true)}
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
                  >
                    <Layers className="h-4 w-4" />
                    Show More Projects (+{additionalProjects.length})
                    <ChevronDown className="h-4 w-4" />
                  </motion.button>
                </div>

                {/* Compact Thumbnail Teaser Strip for Projects 04-07 */}
                <StaggerContainer
                  stagger={MOTION_STAGGER.tight}
                  className="mt-6 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {additionalProjects.map((item) => (
                    <StaggerItem key={item.id} y={12} className="min-w-0">
                      <button
                        type="button"
                        onClick={() => handleRevealProject(item.id)}
                        className="group flex w-full min-w-0 items-center gap-3 overflow-hidden rounded-2xl border border-slate-200/85 bg-[#fafbfc] p-3 text-left transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-sm"
                      >
                        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                          <Image
                            src={item.desktopImage}
                            alt={`${item.name} preview`}
                            fill
                            loading="eager"
                            sizes="96px"
                            className="object-cover object-top transition duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <span className="text-klyva-gradient font-mono text-[10.5px] font-bold">
                            {item.number}
                          </span>
                          <p className="truncate text-sm font-bold text-[#0b1220]">
                            {item.name}
                          </p>
                          <p className="truncate text-xs text-slate-500">
                            {item.industryLabel} • {item.pricingTier.monthlyFee}/mo
                          </p>
                        </div>
                      </button>
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              </Reveal>
            ) : (
              <div className="flex flex-col items-center justify-center gap-3 text-center">
                <p className="text-xs font-medium text-slate-500">
                  Displaying all {CLIENT_PROJECTS.length} completed client projects
                </p>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCollapse}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#0b1220] shadow-2xs transition hover:border-slate-300 hover:bg-slate-50"
                >
                  Show Fewer Projects
                  <ChevronUp className="h-4 w-4 text-slate-500" />
                </motion.button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Case Study Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
