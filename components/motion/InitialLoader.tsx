"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { COMPANY_CONFIG } from "@/data/company";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

export function InitialLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setDismissed(true);
    }, 640);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -10,
            transition: { duration: 0.34, ease: MOTION_EASE },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.32, ease: MOTION_EASE }}
            className="flex flex-col items-center"
          >
            <Image
              src="/klyva-logo.png"
              alt={COMPANY_CONFIG.name}
              width={947}
              height={222}
              priority
              className="h-10 w-auto object-contain sm:h-12"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.28, delay: 0.1 }}
              className="mt-3 font-mono text-[10px] font-semibold tracking-[0.2em] text-slate-500 uppercase"
            >
              {COMPANY_CONFIG.positioning}
            </motion.p>

            {/* Subtle loading progress bar */}
            <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: MOTION_DURATION.loader, ease: MOTION_EASE }}
                className="bg-klyva-bar h-full w-full origin-left"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
