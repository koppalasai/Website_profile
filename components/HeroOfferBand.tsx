"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATION, MOTION_EASE } from "@/lib/motion";

interface HeroOfferBandProps {
  ready?: boolean;
}

export function HeroOfferBand({ ready = true }: HeroOfferBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const isVisible = prefersReducedMotion || ready;

  return (
    <div className="mb-3 flex justify-center lg:mb-2 lg:justify-start lg:-ml-8 xl:-ml-14">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.96 }}
        animate={
          isVisible
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 10, scale: 0.96 }
        }
        transition={{ duration: MOTION_DURATION.base, delay: 0.14, ease: MOTION_EASE }}
        className="w-[min(285px,84vw)] sm:w-[300px] lg:w-[275px] xl:w-[305px]"
      >
        <Image
          src="/zero-cost-offer.png"
          alt="₹0 Development Cost — Turn Your Ideas Into Reality — Absolutely Free!"
          width={1024}
          height={367}
          priority
          loading="eager"
          className="h-auto w-full object-contain select-none"
        />
      </motion.div>
    </div>
  );
}
