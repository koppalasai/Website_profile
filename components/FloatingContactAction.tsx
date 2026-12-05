"use client";

import React from "react";
import { MessageCircle, Share2 } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/company";

interface FloatingContactActionProps {
  onOpenShare: () => void;
}

export function FloatingContactAction({ onOpenShare }: FloatingContactActionProps) {
  return (
    <div className="fixed right-4 bottom-4 z-30 flex items-center gap-2 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={onOpenShare}
        aria-label="Share portfolio link"
        className="hidden h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 shadow-lg backdrop-blur-md transition hover:border-slate-300 hover:text-[#0b1220] sm:flex"
      >
        <Share2 className="h-4 w-4 text-blue-600" />
      </button>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with KLYVA Technologies on WhatsApp"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0b1220] px-4 text-xs font-semibold text-white shadow-lg transition hover:bg-blue-600 sm:px-4.5 sm:text-sm"
      >
        <MessageCircle className="h-4 w-4 text-emerald-400" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
