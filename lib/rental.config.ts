export type RentalPresetKey = "gear" | "car" | "equipment";

export interface RentalThemeConfig {
  primaryColor: string;
  accentColor: string;
}

export interface RentalTerminologyConfig {
  itemSingular: string;
  itemPlural: string;
  categoryLabel: string;
  unitLabel: string;
  ctaLabel: string;
}

export interface RentalHomepageConfig {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroCtaLabel: string;
  servicesEyebrow: string;
  servicesSub: string;
  inventoryEyebrow: string;
  inventorySub: string;
  whyEyebrow: string;
  whyCtaLabel: string;
  howItWorksEyebrow: string;
  howItWorksSub: string;
  firstRentalEyebrow: string;
  firstRentalSub: string;
  pricingEyebrow: string;
  pricingSub: string;
  faqEyebrow: string;
  faqSubtext: string;
}

export interface RentalConfig {
  preset: RentalPresetKey;
  brand: {
    name: string;
    tagline: string;
    supportEmail: string;
    logoPath: string;
    currencySymbol: string;
  };
  terminology: RentalTerminologyConfig;
  theme: RentalThemeConfig;
  homepage: RentalHomepageConfig;
}

const PRESETS: Record<RentalPresetKey, RentalConfig> = {
  gear: {
    preset: "gear",
    brand: {
      name: "RentGrid",
      tagline:
        "The B2B white-label rental platform where businesses list their items and rent directly to customers.",
      supportEmail: "hello@rentgrid.app",
      logoPath: "/logo.png",
      currencySymbol: "$",
    },
    terminology: {
      itemSingular: "Gear",
      itemPlural: "Gear",
      categoryLabel: "Category",
      unitLabel: "day",
      ctaLabel: "Rent Now",
    },
    theme: {
      primaryColor: "#2563eb",
      accentColor: "#f59e0b",
    },
    homepage: {
      heroEyebrow: "B2B White-Label Rental Platform",
      heroTitle: "Your rental business,",
      heroSubtitle: "powered by RentGrid.",
      heroDescription:
        "We give rental providers a ready-to-launch platform to list their items, manage bookings, and rent directly to customers—under their own brand.",
      heroCtaLabel: "Explore live demo",
      servicesEyebrow: "Our services",
      servicesSub:
        "From camera bodies to training equipment, rent it under one roof from providers who already know the kit.",
      inventoryEyebrow: "Full inventory",
      inventorySub:
        "No jargon, no mystery codes. If we do not stock something, we will point you to a trusted specialist who does.",
      whyEyebrow: "A different kind of rental",
      whyCtaLabel: "How it works",
      howItWorksEyebrow: "How it works",
      howItWorksSub:
        "Three things make the difference between a kit that holds you back and one that just works.",
      firstRentalEyebrow: "Your first rental",
      firstRentalSub:
        "Here is exactly how a first booking goes, and what you can expect from start to finish.",
      pricingEyebrow: "Pricing & payments",
      pricingSub:
        "Every rate, deposit, and add-on is shown on the listing. You will never get a surprise bill after the wrap.",
      faqEyebrow: "Good to know",
      faqSubtext:
        "Want to launch your own rental platform? Email hello@gearup.app — our team will help you set it up.",
    },
  },
  car: {
    preset: "car",
    brand: {
      name: "DriveHub",
      tagline: "Flexible car rentals for every journey.",
      supportEmail: "support@drivehub.local",
      logoPath: "/logo.png",
      currencySymbol: "$",
    },
    terminology: {
      itemSingular: "Car",
      itemPlural: "Cars",
      categoryLabel: "Vehicle Type",
      unitLabel: "day",
      ctaLabel: "Book Now",
    },
    theme: {
      primaryColor: "#0f766e",
      accentColor: "#f97316",
    },
    homepage: {
      heroEyebrow: "The DriveHub fleet",
      heroTitle: "Pick the right car.",
      heroSubtitle: "Rent it by the day.",
      heroDescription:
        "Choose your vehicle, check real-time availability, and book from verified providers with transparent pricing.",
      heroCtaLabel: "Browse cars",
      servicesEyebrow: "Our services",
      servicesSub: "Explore vehicles from verified rental providers.",
      inventoryEyebrow: "Full fleet",
      inventorySub: "Transparent daily rates and real-time availability.",
      whyEyebrow: "Why DriveHub",
      whyCtaLabel: "Why DriveHub",
      howItWorksEyebrow: "How it works",
      howItWorksSub: "Pick your dates, book online, and hit the road.",
      firstRentalEyebrow: "Your first booking",
      firstRentalSub: "Simple, fast, and transparent from start to finish.",
      pricingEyebrow: "Pricing & payments",
      pricingSub: "Clear daily rates with secure Stripe checkout.",
      faqEyebrow: "Good to know",
      faqSubtext:
        "Still unsure about something? Email support@drivehub.local — a team member answers, not an automated loop.",
    },
  },
  equipment: {
    preset: "equipment",
    brand: {
      name: "EquipRent",
      tagline: "Reliable tools and equipment on demand.",
      supportEmail: "support@equiprent.local",
      logoPath: "/logo.png",
      currencySymbol: "$",
    },
    terminology: {
      itemSingular: "Equipment",
      itemPlural: "Equipment",
      categoryLabel: "Equipment Type",
      unitLabel: "day",
      ctaLabel: "Reserve Now",
    },
    theme: {
      primaryColor: "#4f46e5",
      accentColor: "#10b981",
    },
    homepage: {
      heroEyebrow: "The EquipRent catalog",
      heroTitle: "Get the right tools.",
      heroSubtitle: "Rent them by the day.",
      heroDescription:
        "Explore verified equipment, check live availability, and reserve what you need with transparent pricing.",
      heroCtaLabel: "Browse equipment",
      servicesEyebrow: "Our services",
      servicesSub: "Explore tools and equipment from verified providers.",
      inventoryEyebrow: "Full catalog",
      inventorySub: "Transparent daily rates and real-time availability.",
      whyEyebrow: "Why EquipRent",
      whyCtaLabel: "Why EquipRent",
      howItWorksEyebrow: "How it works",
      howItWorksSub: "Pick your dates, reserve online, and get to work.",
      firstRentalEyebrow: "Your first rental",
      firstRentalSub: "Simple, fast, and transparent from start to finish.",
      pricingEyebrow: "Pricing & payments",
      pricingSub: "Clear daily rates with secure Stripe checkout.",
      faqEyebrow: "Good to know",
      faqSubtext:
        "Still unsure about something? Email support@equiprent.local — a team member answers, not an automated loop.",
    },
  },
};

const activePreset =
  (process.env.NEXT_PUBLIC_RENTAL_PRESET as RentalPresetKey | undefined) || "gear";

const baseConfig = PRESETS[activePreset] ?? PRESETS.gear;

export const rentalConfig: RentalConfig = {
  ...baseConfig,
  brand: {
    ...baseConfig.brand,
    name: process.env.NEXT_PUBLIC_PLATFORM_NAME || baseConfig.brand.name,
    tagline: process.env.NEXT_PUBLIC_PLATFORM_TAGLINE || baseConfig.brand.tagline,
    currencySymbol:
      process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || baseConfig.brand.currencySymbol,
  },
  theme: {
    primaryColor:
      process.env.NEXT_PUBLIC_PRIMARY_COLOR || baseConfig.theme.primaryColor,
    accentColor:
      process.env.NEXT_PUBLIC_ACCENT_COLOR || baseConfig.theme.accentColor,
  },
};
