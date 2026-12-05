"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE, MOTION_STAGGER, MOTION_VIEWPORT } from "@/lib/motion";

interface TextRevealProps {
  text: string;
  className?: string;
  wordClassName?: string;
  mode?: "words" | "chars";
  trigger?: "view" | "mount";
  delay?: number;
  stagger?: number;
}

export function TextReveal({
  text,
  className,
  wordClassName,
  mode = "words",
  trigger = "view",
  delay = 0,
  stagger,
}: TextRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  const units = mode === "chars" ? Array.from(text) : text.split(" ");
  const stepDelay =
    stagger ?? (mode === "chars" ? MOTION_STAGGER.chars : MOTION_STAGGER.words);

  const containerProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "visible" }
      : { initial: "hidden", whileInView: "visible", viewport: MOTION_VIEWPORT };

  return (
    <motion.span
      {...containerProps}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stepDelay,
          },
        },
      }}
      className={className}
    >
      {units.map((unit, idx) => (
        <span
          key={`${unit}-${idx}`}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            variants={{
              hidden: { y: "105%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration:
                    mode === "chars" ? MOTION_DURATION.fast : MOTION_DURATION.base,
                  ease: MOTION_EASE,
                },
              },
            }}
            className={`inline-block ${wordClassName ?? ""}`}
          >
            {unit === " " ? "\u00A0" : unit}
          </motion.span>
          {mode === "words" && idx < units.length - 1 ? "\u00A0" : null}
        </span>
      ))}
    </motion.span>
  );
}

