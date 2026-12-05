export interface ClientProject {
  id: string;
  number: string;
  name: string;
  category: string;
  industryLabel: string;
  tagline: string;
  shortDescription: string;
  liveUrl: string;
  displayUrl: string;
  desktopImage: string;
  secondaryDesktopImage: string;
  mobileImage: string;
  accentHex: string;
  scope: string[];
  siteObservations: {
    brandFocus: string;
    keySections: string[];
    userExperience: string;
  };
}

/**
 * Add new client projects to this array to expand the portfolio
 * without modifying any layout or showcase components.
 */
export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "sri-dhuthi-enterprises",
    number: "01",
    name: "Sri Dhuthi Enterprises",
    category: "Business / Enterprise Website",
    industryLabel: "Enterprise",
    tagline: "Preserving Nature, Delivering Nutrition.",
    shortDescription:
      "A professional digital presence developed to showcase the business, its offerings, and establish a strong online identity.",
    liveUrl: "https://sridhuthi-enterprises.vercel.app/",
    displayUrl: "sridhuthi-enterprises.vercel.app",
    desktopImage: "/projects/sri-dhuthi-desktop.png",
    secondaryDesktopImage: "/projects/sri-dhuthi-desktop-2.png",
    mobileImage: "/projects/sri-dhuthi-mobile.png",
    accentHex: "#1D4ED8",
    scope: [
      "Corporate Brand Website",
      "Filterable Product Catalog (Powders & Flakes)",
      "Quote Request & Catalog Flow",
      "Responsive Mobile & WhatsApp Integration",
    ],
    siteObservations: {
      brandFocus:
        "Manufacturer and exporter of 100% natural dehydrated vegetable, fruit, and food powders based in Tekkali, Andhra Pradesh.",
      keySections: [
        "Glassmorphic hero with direct Explore Products & Request Quote CTAs",
        "Company overview highlighting Tech-Driven processing, Quality Control, and Global Supply",
        "Interactive Product Portfolio with category filtering (All, Powders, Flakes) and per-product quote triggers",
        "Commitment pillars covering modern facility, custom packaging, and eco-conscious manufacturing",
      ],
      userExperience:
        "Clean light surface with high-contrast cobalt typography, clear B2B buyer pathways, and one-tap WhatsApp inquiry access across desktop and mobile.",
    },
  },
  {
    id: "dluxus-interiors",
    number: "02",
    name: "D'Luxus Interiors",
    category: "Interior Design / Luxury Interiors",
    industryLabel: "Interior Design",
    tagline: "Luxury Kitchens & Wardrobes, Designed Around You.",
    shortDescription:
      "A premium interior design website focused on presenting interior projects, services, visual aesthetics, and the brand experience.",
    liveUrl: "https://dluxus-blond.vercel.app/",
    displayUrl: "dluxus-blond.vercel.app",
    desktopImage: "/projects/dluxus-desktop.png",
    secondaryDesktopImage: "/projects/dluxus-desktop-2.png",
    mobileImage: "/projects/dluxus-mobile.png",
    accentHex: "#B5C900",
    scope: [
      "Luxury Interior Brand Experience",
      "Multi-Step Studio Consultation Flow",
      "Modular Kitchen & Wardrobe Showcase",
      "Mobile-Optimized Lead Capture",
    ],
    siteObservations: {
      brandFocus:
        "Architectural joinery, factory-precision modular kitchens, and German sliding wardrobes studio in Visakhapatnam (Madhurawada Experience Studio).",
      keySections: [
        "Split editorial hero pairing full-bleed interior photography with a two-step consultation booking form",
        "Bespoke Collections showcase covering Island & Parallel Kitchens, Walk-In Dressing Suites, and Smoked Glass Suites",
        "Structured Interior Design Expertise & Integrated Product Solutions breakdown",
        "Step-by-step DLUXUS Interior Journey from Discovery to Installation & Handover",
      ],
      userExperience:
        "Deep architectural charcoal and crisp off-white contrast with high-visibility consultation CTAs, sticky mobile consultation bar, and structured product navigation.",
    },
  },
  {
    id: "trupthi",
    number: "03",
    name: "TRUPTHI",
    category: "Organic Food / Restaurant",
    industryLabel: "Food & Restaurant",
    tagline: "ప్రకృతి నుంచి... పళ్ళెం వరకు — Pure Natural Food. Authentic Telugu Taste.",
    shortDescription:
      "A digital experience celebrating traditional Telugu vegetarian cuisine, natural ingredients, authentic food culture, and restaurant services.",
    liveUrl: "https://trupthi123.vercel.app/",
    displayUrl: "trupthi123.vercel.app",
    desktopImage: "/projects/trupthi-desktop.png",
    secondaryDesktopImage: "/projects/trupthi-desktop-2.png",
    mobileImage: "/projects/trupthi-mobile.png",
    accentHex: "#2F6B3B",
    scope: [
      "Bilingual Telugu & English Hospitality UI",
      "Brand Intro & Cultural Storytelling",
      "Natural Ingredient & Sourcing Grid",
      "Menu & Visit Exploration Experience",
    ],
    siteObservations: {
      brandFocus:
        "Traditional Telugu vegetarian restaurant celebrating pure bilona A2 desi cow ghee, clay-pot slow cooking, and banana-leaf dining.",
      keySections: [
        "Custom animated brand reveal introducing the bilingual Telugu & English identity",
        "Deep forest-green hero featuring Grand Andhra Bhojanam photography and culinary highlights",
        "The Trupthi Experience natural sourcing showcase (A2 Cow Milk & Ghee, Desi Rice, Millets, Bull-Driven Oils, Clay Pots)",
        "From Nature to Plate signature journey detailing farm-fresh sourcing to table service",
      ],
      userExperience:
        "Warm ivory and deep botanical green aesthetic that balances authentic Telugu cultural script with effortless menu discovery on desktop and mobile.",
    },
  },
];
