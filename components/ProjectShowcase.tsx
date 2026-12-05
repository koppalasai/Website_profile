"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye } from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { CLIENT_PROJECTS, type ClientProject } from "@/data/projects";
import { ProjectPreview } from "./ProjectPreview";
import { ProjectDetailModal } from "./ProjectDetailModal";

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<ClientProject | null>(null);

  return (
    <section id="projects" className="bg-[#fafbfc] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2">
            <span className="bg-klyva-bar h-1.5 w-6 rounded-full" aria-hidden="true" />
            <span className="text-klyva-gradient font-mono text-xs font-bold tracking-[0.16em] uppercase">
              Selected Client Portfolio
            </span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[#0b1220] sm:text-4xl lg:text-[2.65rem]">
            Turning Ideas Into{" "}
            <span className="text-klyva-gradient">Digital Experiences.</span>
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {COMPANY_CONFIG.portfolioSubheadline}
          </p>
        </div>

        {/* Alternating Case-Study Showcase */}
        <div className="mt-12 space-y-16 sm:mt-16 sm:space-y-24 lg:space-y-28">
          {CLIENT_PROJECTS.map((project, index) => {
            const isReversed = index % 2 === 1;
            return (
              <motion.article
                key={project.id}
                id={`project-${project.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-slate-200 bg-white px-2.5 font-mono text-xs font-bold">
                      <span className="text-klyva-gradient">{project.number}</span>
                    </span>
                    <span className="rounded-full border border-slate-200/80 bg-white px-3 py-1 text-xs font-semibold text-[#0b1220]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#0b1220] sm:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-2 font-medium text-slate-800">{project.tagline}</p>

                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {project.shortDescription}
                  </p>

                  {/* Factual Deliverables */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.scope.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200/90 bg-white px-2.5 py-1 text-xs font-medium text-slate-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-5.5 text-sm font-semibold text-white transition hover:bg-blue-600"
                    >
                      Visit Live Website
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#0b1220] transition hover:border-slate-300 hover:bg-slate-50"
                    >
                      <Eye className="h-4 w-4 text-slate-500" />
                      View Project Details
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Details Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
