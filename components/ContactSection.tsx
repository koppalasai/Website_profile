"use client";

import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from "lucide-react";
import { COMPANY_CONFIG, buildWhatsAppUrl } from "@/data/company";

interface ContactSectionProps {
  onOpenShare: () => void;
}

export function ContactSection({ onOpenShare }: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [projectType, setProjectType] = useState("Business Website");
  const [notes, setNotes] = useState("");
  const [submittedChannel, setSubmittedChannel] = useState<"whatsapp" | "email" | null>(null);

  const handleStartProjectClick = () => {
    nameInputRef.current?.focus();
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const composeInquiryMessage = () => {
    const lines = [
      `Hello ${COMPANY_CONFIG.name} Team,`,
      name ? `Name: ${name}` : null,
      business ? `Business / Industry: ${business}` : null,
      `Project Type: ${projectType}`,
      notes ? `Requirements: ${notes}` : "I would like to discuss building a new digital project.",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(composeInquiryMessage());
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmittedChannel("whatsapp");
  };

  const handleEmailSubmit = () => {
    const subject = `New Project Inquiry — ${projectType}${business ? ` (${business})` : ""}`;
    const mailtoUrl = `mailto:${COMPANY_CONFIG.contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(composeInquiryMessage())}`;
    window.location.href = mailtoUrl;
    setSubmittedChannel("email");
  };

  return (
    <section
      id="contact"
      className="border-t border-slate-200/70 bg-[#fafbfc] py-16 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_-24px_rgba(11,18,32,0.1)]">
          <div className="grid lg:grid-cols-12">
            {/* Left Editorial CTA & Contact Details */}
            <div className="flex flex-col justify-between bg-[#0b1220] p-7 text-white sm:p-10 lg:col-span-6 lg:p-12">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="bg-klyva-bar h-1.5 w-6 rounded-full" aria-hidden="true" />
                  <span className="text-klyva-gradient-light font-mono text-xs font-bold tracking-[0.16em] uppercase">
                    Connect With KLYVA
                  </span>
                </div>
                <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl">
                  Have an Idea?{" "}
                  <span className="text-klyva-gradient-light">
                    Let&apos;s Build Something Great.
                  </span>
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
                  {COMPANY_CONFIG.contactDescription}
                </p>

                {/* Primary & Secondary Action Buttons */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={handleStartProjectClick}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-500"
                  >
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-6 text-sm font-semibold text-white transition hover:border-slate-600 hover:bg-slate-800"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    Contact Us
                  </a>
                </div>
              </div>

              {/* Configurable Company Contact Details */}
              <div className="mt-10 space-y-3.5 border-t border-slate-800 pt-7 text-sm">
                <a
                  href={`mailto:${COMPANY_CONFIG.contact.email}`}
                  className="flex items-center gap-3 text-slate-300 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                  <span className="truncate">{COMPANY_CONFIG.contact.email}</span>
                </a>
                <a
                  href={`tel:${COMPANY_CONFIG.contact.phoneDisplay.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 text-slate-300 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{COMPANY_CONFIG.contact.phoneDisplay}</span>
                </a>
                <div className="flex items-center gap-3 text-slate-400">
                  <MapPin className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{COMPANY_CONFIG.contact.location}</span>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenShare}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
                  >
                    <Share2 className="h-3.5 w-3.5 text-blue-400" />
                    Share Portfolio Link
                  </button>
                </div>
              </div>
            </div>

            {/* Right Interactive Project Brief Form */}
            <div className="p-7 sm:p-10 lg:col-span-6 lg:p-12">
              <h3 className="text-xl font-bold tracking-tight text-[#0b1220]">
                Tell Us About{" "}
                <span className="text-klyva-gradient">Your Project</span>
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Share a quick brief and connect directly with our engineering team on
                WhatsApp or Email.
              </p>

              <form onSubmit={handleWhatsAppSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Karthik Reddy"
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-[#0b1220] placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="contact-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Your business name"
                      className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-[#0b1220] placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    What Would You Like to Build?
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 text-sm text-[#0b1220] focus:border-blue-600 focus:bg-white focus:outline-none"
                  >
                    <option value="Business Website">Business Website</option>
                    <option value="UI/UX Design & Brand Experience">
                      UI/UX Design &amp; Brand Experience
                    </option>
                    <option value="Responsive Web Application">
                      Responsive Web Application
                    </option>
                    <option value="Custom Software Development">
                      Custom Software Development
                    </option>
                    <option value="Mobile Application">Mobile Application</option>
                    <option value="AI & Intelligent Automation">
                      AI &amp; Intelligent Automation
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Project Goals &amp; Timeline
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Briefly describe your business and what you'd like to achieve..."
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-[#0b1220] placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#0b1220] px-5 text-sm font-semibold text-white transition hover:bg-blue-600"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    Send via WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailSubmit}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-[#0b1220] transition hover:bg-slate-50"
                  >
                    <Send className="h-4 w-4 text-slate-500" />
                    Send via Email
                  </button>
                </div>

                {submittedChannel && (
                  <p className="flex items-center gap-2 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    {submittedChannel === "whatsapp"
                      ? "Opening WhatsApp with your pre-filled project brief."
                      : "Opening your email client with your pre-filled inquiry."}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
