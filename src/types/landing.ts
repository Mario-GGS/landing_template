export type LinkItem = {
  label: string;
  href: string;
};

export type CTA = LinkItem & {
  variant?: "primary" | "secondary" | "text";
};

export type NavItem = LinkItem & {
  id?: string;
};

export type LogoVariant = {
  name: string;
  markBg: string;
  markStroke: string;
  markDot: string;
  wordmark: string;
};

export type HeroStat = {
  value: string;
  label: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  bullets: string[];
  index: string;
};

export type ProcessStep = {
  title: string;
  description: string;
  detail: string;
};

export type ProblemItem = {
  title: string;
  description: string;
};

export type ScenarioItem = {
  title: string;
  summary: string;
  outcome: string;
  stack: string[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

export type ContactField = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  placeholder?: string;
  autocomplete?: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href?: string;
};

export type LandingConfig = {
  site: {
    language: string;
    businessName: string;
    legalName?: string;
    tagline: string;
    metaTitle: string;
    metaDescription: string;
  };
  brand: {
    logoText: string;
    logoVariants: Record<string, LogoVariant>;
    activeVariant: string;
  };
  theme: {
    colors: {
      bg: string;
      surface: string;
      surfaceStrong: string;
      text: string;
      textMuted: string;
      brand: string;
      brandStrong: string;
      accent: string;
      accentSoft: string;
      border: string;
      grid: string;
      glow: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
  };
  navigation: {
    items: NavItem[];
    primaryCta: CTA;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: CTA;
    secondaryCta: CTA;
    highlights: string[];
    stats: HeroStat[];
  };
  trust: {
    items: string[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: ServiceItem[];
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: ProcessStep[];
  };
  problems: {
    eyebrow: string;
    title: string;
    description: string;
    items: ProblemItem[];
  };
  scenarios: {
    eyebrow: string;
    title: string;
    description: string;
    items: ScenarioItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: FAQItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: CTA;
    secondaryCta?: CTA;
    channels: ContactChannel[];
    form: {
      endpoint?: string;
      submitLabel: string;
      successMessage: string;
      errorMessage: string;
      disclaimer?: string;
      fields: ContactField[];
    };
  };
  footer: {
    shortDescription: string;
    links: LinkItem[];
    legalLinks: LinkItem[];
  };
};
