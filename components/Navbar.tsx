"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Share2, X } from "lucide-react";
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from "@/lib/motion";
import { KlyvaLogo } from "./KlyvaLogo";

interface NavbarProps {
  onOpenShare: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Industries", href: "#industries" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenShare }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_DURATION.base, delay: 0.08, ease: MOTION_EASE }}
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/85 shadow-[0_1px_12px_rgba(11,18,32,0.04)] backdrop-blur-xl"
          : "border-b border-slate-200/50 bg-[#fafbfc]/85 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-[72px] lg:px-8">
        <a
          href="#home"
          className="flex items-center transition-transform duration-200 hover:scale-[1.01] focus:outline-none"
          aria-label="KLYVA Technologies Home"
        >
          <KlyvaLogo size="nav" />
        </a>

        {/* Desktop navigation with animated underline */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredHref(null)}
        >
          {NAV_LINKS.map((item) => {
            const isHovered = hoveredHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                onBlur={() => setHoveredHref(null)}
                className="relative rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition hover:text-[#0b1220] xl:px-3.5"
              >
                {item.label}
                {isHovered && (
                  <motion.span
                    layoutId="navbar-hover-underline"
                    transition={MOTION_SPRING}
                    className="bg-klyva-bar absolute right-2.5 bottom-1 left-2.5 h-[2px] rounded-full xl:right-3.5 xl:left-3.5"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenShare}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 hover:text-[#0b1220]"
          >
            <Share2 className="h-3.5 w-3.5 text-blue-600" />
            Share Portfolio
          </motion.button>
          <motion.a
            href="#contact"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0b1220] px-4.5 text-xs font-semibold text-white transition hover:bg-blue-600"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenShare}
            aria-label="Share portfolio"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 active:scale-95"
          >
            <Share2 className="h-4 w-4 text-blue-600" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0b1220] transition hover:bg-slate-50 active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: MOTION_EASE }}
            className="overflow-hidden border-t border-slate-200/80 bg-white lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: idx * 0.03, ease: MOTION_EASE }}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium text-slate-700 transition hover:bg-slate-50 hover:text-[#0b1220]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </motion.a>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenShare();
                  }}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 active:scale-[0.98]"
                >
                  <Share2 className="h-4 w-4 text-blue-600" />
                  Share
                </button>
                <a
                  href="#contact"
                  onClick={handleNavClick}
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-[#0b1220] px-4 text-sm font-semibold text-white active:scale-[0.98]"
                >
                  Start Project
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
