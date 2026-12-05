"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE, MOTION_VIEWPORT } from "@/lib/motion";

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "center";
  trigger?: "view" | "mount";
  rounded?: string;
}

export function ImageReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  trigger = "view",
  rounded = "16px",
}: ImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const hiddenClip =
    direction === "left"
      ? `inset(0% 100% 0% 0% round ${rounded})`
      : direction === "center"
        ? `inset(8% 4% 8% 4% round ${rounded})`
        : `inset(12% 0% 0% 0% round ${rounded})`;

  const visibleClip = `inset(0% 0% 0% 0% round ${rounded})`;

  const initial = { clipPath: hiddenClip, opacity: 0, scale: 1.035 };
  const animate = { clipPath: visibleClip, opacity: 1, scale: 1 };
  const transition = { duration: MOTION_DURATION.slow, delay, ease: MOTION_EASE };

  if (trigger === "mount") {
    return (
      <motion.div
        initial={initial}
        animate={animate}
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
      whileInView={animate}
      viewport={MOTION_VIEWPORT}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}

