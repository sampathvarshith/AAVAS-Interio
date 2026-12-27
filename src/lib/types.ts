export type EnquiryStatus = "new" | "contacted" | "site_visit" | "quoted" | "closed";

export interface Category {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  coverImage: string;
  materialFocus: string[];
  sortOrder: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  areaSqft: string;
  timeline: string;
  scope: string;
  summary: string;
  materials: string[];
  highlights: string[];
  coverImage: string;
  videoUrl?: string;
  videoPoster?: string;
  is3dVisualization?: boolean;
  galleryImages: string[];
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  deliverables: string[];
  materials: string[];
  timelineEstimate: string;
  startingNote: string;
  coverImage: string;
  featured: boolean;
  sortOrder: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  categorySlug: string;
  roomType: string;
  materialNote: string;
  imageUrl: string;
  videoUrl?: string;
  featured: boolean;
  sortOrder: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  author: string;
  readTime: string;
  coverImage: string;
  published: boolean;
  publishedAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sortOrder: number;
  published: boolean;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  propertyType: string;
  serviceInterest: string;
  budgetRange: string;
  estimatedMin?: number;
  estimatedMax?: number;
  estimatorPayload?: Record<string, unknown>;
  message: string;
  source: "consultation" | "estimator" | "contact" | "project";
  status: EnquiryStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface EstimatorTier {
  id: "essential" | "signature" | "bespoke";
  name: string;
  subtitle: string;
  ratePerSqft: number;
  kitchenBase: number;
  wardrobePerUnit: number;
  ceilingPerSqft: number;
  timelineWeeks: string;
  finishes: string[];
}

export interface EstimatorConfig {
  currency: "INR";
  minAreaSqft: number;
  maxAreaSqft: number;
  defaultAreaSqft: number;
  propertyMultipliers: Record<string, number>;
  tiers: EstimatorTier[];
  addOns: {
    id: string;
    label: string;
    description: string;
    cost: number;
  }[];
  variancePercent: number;
}

export interface HomepageContent {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  philosophyEyebrow: string;
  philosophyTitle: string;
  philosophyBody: string;
  studioLocation: string;
  studioPhone: string;
  studioEmail: string;
  whatsappNumber: string;
  ctaTitle: string;
  ctaSubtitle: string;
}

export interface SEOMetadataItem {
  route: string;
  title: string;
  description: string;
  keywords: string;
}

export interface MediaAsset {
  id: string;
  filename: string;
  url: string;
  mimeType: string;
  mediaKind: "image" | "video";
  sizeBytes: number;
  createdAt: string;
}

export interface AavasaDatabase {
  categories: Category[];
  projects: Project[];
  services: Service[];
  galleryItems: GalleryItem[];
  blogPosts: BlogPost[];
  faqs: FAQItem[];
  enquiries: Enquiry[];
  estimatorConfig: EstimatorConfig;
  homepageContent: HomepageContent;
  seoMetadata: SEOMetadataItem[];
  mediaAssets: MediaAsset[];
}
