export type LinkItem = {
  label: string;
  href: string;
};

export type ImageAsset = {
  src: string;
  alt: string;
};

export type CTA = LinkItem & {
  variant?: "primary" | "secondary" | "text";
};

export type Metric = {
  value: string;
  label: string;
};

export type ServiceItem = {
  title: string;
  description: string;
  bullets?: string[];
  icon?: string;
  href?: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  company?: string;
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

export type SocialLink = {
  label: string;
  href: string;
};

export type LandingConfig = {
  site: {
    language: string;
    businessName: string;
    legalName?: string;
    tagline: string;
    metaTitle: string;
    metaDescription: string;
    city: string;
  };
  brand: {
    logoText: string;
  };
  theme: {
    colors: {
      bg: string;
      surface: string;
      surfaceStrong: string;
      text: string;
      textMuted: string;
      brand: string;
      accent: string;
      border: string;
      highlight: string;
    };
    fonts: {
      heading: string;
      body: string;
    };
    heroStyle: "editorial-split" | "full-bleed";
  };
  navigation: {
    items: LinkItem[];
    primaryCta: CTA;
  };
  hero: {
    eyebrow?: string;
    headline: string;
    subheadline: string;
    primaryCta: CTA;
    secondaryCta?: CTA;
    highlights: string[];
    metrics: Metric[];
    heroImage: ImageAsset;
  };
  trust: {
    title: string;
    badges: string[];
    metrics: Metric[];
  };
  services: {
    eyebrow?: string;
    title: string;
    description: string;
    items: ServiceItem[];
    visual?: ImageAsset;
  };
  about: {
    eyebrow?: string;
    title: string;
    paragraphs: string[];
    bullets: string[];
    stats: Metric[];
    image: ImageAsset;
  };
  process: {
    eyebrow?: string;
    title: string;
    description: string;
    steps: ProcessStep[];
  };
  testimonials: {
    eyebrow?: string;
    title: string;
    description: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow?: string;
    title: string;
    description: string;
    items: FAQItem[];
  };
  cta: {
    title: string;
    description: string;
    primaryCta: CTA;
    secondaryCta?: CTA;
  };
  contact: {
    eyebrow?: string;
    title: string;
    description: string;
    phone: string;
    email: string;
    whatsapp?: string;
    address?: string;
    hours?: string[];
    mapLabel?: string;
    mapUrl?: string;
    socialLinks?: SocialLink[];
    form: {
      submitLabel: string;
      fields: ContactField[];
      disclaimer?: string;
    };
  };
  footer: {
    shortDescription: string;
    links: LinkItem[];
    legalLinks: LinkItem[];
  };
};
