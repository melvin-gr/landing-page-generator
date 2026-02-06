export type Purpose =
  | 'product-launch'
  | 'saas-app'
  | 'portfolio'
  | 'event'
  | 'restaurant-cafe'
  | 'agency-studio'
  | 'newsletter-blog'
  | 'coming-soon'
  | 'e-commerce'
  | 'fitness-wellness'
  | 'education-course'
  | 'real-estate';

export type Vibe =
  | 'clean-minimal'
  | 'bold-playful'
  | 'dark-techy'
  | 'warm-friendly'
  | 'corporate-professional'
  | 'luxury-elegant'
  | 'retro-vintage'
  | 'nature-organic';

export interface ColorPalette {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
}

export interface FontPairing {
  id: string;
  name: string;
  heading: string;
  body: string;
  headingWeight: number;
  bodyWeight: number;
}

export type SectionType =
  | 'hero'
  | 'features'
  | 'testimonials'
  | 'pricing'
  | 'faq'
  | 'cta'
  | 'about'
  | 'gallery'
  | 'contact'
  | 'stats'
  | 'partners'
  | 'footer';

export type HeroLayout =
  | 'centered'
  | 'split-left'
  | 'split-right'
  | 'full-background'
  | 'gradient-background'
  | 'minimal';

export interface SectionConfig {
  type: SectionType;
  enabled: boolean;
  order: number;
}

export interface GeneratedContent {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  features: {
    icon: string;
    title: string;
    description: string;
  }[];
  testimonials: {
    name: string;
    role: string;
    quote: string;
    initial: string;
  }[];
  pricing: {
    tiers: {
      name: string;
      price: string;
      period: string;
      features: string[];
      highlighted: boolean;
      cta: string;
    }[];
  };
  faq: {
    question: string;
    answer: string;
  }[];
  cta: {
    headline: string;
    subheadline: string;
    buttonText: string;
  };
  about: {
    description: string;
    team: {
      name: string;
      role: string;
      initial: string;
    }[];
  };
  stats: {
    number: string;
    label: string;
  }[];
  contact: {
    heading: string;
    subheading: string;
  };
  gallery: {
    description: string;
    gradient: string;
  }[];
  partners: {
    name: string;
  }[];
  footer: {
    columns: {
      title: string;
      links: string[];
    }[];
    copyright: string;
  };
}

export interface LandingPageConfig {
  purpose: Purpose | null;
  vibe: Vibe | null;
  colorPalette: ColorPalette | null;
  fontPairing: FontPairing | null;
  sections: SectionConfig[];
  heroLayout: HeroLayout;
  businessName: string;
  tagline: string;
  ctaText: string;
  generatedContent: GeneratedContent | null;
  isGenerating: boolean;
}
