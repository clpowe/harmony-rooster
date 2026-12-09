export type ServiceSlug = "personal-supports" | "respite-care" | "nursing-care" | "foster-home";

export type ServiceLink = {
  label: string;
  href: string;
};

export type ServiceCard = {
  title: string;
  text: string;
};

export type ServiceSection = {
  id: string;
  title: string;
  /** Short summary shown under the heading. */
  intro?: string;
  body?: string[];
  /** Unordered card grid. */
  items?: ServiceCard[];
  /** Ordered process steps. */
  steps?: ServiceCard[];
  link?: ServiceLink;
  cta?: ServiceLink;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServicePageContent = {
  slug: ServiceSlug;
  /** Short name for breadcrumbs, cards and related links. */
  name: string;
  summary: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow?: string;
  heading: string;
  lede: string[];
  eligibility?: {
    id: string;
    body: string[];
    link: ServiceLink;
  };
  primaryCta: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  sections: ServiceSection[];
  faqTitle: string;
  faqs: ServiceFaq[];
  closing: {
    title: string;
    text: string;
    cta: string;
  };
  related: ServiceSlug[];
};
