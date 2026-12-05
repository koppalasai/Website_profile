export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  icon: "globe" | "palette" | "smartphone-monitor" | "code" | "smartphone" | "sparkles";
}

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  portfolioProjectId?: string;
  portfolioProjectLabel?: string;
  status: "portfolio" | "capability";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const COMPANY_CONFIG = {
  name: "KLYVA Technologies",
  shortName: "KLYVA",
  positioning: "R&D | INNOVATION | TECHNOLOGY",
  heroLabel: "KLYVA TECHNOLOGIES — SELECTED WORKS",
  heroHeadline: "Digital Experiences. Built With Purpose.",
  heroSubheadline:
    "From business websites to premium digital experiences, explore how we transform ideas into meaningful digital products.",
  portfolioHeadline: "Turning Ideas Into Digital Experiences.",
  portfolioSubheadline:
    "Explore the digital experiences we've designed and developed for businesses across different industries.",
  contactHeading: "Have an Idea? Let's Build Something Great.",
  contactDescription:
    "Whether you're starting a new business or transforming an existing one, our team is ready to help you build your next digital experience.",
  contact: {
    /** Configure via NEXT_PUBLIC_WHATSAPP_NUMBER (digits with country code, no '+') */
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918897767755",
    /** Display phone number */
    phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 88977 67755",
    /** Contact email */
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hr@klyvatechnologies.com",
    /** Canonical / permanent share URL fallback when SSR or custom domain is configured */
    websiteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://klyvatechnologies.com",
    /** Studio location */
    location: process.env.NEXT_PUBLIC_LOCATION || "India • Serving Clients Globally",
  },
  socials: [
    {
      label: "LinkedIn",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com",
    },
    {
      label: "Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com",
    },
    {
      label: "X (Twitter)",
      href: process.env.NEXT_PUBLIC_X_URL || "https://x.com",
    },
  ],
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = COMPANY_CONFIG.contact.whatsappNumber.replace(/\D/g, "");
  const message =
    customMessage ||
    `Hello ${COMPANY_CONFIG.name} team, I explored your project portfolio and would like to discuss a digital project.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Fast, SEO-structured, production-grade websites engineered with modern frontend architectures and clean codebases.",
    icon: "globe",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Editorial interfaces, clear typographic hierarchy, and intuitive user journeys tailored to elevate brand trust.",
    icon: "palette",
  },
  {
    id: "responsive-web-apps",
    title: "Responsive Web Applications",
    description:
      "Fluid experiences crafted specifically for both widescreen desktops and thumb-friendly mobile viewports.",
    icon: "smartphone-monitor",
  },
  {
    id: "custom-software",
    title: "Custom Software Development",
    description:
      "Tailored internal tools, client portals, and scalable digital systems designed around real business workflows.",
    icon: "code",
  },
  {
    id: "mobile-app-dev",
    title: "Mobile Application Development",
    description:
      "Cross-platform and mobile-first digital products built for speed, clarity, and reliable daily engagement.",
    icon: "smartphone",
  },
  {
    id: "ai-automation",
    title: "AI & Intelligent Automation",
    description:
      "Practical AI workflows, intelligent lead routing, and automated operations that reduce manual overhead.",
    icon: "sparkles",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "business-enterprise",
    name: "Business & Enterprise",
    description:
      "Digital corporate identities, B2B product catalogs, and export-ready inquiry systems built for institutional credibility.",
    portfolioProjectId: "sri-dhuthi-enterprises",
    portfolioProjectLabel: "Project 01 — Sri Dhuthi Enterprises",
    status: "portfolio",
  },
  {
    id: "interior-design",
    name: "Interior Design",
    description:
      "High-trust visual showcases, spatial collection galleries, and consultation workflows for architectural and modular studios.",
    portfolioProjectId: "dluxus-interiors",
    portfolioProjectLabel: "Project 02 — D'Luxus Interiors",
    status: "portfolio",
  },
  {
    id: "food-restaurant",
    name: "Food & Restaurant",
    description:
      "Culturally rooted hospitality experiences highlighting heritage, sourcing transparency, menus, and local discovery.",
    portfolioProjectId: "trupthi",
    portfolioProjectLabel: "Project 03 — TRUPTHI",
    status: "portfolio",
  },
  {
    id: "retail-ecommerce",
    name: "Retail & E-commerce",
    description:
      "Structured product discovery, responsive storefronts, and friction-free inquiry or checkout experiences.",
    portfolioProjectId: "bontrue",
    portfolioProjectLabel: "Project 06 — BONTRUE",
    status: "portfolio",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    description:
      "Accessible, trust-centered digital platforms for clinics, diagnostics, and patient information workflows.",
    status: "capability",
  },
  {
    id: "education",
    name: "Education",
    description:
      "Clear academic portals, exam notification bulletins, and mobile-accessible institutional experiences.",
    portfolioProjectId: "avanthi-academy",
    portfolioProjectLabel: "Project 07 — Avanthi's Academy (ARTA)",
    status: "portfolio",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understand",
    description: "Understand the client's business, goals, and requirements.",
  },
  {
    step: "02",
    title: "Design",
    description: "Create a professional user experience and visual identity.",
  },
  {
    step: "03",
    title: "Develop",
    description: "Build responsive, scalable, and functional digital solutions.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Test, optimize, and launch the final product.",
  },
];
