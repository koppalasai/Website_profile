"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  trigger?: "view" | "mount";
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = MOTION_DURATION.base,
  y = 18,
  x = 0,
  scale = 1,
  trigger = "view",
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initial = { opacity: 0, y, x, scale };
  const target = { opacity: 1, y: 0, x: 0, scale: 1 };
  const transition = { duration, delay, ease: MOTION_EASE };

  if (trigger === "mount") {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={MOTION_VIEWPORT}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

