export type PricingPlanId =
  | "starter"
  | "essential"
  | "business"
  | "professional"
  | "premium"
  | "ecommerce";

export interface PricingPlan {
  id: PricingPlanId;
  number: string;
  name: string;
  tierLabel: string;
  monthlyFee: string;
  monthlyNumeric: number;
  commitmentTotal: string;
  commitmentMonths: number;
  bestFor: string;
  suggestedType?: string;
  spotlight: boolean;
  recommended?: boolean;
  distinctDark?: boolean;
  pagesLimit: string;
  updateQuota: string;
  backupFrequency: string;
  supportSla: string;
  cardHighlights: string[];
  maintenanceHighlights: string[];
  websiteFeatures: string[];
  monthlyMaintenance: string[];
  scopeNote?: string;
}

export interface ComparisonRow {
  feature: string;
  starter: string;
  essential: string;
  business: string;
  professional: string;
  premium: string;
  ecommerce: string;
}

export interface MaintenancePillar {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "database" | "gauge" | "file-edit" | "check-square" | "headset";
}

export interface CommercialTermItem {
  item: string;
  term: string;
}

export const PRICING_OVERVIEW = {
  eyebrow: "OUR WEBSITE DEVELOPMENT MODEL",
  titleLine1: "Professional Websites.",
  titleLine2: "Flexible Maintenance Plans.",
  positioning:
    "Zero Upfront Development Charges. Pay Only for Monthly Website Maintenance.",
  description:
    "We believe every business deserves a powerful digital presence. KLYVA Technologies waives the upfront website development fee under a minimum 18-month maintenance contract, so you get professional engineering paired with continuous technical care.",
  highlights: [
    {
      value: "₹0",
      label: "Separate development fee*",
      note: "*Waived under the 18-month maintenance contract & agreed scope",
    },
    {
      value: "Starting at ₹3,000/mo",
      label: "Pay only for monthly care",
      note: "Excludes GST, yearly domain, hosting & third-party subscriptions",
    },
    {
      value: "18 Months",
      label: "Minimum maintenance commitment",
      note: "Predictable monthly billing with defined support SLAs",
    },
  ],
  pricingFootnote:
    "All prices are proposed KLYVA package rates. Monthly maintenance fees exclude GST, yearly domain registration, hosting, and third-party subscriptions.",
} as const;

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    number: "01",
    name: "Starter Website",
    tierLabel: "Entry Package",
    monthlyFee: "₹3,000",
    monthlyNumeric: 3000,
    commitmentTotal: "₹54,000",
    commitmentMonths: 18,
    bestFor: "Individuals, small businesses, freelancers and startups.",
    suggestedType: "Digital visiting card or simple business landing page.",
    spotlight: true,
    pagesLimit: "1 Main Page (Landing)",
    updateQuota: "2 minor updates / mo",
    backupFrequency: "",
    supportSla: "Within 2 working days",
    cardHighlights: [
      "Single-page responsive landing website",
      "Services/product highlights & About section",
      "Contact details & WhatsApp integration",
    ],
    maintenanceHighlights: [
      "Basic health monitoring & security checks",
      "2 minor content/image update requests",
      "Technical support within 2 working days",
    ],
    websiteFeatures: [
      "Single-page responsive landing website",
      "Business introduction and overview",
      "Services or product highlights",
      "About section",
      "Contact details and WhatsApp integration",
      "Google Maps location integration",
    ],
    monthlyMaintenance: [
      "Basic website health monitoring",
      "Basic security checks",
      "2 minor content/image update requests",
      "Broken link checks",
      "Technical support within 2 working days",
    ],
  },
  {
    id: "essential",
    number: "02",
    name: "Essential Website",
    tierLabel: "Small Business",
    monthlyFee: "₹5,000",
    monthlyNumeric: 5000,
    commitmentTotal: "₹90,000",
    commitmentMonths: 18,
    bestFor: "Local businesses, restaurants, consultants and service providers.",
    spotlight: false,
    pagesLimit: "Up to 5 main pages",
    updateQuota: "Up to 3 minor updates / mo",
    backupFrequency: "",
    supportSla: "Within 2 working days",
    cardHighlights: [
      "Up to 5 main pages (Home, About, Services, Contact)",
      "Image gallery & responsive design",
      "WhatsApp enquiry integration",
    ],
    maintenanceHighlights: [
      "Security & functionality checks",
      "Up to 3 minor content update requests",
      "Support response within 2 working days",
    ],
    websiteFeatures: [
      "Up to 5 main pages",
      "Professional homepage",
      "About us page",
      "Services or products page",
      "Contact page",
      "Image gallery",
      "WhatsApp enquiry integration",
      "Responsive design",
    ],
    monthlyMaintenance: [
      "Security and functionality checks",
      "Up to 3 minor content update requests",
      "Basic image and text replacements",
      "Contact form testing",
      "Basic performance checks",
      "Support response within 2 working days",
    ],
  },
  {
    id: "business",
    number: "03",
    name: "Business Website",
    tierLabel: "Recommended",
    monthlyFee: "₹7,000",
    monthlyNumeric: 7000,
    commitmentTotal: "₹1,26,000",
    commitmentMonths: 18,
    bestFor:
      "Established businesses, interior designers, restaurants, furniture brands and professional companies.",
    spotlight: true,
    recommended: true,
    pagesLimit: "Up to 8 main pages",
    updateQuota: "Unlimited minor updates",
    backupFrequency: "Weekly off-site backups",
    supportSla: "Unlimited / Instant",
    cardHighlights: [
      "Up to 8 pages with premium custom UI/UX & hero animations",
      "Services, portfolio, project gallery & testimonials",
      "WhatsApp, social media, basic analytics & basic advanced SEO",
    ],
    maintenanceHighlights: [
      "Weekly off-site backups & software updates",
      "Unlimited minor content/banner update requests",
      "Unlimited / Instant priority support",
    ],
    websiteFeatures: [
      "Up to 8 main pages",
      "Premium custom UI/UX design",
      "Advanced homepage and hero animations",
      "Services and portfolio sections",
      "Project or product gallery",
      "Testimonials and client showcase",
      "Enquiry forms",
      "WhatsApp and social media integration",
      "Google Maps integration",
      "Basic technical, on-page & advanced SEO setup",
      "Basic analytics integration",
    ],
    monthlyMaintenance: [
      "Weekly off-site backups",
      "Security and software updates",
      "Unlimited minor content update requests",
      "Image and banner updates",
      "Form and link testing",
      "Monthly performance checks",
      "Basic SEO health checks",
      "Monthly maintenance report",
      "Unlimited / Instant priority support",
    ],
  },
  {
    id: "professional",
    number: "04",
    name: "Professional Website",
    tierLabel: "Growth & Leads",
    monthlyFee: "₹10,000",
    monthlyNumeric: 10000,
    commitmentTotal: "₹1,80,000",
    commitmentMonths: 18,
    bestFor:
      "Growing brands, corporate companies, premium restaurants and businesses focused on generating enquiries.",
    spotlight: false,
    pagesLimit: "Up to 12 main pages",
    updateQuota: "Unlimited minor updates",
    backupFrequency: "Daily automated backups*",
    supportSla: "Unlimited / Instant",
    cardHighlights: [
      "Up to 12 pages with fully customized UI/UX & dynamic sections",
      "CMS integration, blog/news & portfolio management",
      "Lead capture forms, Analytics & full Advanced SEO setup",
    ],
    maintenanceHighlights: [
      "Daily automated backups where supported",
      "Unlimited minor updates & monthly speed optimization",
      "Monthly SEO report & Unlimited / Instant support",
    ],
    websiteFeatures: [
      "Up to 12 main pages",
      "Fully customized UI/UX",
      "Advanced animations and interactions",
      "Dynamic content sections",
      "Portfolio and project management",
      "Blog or news section",
      "Advanced enquiry forms",
      "CMS integration where applicable",
      "Advanced SEO setup & architecture",
      "Google Analytics and Search Console setup",
      "Lead capture and conversion-focused sections",
    ],
    monthlyMaintenance: [
      "Daily automated backups where supported",
      "Security and dependency updates",
      "Unlimited minor content update requests",
      "CMS and website functionality checks",
      "Monthly speed and performance optimization",
      "Broken link and form monitoring",
      "Monthly SEO technical health report",
      "Unlimited / Instant priority support",
    ],
  },
  {
    id: "premium",
    number: "05",
    name: "Premium Website",
    tierLabel: "Enterprise & Luxury",
    monthlyFee: "₹15,000",
    monthlyNumeric: 15000,
    commitmentTotal: "₹2,70,000",
    commitmentMonths: 18,
    bestFor:
      "Luxury brands, large businesses, product companies and high-end service providers.",
    spotlight: false,
    pagesLimit: "Up to 20 main pages",
    updateQuota: "Unlimited minor updates",
    backupFrequency: "Daily off-site backups",
    supportSla: "Unlimited / Instant",
    cardHighlights: [
      "Up to 20 pages with high-end custom design & interactions",
      "Dynamic product/service showcases, case studies & CMS admin",
      "Third-party API integrations, advanced SEO & accessibility",
    ],
    maintenanceHighlights: [
      "Daily off-site backups & security updates",
      "Unlimited minor content update requests",
      "Detailed monthly report & Unlimited / Instant support",
    ],
    websiteFeatures: [
      "Up to 20 main pages",
      "High-end custom website design",
      "Advanced interactions and animations",
      "Dynamic product and service showcases",
      "Advanced portfolio and case studies",
      "CMS and admin dashboard where applicable",
      "Blog and content publishing",
      "Advanced lead generation forms",
      "Third-party API integrations within agreed scope",
      "Advanced SEO implementation",
      "Performance and accessibility optimization",
    ],
    monthlyMaintenance: [
      "Daily off-site backups",
      "Regular security and dependency updates",
      "Unlimited minor content update requests",
      "Performance monitoring and optimization",
      "Monthly functionality testing",
      "SEO technical health monitoring",
      "CMS and integration checks",
      "Detailed monthly maintenance report",
      "Unlimited / Instant priority support",
    ],
  },
  {
    id: "ecommerce",
    number: "06",
    name: "E-Commerce Website",
    tierLabel: "Advanced Commerce",
    monthlyFee: "₹20,000",
    monthlyNumeric: 20000,
    commitmentTotal: "₹3,60,000",
    commitmentMonths: 18,
    bestFor:
      "Retail stores, clothing brands, food businesses, product manufacturers and online sellers.",
    spotlight: true,
    distinctDark: true,
    pagesLimit: "Custom store scope",
    updateQuota: "Unlimited minor updates",
    backupFrequency: "Daily DB & site backups",
    supportSla: "Unlimited / Instant",
    cardHighlights: [
      "Custom storefront, product catalogue, cart & customer login",
      "Checkout, payment gateway, order & inventory management",
      "Coupons, shipping integration & store admin dashboard",
    ],
    maintenanceHighlights: [
      "Daily DB/site backups & unlimited minor update requests",
      "Payment gateway, cart, checkout & inventory workflow checks",
      "Unlimited / Instant priority support",
    ],
    websiteFeatures: [
      "Custom e-commerce website design",
      "Product catalogue and categories",
      "Product details and image galleries",
      "Shopping cart",
      "Customer registration and login",
      "Checkout system",
      "Payment gateway integration",
      "Order management",
      "Inventory management",
      "Coupon and discount management",
      "Shipping integration where supported",
      "Admin dashboard",
      "Order confirmation notifications",
      "Responsive shopping experience",
    ],
    monthlyMaintenance: [
      "Daily database and website backups",
      "Security and software updates",
      "Unlimited minor content update requests",
      "Product and catalogue maintenance within the agreed quota",
      "Payment gateway functionality checks",
      "Cart and checkout testing",
      "Order workflow testing",
      "Inventory functionality checks",
      "Performance and uptime monitoring",
      "Monthly maintenance and technical report",
      "Unlimited / Instant priority support",
    ],
    scopeNote:
      "Product uploads, major catalogue restructuring, custom features and transaction-related fees must be separately scoped.",
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: "Monthly Maintenance",
    starter: "₹3,000",
    essential: "₹5,000",
    business: "₹7,000",
    professional: "₹10,000",
    premium: "₹15,000",
    ecommerce: "₹20,000",
  },
  {
    feature: "18-Month Commitment",
    starter: "₹54,000",
    essential: "₹90,000",
    business: "₹1,26,000",
    professional: "₹1,80,000",
    premium: "₹2,70,000",
    ecommerce: "₹3,60,000",
  },
  {
    feature: "Responsive Design",
    starter: "✓",
    essential: "✓",
    business: "✓",
    professional: "✓",
    premium: "✓",
    ecommerce: "✓",
  },
  {
    feature: "Custom UI/UX",
    starter: "Basic",
    essential: "Standard",
    business: "Advanced",
    professional: "Advanced",
    premium: "Premium",
    ecommerce: "Premium",
  },
  {
    feature: "Main Pages (Planning Limit)",
    starter: "1",
    essential: "5",
    business: "8",
    professional: "12",
    premium: "20",
    ecommerce: "As scoped",
  },
  {
    feature: "Animations & Interactions",
    starter: "Basic",
    essential: "Basic",
    business: "Advanced",
    professional: "Advanced",
    premium: "Premium",
    ecommerce: "Premium",
  },
  {
    feature: "WhatsApp Integration",
    starter: "✓",
    essential: "✓",
    business: "✓",
    professional: "✓",
    premium: "✓",
    ecommerce: "✓",
  },
  {
    feature: "Contact / Enquiry Forms",
    starter: "—",
    essential: "✓",
    business: "✓",
    professional: "Advanced",
    premium: "Advanced",
    ecommerce: "Advanced",
  },
  {
    feature: "Portfolio / Gallery",
    starter: "—",
    essential: "Basic",
    business: "✓",
    professional: "✓",
    premium: "Advanced",
    ecommerce: "Product catalogue",
  },
  {
    feature: "CMS / Admin Panel",
    starter: "—",
    essential: "—",
    business: "Optional",
    professional: "✓",
    premium: "✓",
    ecommerce: "✓",
  },
  {
    feature: "Blog Management",
    starter: "—",
    essential: "—",
    business: "—",
    professional: "✓",
    premium: "✓",
    ecommerce: "Optional",
  },
  {
    feature: "Basic SEO Setup",
    starter: "—",
    essential: "—",
    business: "✓",
    professional: "✓",
    premium: "✓",
    ecommerce: "✓",
  },
  {
    feature: "Advanced SEO Setup",
    starter: "—",
    essential: "—",
    business: "Basic",
    professional: "✓",
    premium: "✓",
    ecommerce: "✓",
  },
  {
    feature: "Analytics Integration",
    starter: "—",
    essential: "—",
    business: "Basic",
    professional: "✓",
    premium: "✓",
    ecommerce: "✓",
  },
  {
    feature: "Payment Integration",
    starter: "—",
    essential: "—",
    business: "—",
    professional: "Optional",
    premium: "Optional",
    ecommerce: "✓",
  },
  {
    feature: "Shopping Cart",
    starter: "—",
    essential: "—",
    business: "—",
    professional: "—",
    premium: "Optional",
    ecommerce: "✓",
  },
  {
    feature: "Order Management",
    starter: "—",
    essential: "—",
    business: "—",
    professional: "—",
    premium: "Optional",
    ecommerce: "✓",
  },
  {
    feature: "Monthly Update Quota",
    starter: "Up to 2",
    essential: "Up to 3",
    business: "Unlimited",
    professional: "Unlimited",
    premium: "Unlimited",
    ecommerce: "Unlimited",
  },
  {
    feature: "Backup Frequency",
    starter: "—",
    essential: "—",
    business: "Weekly off-site",
    professional: "Daily*",
    premium: "Daily off-site",
    ecommerce: "Daily DB + site",
  },
  {
    feature: "Dedicated Maintenance & Support",
    starter: "2 working days",
    essential: "2 working days",
    business: "Unlimited / Instant",
    professional: "Unlimited / Instant",
    premium: "Unlimited / Instant",
    ecommerce: "Unlimited / Instant",
  },
];

export const MAINTENANCE_PILLARS: MaintenancePillar[] = [
  {
    id: "security-management",
    title: "Security Management",
    description:
      "Protecting the website through regular security checks, vulnerability patches, and dependency/software updates.",
    icon: "shield",
  },
  {
    id: "backup-recovery",
    title: "Backup & Recovery",
    description:
      "Maintaining scheduled website and database backups so critical data can be restored cleanly in case of technical failures.",
    icon: "database",
  },
  {
    id: "performance-monitoring",
    title: "Performance Monitoring",
    description:
      "Checking loading speed, uptime reliability, broken links, and ongoing website optimization.",
    icon: "gauge",
  },
  {
    id: "content-management",
    title: "Content Management",
    description:
      "Updating text, images, banners, business details, and service highlights within your agreed monthly update quota.",
    icon: "file-edit",
  },
  {
    id: "website-functionality",
    title: "Website Functionality",
    description:
      "Routine testing of forms, navigation, mobile responsiveness, integrations, checkout flows, and core features.",
    icon: "check-square",
  },
  {
    id: "technical-assistance",
    title: "Technical Assistance",
    description:
      "Dedicated support for website-related issues aligned with the response SLA of your selected maintenance plan.",
    icon: "headset",
  },
];

export const COMMERCIAL_TERMS: CommercialTermItem[] = [
  { item: "Development charges", term: "Waived under the maintenance agreement" },
  { item: "Minimum contract", term: "18 months" },
  { item: "Maintenance billing", term: "Monthly" },
  { item: "Domain registration", term: "Client pays yearly" },
  { item: "Hosting services", term: "Client pays yearly" },
  {
    item: "SSL certificate",
    term: "Included only if supported by selected hosting/provider; paid certificates extra",
  },
  { item: "Third-party subscriptions", term: "Client pays separately" },
  { item: "GST", term: "Additional as applicable" },
  { item: "Additional features", term: "Quoted separately" },
  { item: "Major redesign", term: "Separate quotation" },
  {
    item: "Website ownership",
    term: "Client ownership subject to contract and payment terms",
  },
];

export const COMPLIMENTARY_DEVELOPMENT_INCLUSIONS: string[] = [
  "Initial website design and development",
  "Agreed pages and functionalities",
  "Responsive implementation across mobile, tablet and desktop",
  "Initial deployment and launch",
  "Basic SEO setup according to the selected package",
];

export const MAINTENANCE_EXCLUSIONS: string[] = [
  "New website development or complete redesign",
  "Unlimited new pages or unplanned structural changes",
  "Unlimited product uploads or major catalogue restructuring",
  "Major feature development or custom backend builds",
  "Paid plugins and premium software licences",
  "Paid advertising, content writing or ongoing marketing campaigns",
  "Domain registration and yearly hosting renewals",
  "Payment gateway transaction charges",
  "Third-party API usage fees",
];

export const MINOR_UPDATE_DEFINITION =
  "Minor update requests cover small text, image, banner, or contact-detail replacements within your monthly quota — not new pages or new functionality.";

export function getPlanById(planId: PricingPlanId): PricingPlan {
  return PRICING_PLANS.find((p) => p.id === planId) ?? PRICING_PLANS[2];
}
