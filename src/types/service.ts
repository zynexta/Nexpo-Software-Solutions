export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServiceFeature {
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface ServiceBenefit {
  title: LocalizedText;
  description: LocalizedText;
}

export interface ServiceFAQ {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ServiceGalleryImage {
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: LocalizedText;
  shortDescription: LocalizedText;
  detailedDescription: LocalizedText;
  overviewPoints: LocalizedText[];
  thumbnailImage: string;
  heroBannerImage: string;
  galleryImages: ServiceGalleryImage[];
  icon: string;
  highlights: LocalizedText[];
  keyFeatures: ServiceFeature[];
  benefits: ServiceBenefit[];
  suitableIndustries: LocalizedText[];
  faqs: ServiceFAQ[];
  whatsappMessage: LocalizedText;
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  featured: boolean;
  displayOrder: number;
}

export interface DraftServiceProposal {
  id: string;
  title: LocalizedText;
  category: string;
  notes: string;
  status: "draft_pending_client_confirmation";
}

export interface HeroSlide {
  id: string;
  serviceSlug: string;
  serviceName: LocalizedText;
  label: LocalizedText;
  headlinePrefix: LocalizedText;
  headlineHighlight: LocalizedText;
  description: LocalizedText;
  primaryCta: {
    label: LocalizedText;
    type: "whatsapp" | "contact";
    whatsappMessage?: LocalizedText;
  };
  secondaryCta: {
    label: LocalizedText;
    href: string;
  };
  image: string;
  imageAlt: LocalizedText;
}

export interface IndustryItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  relevantServiceSlugs: string[];
}
