
export type BrandConfig = {
  name: string;
  primaryColor: string;
  backgroundColor: string;
  logo: string;
  applyUrl: string;

  tagline: string;
  heroTitle?: string;
  heroDescription?: string;

  legalPoints: string[];

  services?: {
    title: string;
    description: string;
    price?: string;
  }[];

  steps?: {
    title: string;
    description: string;
  }[];

  faqs?: {
    question: string;
    answer: string;
  }[];
};
