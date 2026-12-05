"use client";

import React from "react";
import { ArrowUpRight, Share2 } from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";
import { KlyvaLogo } from "./KlyvaLogo";
import { Reveal } from "./motion";

interface FooterProps {
  onOpenShare: () => void;
}

const FOOTER_NAV = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Footer({ onOpenShare }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/80 bg-[#fafbfc]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <Reveal y={16} className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <KlyvaLogo showPositioning size="footer" />
            <p className="mt-3 max-w-sm text-sm text-slate-600">
              {COMPANY_CONFIG.portfolioHeadline}
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-slate-600"
            aria-label="Footer navigation"
          >
            {FOOTER_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1 transition hover:text-[#0b1220]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 py-1 font-semibold text-blue-600 transition hover:text-blue-700"
            >
              <Share2 className="h-3.5 w-3.5" />
              Share Portfolio
            </button>
          </nav>
        </Reveal>

        <Reveal
          delay={0.1}
          y={12}
          className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-100 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              &copy; 2026 {COMPANY_CONFIG.name}. All rights reserved.
            </span>
            <a
              href={COMPANY_CONFIG.contact.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-slate-600 hover:text-[#0b1220]"
            >
              {COMPANY_CONFIG.contact.websiteUrl.replace(/^https?:\/\//, "")}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {COMPANY_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-slate-500 transition hover:text-[#0b1220]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
