/**
 * VELOIZ STUDIOS — CENTRAL COMMERCIAL CONFIGURATION (TypeScript)
 * Central source of truth for commercial values and terms.
 */

export interface PackageConfig {
  id: string;
  name: string;
  shortName: string;
  price?: number;
  startingPrice?: number;
  priceFormatted: string;
  paymentType: string;
  deliveryTimeline: string;
  badge: string;
  description: string;
  features?: string[];
  potentialFeatures?: string[];
  infrastructureNote?: string;
  revisionRounds?: number;
  maintenanceMonths?: number;
  prioritySupportDays?: number;
  domainIncluded?: boolean;
  featured?: boolean;
}

export interface DomainPolicyConfig {
  allowanceCapINR: number;
  allowanceCapFormatted: string;
  includesTax: boolean;
  includedYears: number;
  renewalPaidByClient: boolean;
  excludesCom: boolean;
  registrationPlatform: string;
  registrationOwner: "client" | "agency";
  eligibleExtensions: string[];
  disclaimer: string;
}

export interface HostingPolicyConfig {
  staticIncluded: boolean;
  staticPlatformDefault: string;
  staticEligibleTypes: string[];
  staticWording: string;
  dynamicWording: string;
  disclaimer: string;
}

export interface MaintenancePolicyConfig {
  complimentaryMonths: number;
  carePlanMonthlyPrice: number;
  carePlanMonthlyFormatted: string;
  isOptional: boolean;
  autoEnrolment: boolean;
  wording: string;
  included: string[];
  notIncluded: string[];
}

export interface AddOnConfig {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  description: string;
}

export interface CampaignOffer {
  id: string;
  name: string;
  price: number;
  priceFormatted: string;
  domainIncluded: boolean;
  deliveryTimeline: string;
  features: string[];
  domainNote?: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    legalName: string;
    tagline: string;
    location: string;
    email: string;
    phone: string;
    phoneFormatted: string;
    phoneDigits: string;
    canonicalUrl: string;
    socials: {
      instagram: string;
      linkedin: string;
      github: string;
    };
  };
  packages: {
    starter: PackageConfig;
    business: PackageConfig;
    custom: PackageConfig;
  };
  domainPolicy: DomainPolicyConfig;
  hostingPolicy: HostingPolicyConfig;
  maintenancePolicy: MaintenancePolicyConfig;
  addOns: AddOnConfig[];
  campaign: {
    name: string;
    slug: string;
    tagline: string;
    subtext: string;
    basic: CampaignOffer;
    premium: CampaignOffer;
  };
}

export const SITE_CONFIG: SiteConfig = {
  brand: {
    name: "Veloiz Studios",
    legalName: "Veloiz Studios",
    tagline: "We build websites that mean business. Sharp design, real results.",
    location: "Pune, Maharashtra, India",
    email: "moizshaikh.develops@gmail.com",
    phone: "+91 92723 76594",
    phoneFormatted: "+91-9272376594",
    phoneDigits: "919272376594",
    canonicalUrl: "https://veloizstudios.in",
    socials: {
      instagram: "https://www.instagram.com/veloizstudios/",
      linkedin: "https://www.linkedin.com/company/veloiz-studios/",
      github: "https://github.com/Veloiz-Studios"
    }
  },

  packages: {
    starter: {
      id: "starter",
      name: "Starter Website",
      shortName: "Starter",
      price: 4999,
      priceFormatted: "₹4,999",
      paymentType: "One-time project fee",
      deliveryTimeline: "3–7 business days",
      badge: "Essential",
      description: "A professional single-page website designed to establish your business online, showcase your services and make it easier for customers to contact you.",
      features: [
        "Single-page premium website",
        "Premium custom design",
        "Mobile-responsive layout",
        "WhatsApp integration",
        "Standard contact enquiry form",
        "Google Maps integration or location section",
        "Basic SEO setup",
        "SSL/HTTPS configuration",
        "First-year standard non-.com domain included (up to ₹1,000 allowance cap inc. tax)",
        "One revision round",
        "Three months complimentary maintenance after launch",
        "Static website hosting and deployment included for eligible brochure websites"
      ],
      revisionRounds: 1,
      maintenanceMonths: 3,
      domainIncluded: true
    },

    business: {
      id: "business",
      name: "Business Website",
      shortName: "Business",
      price: 9999,
      priceFormatted: "₹9,999",
      paymentType: "One-time project fee",
      deliveryTimeline: "7–15 business days",
      badge: "Most Popular",
      featured: true,
      description: "A more comprehensive website experience designed to showcase your business in greater detail, organise your services and create a stronger customer journey.",
      features: [
        "Everything in Starter, plus:",
        "Multi-page custom website structure",
        "Premium UI/UX design",
        "Gallery section",
        "Testimonials section",
        "Competitor research",
        "Conversion-focused design",
        "Enhanced SEO structure",
        "Two revision rounds",
        "30 days of priority support",
        "Three months complimentary maintenance after launch",
        "Static website hosting and deployment included for eligible brochure websites"
      ],
      revisionRounds: 2,
      prioritySupportDays: 30,
      maintenanceMonths: 3,
      domainIncluded: true
    },

    custom: {
      id: "custom",
      name: "Custom Website / Web Application",
      shortName: "Custom",
      startingPrice: 19999,
      priceFormatted: "₹19,999+",
      paymentType: "Project-based quotation",
      deliveryTimeline: "15–30+ business days",
      badge: "Tailored",
      description: "Custom digital solutions built around your business requirements, from advanced websites to database-powered applications and business software. Each project is individually scoped and quoted.",
      potentialFeatures: [
        "Everything in the agreed Business website scope, where applicable",
        "Booking and appointment workflows",
        "Blogs & Content Management (CMS) integration",
        "User accounts and client portals",
        "Admin dashboards and role-based access",
        "Database integration and persistence",
        "Advanced custom functionality & third-party APIs",
        "Custom business workflows and automation"
      ],
      infrastructureNote: "Hosting, databases, server-side infrastructure and third-party services are scoped and quoted separately according to project requirements."
    }
  },

  domainPolicy: {
    allowanceCapINR: 1000,
    allowanceCapFormatted: "₹1,000",
    includesTax: true,
    includedYears: 1,
    renewalPaidByClient: true,
    excludesCom: true,
    registrationPlatform: "GoDaddy",
    registrationOwner: "client",
    eligibleExtensions: [".in", ".co.in", ".org.in", ".net.in"],
    disclaimer: "One year of registration for one eligible standard non-.com domain is included up to ₹1,000 including applicable taxes. The domain is registered through the client's own GoDaddy account so ownership remains 100% with the client. .com and premium domains are excluded."
  },

  hostingPolicy: {
    staticIncluded: true,
    staticPlatformDefault: "Cloudflare Pages",
    staticEligibleTypes: [
      "Salon websites",
      "Cafe websites",
      "Restaurant brochure websites",
      "Gym & fitness websites",
      "Clinic & healthcare brochure websites",
      "Coaching & education websites",
      "Local service business websites",
      "Portfolio websites",
      "Informational business websites"
    ],
    staticWording: "Starter and Business packages include static website hosting and deployment for eligible brochure-style websites using a suitable free hosting tier, subject to the hosting provider's current usage limits, policies and terms.",
    dynamicWording: "Dynamic websites and web applications requiring server-side execution, databases, authentication, advanced booking functionality or additional infrastructure are separately scoped. Hosting, database and third-party service costs are disclosed in the project proposal and require client approval.",
    disclaimer: "Included static hosting is dependent on the selected hosting provider's free-plan limits, service availability and terms. Any paid upgrade or recurring third-party infrastructure cost will be proposed separately and requires client approval."
  },

  maintenancePolicy: {
    complimentaryMonths: 3,
    carePlanMonthlyPrice: 499,
    carePlanMonthlyFormatted: "₹499/month",
    isOptional: true,
    autoEnrolment: false,
    wording: "Every eligible website package includes three months of complimentary maintenance after launch. After this period, clients may choose our optional Care Plan at ₹499 per month for ongoing basic website support.",
    included: [
      "Basic technical health checks",
      "Basic website availability checks",
      "Routine deployment assistance",
      "Minor text or image corrections within a defined reasonable allowance",
      "Basic technical assistance"
    ],
    notIncluded: [
      "New website pages",
      "Major redesigns",
      "New functionality",
      "Advanced backend development",
      "Database management",
      "New third-party integrations",
      "Paid hosting & paid subscriptions",
      "Unlimited content updates"
    ]
  },

  addOns: [
    {
      id: "extra-page",
      name: "Extra Page",
      price: 999,
      priceFormatted: "₹999/page",
      description: "Additional custom-designed responsive page matching your website design."
    },
    {
      id: "google-business-profile",
      name: "Google Business Profile Setup",
      price: 799,
      priceFormatted: "₹799",
      description: "Complete Google Business Profile setup, map pin, categories, and business details optimization."
    },
    {
      id: "extra-revision",
      name: "Additional Revision Round",
      price: 499,
      priceFormatted: "₹499",
      description: "One complete structured round of design or copy adjustments beyond included revisions."
    },
    {
      id: "care-plan",
      name: "Care Plan (Monthly Support)",
      price: 499,
      priceFormatted: "₹499/month",
      description: "Ongoing basic technical maintenance, availability checks, and minor updates after your 3 free months."
    }
  ],

  campaign: {
    name: "No-Nonsense November",
    slug: "november",
    tagline: "Your business deserves more than a social media page.",
    subtext: "Get a professionally designed business website at an affordable one-time price — this November only.",
    basic: {
      id: "nov-basic",
      name: "Basic Website",
      price: 999,
      priceFormatted: "₹999",
      domainIncluded: false,
      deliveryTimeline: "3–5 business days",
      features: [
        "Professional one-page website",
        "Business introduction & details",
        "Services showcase",
        "Mobile-responsive design",
        "WhatsApp enquiry button",
        "Eligible static hosting and deployment included",
        "Domain registration not included (use free subdomain or purchase own domain)"
      ]
    },
    premium: {
      id: "nov-premium",
      name: "Premium Website",
      price: 1999,
      priceFormatted: "₹1,999",
      domainIncluded: true,
      deliveryTimeline: "5–7 business days",
      features: [
        "Custom-designed one-page website",
        "Dedicated Services, About & Contact sections",
        "Mobile-responsive layout",
        "WhatsApp enquiry button",
        "Standard contact enquiry form integration",
        "Eligible static hosting and deployment included",
        "First-year standard non-.com domain included within ₹1,000 allowance cap inc. tax"
      ],
      domainNote: "Domain registration completed through client's GoDaddy account. .com and premium domains excluded."
    }
  }
};

export default SITE_CONFIG;
