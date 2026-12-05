"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";

interface ParticleMorphIntroProps {
  onComplete?: () => void;
}

type ScenePhase = "sparkles" | "logo" | "dissolve" | "done";

interface SparkleParticle {
  lx: number;
  ly: number;
  sx: number;
  sy: number;
  x: number;
  y: number;
  size: number;
  alpha: number;
  color: string;
  depth: number;
  isStar: boolean;
  twinklePhase: number;
}

const SPARKLE_PALETTE = [
  "#0b1220", // KLYVA deep navy
  "#2563eb", // cobalt blue
  "#0ea5e9", // cyan
  "#6366f1", // indigo
  "#ec4899", // magenta
  "#f97316", // warm coral orange
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x, y - r * 1.9);
  ctx.quadraticCurveTo(x, y, x + r * 1.9, y);
  ctx.quadraticCurveTo(x, y, x, y + r * 1.9);
  ctx.quadraticCurveTo(x, y, x - r * 1.9, y);
  ctx.quadraticCurveTo(x, y, x, y - r * 1.9);
  ctx.closePath();
  ctx.fill();
}

export function ParticleMorphIntro({ onComplete }: ParticleMorphIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<ScenePhase>("sparkles");
  const [dismissed, setDismissed] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setPhase("done");
    setDismissed(true);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion) {
      onComplete?.();
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Sample the stacked KLYVA logo uploaded by the user
    const img = new window.Image();
    img.src = "/klyva-logo-stacked.png";

    const buildSparkles = (loadedImg: HTMLImageElement | null): SparkleParticle[] => {
      const isMobile = width < 640;
      const targetCount = isMobile ? 340 : 620;

      const logoPoints: Array<{ x: number; y: number; color: string }> = [];
      const logoDrawW = isMobile ? Math.min(220, width * 0.6) : Math.min(280, width * 0.28);
      const logoAspect =
        loadedImg && loadedImg.width > 0 ? loadedImg.height / loadedImg.width : 503 / 693;
      const logoDrawH = logoDrawW * logoAspect;
      const logoLeft = (width - logoDrawW) / 2;
      const logoTop = (height - logoDrawH) / 2;

      if (loadedImg && loadedImg.width > 0) {
        const off = document.createElement("canvas");
        const sw = Math.max(160, Math.round(logoDrawW));
        const sh = Math.max(120, Math.round(logoDrawH));
        off.width = sw;
        off.height = sh;
        const octx = off.getContext("2d");
        if (octx) {
          octx.drawImage(loadedImg, 0, 0, sw, sh);
          const data = octx.getImageData(0, 0, sw, sh).data;
          const step = 4;
          for (let y = 0; y < sh; y += step) {
            for (let x = 0; x < sw; x += step) {
              const i = (y * sw + x) * 4;
              if (data[i + 3] < 80) continue;
              const r = data[i];
              const g = data[i + 1];
              const b = data[i + 2];
              const maxCh = Math.max(r, g, b);
              const minCh = Math.min(r, g, b);
              const color =
                maxCh - minCh > 40
                  ? `rgb(${r}, ${g}, ${b})`
                  : SPARKLE_PALETTE[(x + y) % SPARKLE_PALETTE.length];
              logoPoints.push({
                x: logoLeft + x,
                y: logoTop + y,
                color,
              });
            }
          }
        }
      }

      const cx = width / 2;
      const cy = height / 2;
      const particles: SparkleParticle[] = [];

      for (let i = 0; i < targetCount; i++) {
        const lp =
          logoPoints.length > 0
            ? logoPoints[Math.floor((i / targetCount) * logoPoints.length)]
            : {
              x: cx + (Math.random() - 0.5) * logoDrawW,
              y: cy + (Math.random() - 0.5) * logoDrawH,
              color: SPARKLE_PALETTE[i % SPARKLE_PALETTE.length],
            };

        // Starting dispersed positions spread across the stage before converging into logo
        const angle =
          Math.atan2(lp.y - cy, lp.x - cx) + (Math.random() - 0.5) * 1.1;
        const spreadDist =
          (isMobile ? 110 : 190) + Math.random() * (isMobile ? 170 : 300);
        const depth = 0.45 + Math.random() * 0.55;

        const sx = lp.x + Math.cos(angle) * spreadDist * depth;
        const sy = lp.y + Math.sin(angle) * spreadDist * 0.8 * depth;

        particles.push({
          lx: lp.x,
          ly: lp.y,
          sx,
          sy,
          x: sx,
          y: sy,
          size: (isMobile ? 1.2 : 1.4) + Math.random() * 2.2,
          alpha: 0.7 + Math.random() * 0.3,
          color: lp.color,
          depth,
          isStar: i % 4 === 0,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }

      return particles;
    };

    const startAnimation = (loadedImg: HTMLImageElement | null) => {
      if (cancelled) return;
      const particles = buildSparkles(loadedImg);
      const t0 = performance.now();

      // Graceful ~8-second timeline: Slow Sparkles Converge -> Stacked Logo Reveal -> Website at y=0
      const T_CONVERGE_END = 3600; // Scene 1: Sparkles gently drift inward into logo silhouette
      const T_LOGO_REVEAL_START = 3000; // Seamless overlap as sparkles lock into shape
      const T_LOGO_HOLD_END = 5000; // Scene 2: Slow logo reveal + light sweep + calm hold
      const T_DISSOLVE_END = 8000; // Scene 3: Smooth 1.1s dissolve into website

      let lastPhase: ScenePhase = "sparkles";

      const tick = (now: number) => {
        if (cancelled || completedRef.current) return;
        const elapsed = now - t0;

        let nextPhase: ScenePhase = "sparkles";
        if (elapsed >= T_DISSOLVE_END) {
          finishIntro();
          return;
        } else if (elapsed >= T_LOGO_HOLD_END) {
          nextPhase = "dissolve";
        } else if (elapsed >= T_LOGO_REVEAL_START) {
          nextPhase = "logo";
        }

        if (nextPhase !== lastPhase) {
          lastPhase = nextPhase;
          setPhase(nextPhase);
        }

        ctx.clearRect(0, 0, width, height);

        // Draw sparkles from start until shortly after the solid logo locks in
        if (elapsed <= T_CONVERGE_END + 900) {
          const convergeProgress = Math.min(1, Math.max(0, elapsed / T_CONVERGE_END));
          const eased = easeInOutCubic(convergeProgress);

          const fadeIn = Math.min(1, elapsed / 650);
          const fadeOut =
            elapsed > T_LOGO_REVEAL_START
              ? 1 - Math.min(1, (elapsed - T_LOGO_REVEAL_START) / 1100)
              : 1;

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x = lerp(p.sx, p.lx, eased);
            p.y = lerp(p.sy, p.ly, eased);

            const twinkle = 0.75 + 0.25 * Math.sin(elapsed * 0.008 + p.twinklePhase);
            const pAlpha = p.alpha * fadeIn * fadeOut * twinkle;

            if (pAlpha <= 0.01) continue;
            ctx.globalAlpha = pAlpha;
            ctx.fillStyle = p.color;
            if (p.isStar) {
              drawFourPointStar(ctx, p.x, p.y, p.size * 1.2);
            } else {
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.globalAlpha = 1;
        }

        rafRef.current = window.requestAnimationFrame(tick);
      };

      rafRef.current = window.requestAnimationFrame(tick);
    };

    img.onload = () => startAnimation(img);
    img.onerror = () => startAnimation(null);
    if (img.complete) {
      startAnimation(img.naturalWidth > 0 ? img : null);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resizeCanvas);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [prefersReducedMotion, finishIntro, onComplete]);

  if (prefersReducedMotion || dismissed) return null;

  const showLogo = phase === "logo" || phase === "dissolve";
  const isDissolving = phase === "dissolve";

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-label="KLYVA Technologies Intro"
        initial={{ opacity: 1 }}
        animate={{ opacity: isDissolving ? 0 : 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.05, ease: MOTION_EASE }}
        className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#fafbfc]"
      >
        {/* Clean editorial architectural grid matching the website */}
        <div
          aria-hidden="true"
          className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(59,130,246,0.06)_0%,rgba(255,255,255,0.85)_42%,rgba(250,251,252,1)_85%)]"
        />

        {/* Brand Sparkles Canvas (Scene 1 -> converges into stacked logo) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        {/* Scene 2 — Uploaded Stacked KLYVA Logo Revealed After Sparkles Converge */}
        <AnimatePresence>
          {showLogo && (
            <motion.div
              key="scene-stacked-logo"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: isDissolving ? 0 : 1,
                scale: isDissolving ? 1.02 : 1,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.15, ease: MOTION_EASE }}
              className="relative z-10 flex items-center justify-center px-6"
            >
              <div className="relative">
                {/* Exact same responsive width as canvas logoDrawW for pixel-matched convergence */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/klyva-logo-stacked.png"
                  alt="KLYVA Technologies"
                  className="relative z-10 h-auto w-[min(220px,60vw)] select-none sm:w-[min(280px,28vw)]"
                />
                {/* Masked diagonal light sweep clipped cleanly to stacked logo silhouette */}
                <div
                  aria-hidden="true"
                  style={{
                    WebkitMaskImage: "url(/klyva-logo-stacked.png)",
                    maskImage: "url(/klyva-logo-stacked.png)",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                  }}
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  <motion.div
                    initial={{ x: "-130%" }}
                    animate={{ x: "140%" }}
                    transition={{ duration: 1.65, delay: 0.45, ease: MOTION_EASE }}
                    className="h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal Skip Intro Control */}
        <button
          type="button"
          onClick={finishIntro}
          aria-label="Skip intro animation"
          className="fixed right-5 bottom-5 z-20 rounded-full border border-slate-200 bg-white/90 px-4 py-2 font-mono text-[11px] font-semibold tracking-wider text-slate-600 uppercase shadow-xs backdrop-blur-md transition hover:border-slate-300 hover:text-[#0b1220] sm:right-7 sm:bottom-7"
        >
          Skip Intro
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
