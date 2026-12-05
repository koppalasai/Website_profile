export type ProjectPlanId =
  | "starter"
  | "essential"
  | "business"
  | "professional"
  | "premium"
  | "ecommerce";

export interface ProjectPricingTier {
  planId: ProjectPlanId;
  planName: string;
  monthlyFee: string;
  commitmentTotal: string;
  rationale: string;
}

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
  featured?: boolean;
  pricingTier: ProjectPricingTier;
  heroSpotlight?: {
    titleLine1: string;
    titleLine2: string;
    description: string;
  };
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
 * Projects marked `featured: true` (or the first 3) appear immediately;
 * remaining projects are revealed smoothly via "Show More Projects".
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
    featured: true,
    pricingTier: {
      planId: "professional",
      planName: "Professional Plan",
      monthlyFee: "₹10,000",
      commitmentTotal: "₹1,80,000",
      rationale:
        "B2B corporate presence with filterable product catalog, per-product quote workflows & conversion-ready enquiry flows.",
    },
    heroSpotlight: {
      titleLine1: "Sri Dhuthi Enterprises.",
      titleLine2: "Nature & Nutrition.",
      description:
        "A corporate B2B website for 100% natural dehydrated food powders — engineered with a filterable product catalog, quote workflows, and global export credibility.",
    },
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
    tagline: "Customized Sliding Door Wardrobes & Modular Kitchens.",
    shortDescription:
      "A premium interior design website focused on presenting bespoke modular kitchens, customized sliding door wardrobes, studio collections, and co-creation consultations.",
    liveUrl: "https://dluxus.vercel.app/",
    displayUrl: "dluxus.vercel.app",
    desktopImage: "/projects/dluxus-v2-desktop.png",
    secondaryDesktopImage: "/projects/dluxus-v2-desktop-2.png",
    mobileImage: "/projects/dluxus-v2-mobile.png",
    accentHex: "#B5C900",
    featured: true,
    pricingTier: {
      planId: "business",
      planName: "Business Plan",
      monthlyFee: "₹7,000",
      commitmentTotal: "₹1,26,000",
      rationale:
        "Custom interior studio UI/UX, bespoke collection galleries, brand partners showcase & multi-step consultation flow.",
    },
    heroSpotlight: {
      titleLine1: "D'Luxus Interiors.",
      titleLine2: "Kitchens & Wardrobes.",
      description:
        "A premium interior design platform for Visakhapatnam's Co-Creation Studio — showcasing bespoke modular collections, customized sliding wardrobes, and consultation booking.",
    },
    scope: [
      "Luxury Interior Brand Experience",
      "Multi-Step Studio Consultation Flow",
      "Modular Kitchen & Wardrobe Showcase",
      "Mobile-Optimized Lead Capture",
    ],
    siteObservations: {
      brandFocus:
        "Bespoke modular kitchens, customized sliding door wardrobes, pivot doors, and German-grade architectural joinery with 40+ live displays at Madhurawada, Visakhapatnam.",
      keySections: [
        "Split editorial hero featuring customized sliding wardrobe messaging, interactive studio guide, and a two-step consultation form",
        "Bespoke Collections showcase covering Island & Parallel Kitchens, Walk-In Dressing Suites, and Smoked Glass Suites",
        "Joinery Specializations & Standards alongside World-Class Brand Partners (Blum, Hafele & Hettich)",
        "The Dluxus Design & Delivery Process from Initial Consultation and 3D Space Planning to Factory Manufacturing and Handover",
      ],
      userExperience:
        "Deep architectural charcoal and crisp off-white contrast with high-visibility co-creation CTAs, sticky mobile consultation bar, and structured product navigation.",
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
    featured: true,
    pricingTier: {
      planId: "essential",
      planName: "Essential Plan",
      monthlyFee: "₹5,000",
      commitmentTotal: "₹90,000",
      rationale:
        "Custom restaurant brand experience featuring Telugu & English storytelling, ingredient grid & menu discovery.",
    },
    heroSpotlight: {
      titleLine1: "TRUPTHI Dining.",
      titleLine2: "Pure Telugu Cuisine.",
      description:
        "A bilingual Telugu & English hospitality experience celebrating traditional vegetarian cuisine, A2 bilona desi cow ghee, clay-pot cooking, and banana-leaf feasts.",
    },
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
  {
    id: "roastery-coffee-house",
    number: "04",
    name: "Roastery Coffee House",
    category: "Specialty Coffee / Hospitality & E-commerce",
    industryLabel: "Specialty Coffee",
    tagline: "Experience Modern Indian Speciality Coffee.",
    shortDescription:
      "A rich hospitality and direct-to-consumer storefront showcasing Indian specialty coffee blends, café locations, ritual memberships, and home-brewing guides.",
    liveUrl: "https://roastery-coffee-house.vercel.app/",
    displayUrl: "roastery-coffee-house.vercel.app",
    desktopImage: "/projects/roastery-desktop.png",
    secondaryDesktopImage: "/projects/roastery-desktop-2.png",
    mobileImage: "/projects/roastery-mobile.png",
    accentHex: "#7A1C1C",
    featured: false,
    pricingTier: {
      planId: "ecommerce",
      planName: "E-Commerce Plan",
      monthlyFee: "₹20,000",
      commitmentTotal: "₹3,60,000",
      rationale:
        "Direct-to-consumer coffee storefront featuring product catalogue, shopping cart & pan-India shipping workflow.",
    },
    scope: [
      "Hospitality & D2C Storefront",
      "Cafe Locations & Menu Discovery",
      "Ritual Membership & Brew Guides",
      "Cart & Pan-India Shipping Flow",
    ],
    siteObservations: {
      brandFocus:
        "Modern Indian specialty coffee roaster and café brand serving fresh brews across Indian cafés and shipping roasted beans nationwide for home brewing.",
      keySections: [
        "Editorial hero banner featuring Ritual Membership, Brew Guide, and online coffee storefront navigation",
        "Why Roastery brand pillars highlighting signature coffees, warm café architecture, and 80+ scored beans",
        "Our Cafés discovery band, Featured In press section, and full Roastery Cafe Menu access",
        "Shopping cart header integration with mobile slide-out navigation and WhatsApp support",
      ],
      userExperience:
        "Warm roasted-crimson and cream palette pairing inviting hospitality photography with crisp e-commerce navigation across desktop and mobile.",
    },
  },
  {
    id: "ar-homes",
    number: "05",
    name: "AR Homes",
    category: "Real Estate / Luxury Residential",
    industryLabel: "Real Estate",
    tagline: "Where Living Finds Its True Balance.",
    shortDescription:
      "An architectural real estate showcase presenting luxury apartments in Hyderabad, premium villas in Vijayawada, completed towers, and homeowner stories.",
    liveUrl: "https://arhomes-sage.vercel.app/",
    displayUrl: "arhomes-sage.vercel.app",
    desktopImage: "/projects/arhomes-desktop.png",
    secondaryDesktopImage: "/projects/arhomes-desktop-2.png",
    mobileImage: "/projects/arhomes-mobile.png",
    accentHex: "#0F4C81",
    featured: false,
    pricingTier: {
      planId: "premium",
      planName: "Premium Plan",
      monthlyFee: "₹15,000",
      commitmentTotal: "₹2,70,000",
      rationale:
        "Multi-community residential portal featuring ongoing/completed portfolios, EMI calculator tool & NRI inquiry portal.",
    },
    scope: [
      "Real Estate Brand & Project Showcase",
      "Ongoing & Completed Property Portfolios",
      "Site Visit & Enquiry Workflows",
      "EMI Calculator & NRI Corner",
    ],
    siteObservations: {
      brandFocus:
        "Residential developer building luxury 2, 3 & 4 BHK apartments in Kollur, Hyderabad and premium villas in Vijayawada.",
      keySections: [
        "Full-bleed architectural hero carousel featuring AR Homes Altura, Rise, and Signature Villas with regulatory details",
        "Why AR Homes overview paired with completed residential communities (VR Towers, Lotus, AR Towers, Jasmine, Sai Residency)",
        "Homeowner testimonials, site visit booking CTAs, and dedicated EMI Calculator & NRI Corner tools",
        "Persistent Enquiry Now drawer, direct call, and WhatsApp lead capture across viewports",
      ],
      userExperience:
        "Deep architectural blue and serene daylight visual system built to inspire buyer trust and make project exploration effortless on mobile and desktop.",
    },
  },
  {
    id: "bontrue",
    number: "06",
    name: "BONTRUE",
    category: "Luxury Furniture / Retail & E-commerce",
    industryLabel: "Retail & E-commerce",
    tagline: "Furniture Redefining Spaces.",
    shortDescription:
      "A modern luxury furniture e-commerce storefront showcasing curated living, dining, and bedroom collections with search, wishlist, and store locator flows.",
    liveUrl: "https://bontruein.vercel.app/",
    displayUrl: "bontruein.vercel.app",
    desktopImage: "/projects/bontruein-desktop.png",
    secondaryDesktopImage: "/projects/bontruein-desktop-2.png",
    mobileImage: "/projects/bontruein-mobile.png",
    accentHex: "#3D2B1F",
    featured: false,
    pricingTier: {
      planId: "ecommerce",
      planName: "E-Commerce Plan",
      monthlyFee: "₹20,000",
      commitmentTotal: "₹3,60,000",
      rationale:
        "Luxury furniture online store featuring collection navigation, live product search, wishlist & slide-over cart.",
    },
    scope: [
      "Luxury Furniture E-commerce UI",
      "Collection & Room Category Browsing",
      "Search, Wishlist & Shopping Cart",
      "BonCare Warranty & Store Locator",
    ],
    siteObservations: {
      brandFocus:
        "Hyderabad-based premium and luxury furniture store offering curated sofas, dining tables, beds, and end-to-end pre and post-sales care.",
      keySections: [
        "Minimal editorial header with mega-menu, live search suggestions, wishlist, store locator, and slide-over shopping cart",
        "Shop By Collection icon strip spanning Sofas, Dining Tables, Beds, Coffee Tables, and Lounge Chairs",
        "Room lifestyle showcases (Living, Dining, Bedroom) and featured product cards with transparent pricing",
        "Essence of Bontrue and BonCare service assurances highlighting warranty and on-demand support",
      ],
      userExperience:
        "Gallery-like neutral canvas that lets luxury furniture photography and clean product typography shine on both wide screens and mobile devices.",
    },
  },
  {
    id: "avanthi-academy",
    number: "07",
    name: "Avanthi's Research & Technological Academy",
    category: "Education / Engineering & Management Academy",
    industryLabel: "Education",
    tagline: "Engineering Excellence. Research with Purpose. Education for Impact.",
    shortDescription:
      "An institutional academic portal presenting AICTE-approved engineering and management programs, official exam circulars, campus disclosures, and admissions.",
    liveUrl: "https://avanthi-sand.vercel.app/",
    displayUrl: "avanthi-sand.vercel.app",
    desktopImage: "/projects/avanthi-desktop.png",
    secondaryDesktopImage: "/projects/avanthi-desktop-2.png",
    mobileImage: "/projects/avanthi-mobile.png",
    accentHex: "#7C1119",
    featured: false,
    pricingTier: {
      planId: "premium",
      planName: "Premium Plan",
      monthlyFee: "₹15,000",
      commitmentTotal: "₹2,70,000",
      rationale:
        "Multi-section institutional academic portal with exam cell circulars, downloadable PDFs, departments & disclosures.",
    },
    scope: [
      "Institutional Academic Website",
      "Official Exam Notifications & PDFs",
      "Departments, Research & IQAC Portals",
      "Admissions & Mandatory Disclosures",
    ],
    siteObservations: {
      brandFocus:
        "Avanthi's Research & Technological Academy (ARTA), Bhogapuram, Vizianagaram — AICTE-approved and JNTU-GV affiliated engineering & management academy established in 2008.",
      keySections: [
        "Structured academic header with quick Admissions, Fee Payment, Exam Updates, Grievance Cell, and Mandatory Disclosures links",
        "Hero showcasing campus engineering prototypes, AICTE/JNTU-GV/AISHE credentials, and direct Explore Academics & Admissions Enquiry CTAs",
        "Official Notifications & Exam Cell bulletin with downloadable timetable circulars and priority notices",
        "Evidence-backed institutional overview detailing campus acreage, library repository, industry MoUs, and transport fleet",
      ],
      userExperience:
        "Authoritative maroon-and-ivory academic design engineered for rapid notice access by students, parents, and prospective applicants on mobile.",
    },
  },
];
