"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail, MessageCircle, Share2, X } from "lucide-react";
import { COMPANY_CONFIG } from "@/data/company";

interface SharePortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const emptySubscribe = () => () => {};

export function SharePortfolioModal({ isOpen, onClose }: SharePortfolioModalProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => COMPANY_CONFIG.contact.websiteUrl
  );

  const canNativeShare = useSyncExternalStore(
    emptySubscribe,
    () => typeof navigator.share === "function",
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const shareText = `Explore ${COMPANY_CONFIG.name}'s Client Project Portfolio — Turning Ideas Into Digital Experiences: ${shareUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${COMPANY_CONFIG.name} — Client Portfolio`,
          text: "Explore the digital experiences we've designed and developed across industries.",
          url: shareUrl,
        });
      } catch {
        // User cancelled share sheet
      }
    }
  };

  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const emailShareHref = `mailto:?subject=${encodeURIComponent(
    `${COMPANY_CONFIG.name} — Client Project Portfolio`
  )}&body=${encodeURIComponent(shareText)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-portfolio-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-blue-700 uppercase">
                  <Share2 className="h-3 w-3" />
                  Share Portfolio
                </span>
                <h3
                  id="share-portfolio-title"
                  className="mt-2.5 text-lg font-bold tracking-tight text-[#0b1220]"
                >
                  Send to a Prospective Client
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Share one permanent portfolio link via WhatsApp, email, or direct copy.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close share dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <label className="block text-xs font-medium text-slate-500">
                Permanent Portfolio URL
              </label>
              <div className="mt-1.5 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-1.5 pl-3.5">
                <span className="min-w-0 flex-1 truncate font-mono text-xs text-slate-700">
                  {shareUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0b1220] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Link
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={whatsappShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                <MessageCircle className="h-4 w-4" />
                Share on WhatsApp
              </a>
              <a
                href={emailShareHref}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                <Mail className="h-4 w-4" />
                Share via Email
              </a>
            </div>

            {canNativeShare && (
              <button
                type="button"
                onClick={handleNativeShare}
                className="mt-2.5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Share2 className="h-4 w-4" />
                Open Device Share Sheet
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
