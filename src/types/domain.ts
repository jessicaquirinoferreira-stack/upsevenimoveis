export type TransactionType = 'venda' | 'locacao';
export type PropertyCategory = 'Apartamento' | 'Cobertura' | 'Casa' | 'Terreno' | 'Comercial';
export type PropertyStatus = 'published' | 'draft' | 'sold';
export type DevelopmentStage = 'Lançamento' | 'Em construção' | 'Pronto para morar' | 'Projeto especial';
export type LeadStatus = 'Novo' | 'Em atendimento' | 'Agendado' | 'Convertido' | 'Perdido';
export type InstagramMediaType = 'IMAGE' | 'CAROUSEL_ALBUM' | 'VIDEO' | 'REELS';

export interface SiteSettings {
  tenantId: string;
  brandName: string;
  tagline: string;
  subTagline: string;
  instagramHandle: string;
  instagramUrl: string;
  whatsappNumber: string;
  email: string;
  creci: string;
  address: string;
  primaryColor: string;
  accentColor: string;
  heroTitle: string;
  heroSubtitle: string;
  verifiedClientsCount?: number;
  verifiedDealsCount?: number;
  updatedAt: string;
}

export interface Property {
  id: string;
  tenantId: string;
  code: string;
  slug: string;
  title: string;
  transactionType: TransactionType;
  propertyType: PropertyCategory;
  price: number;
  city: string;
  neighborhood: string;
  regionSlug: string;
  address: string;
  builtArea: number;
  totalArea: number;
  bedrooms: number;
  suites: number;
  bathrooms: number;
  parkingSpaces: number;
  condoFee: number;
  iptu: number;
  description: string;
  features: string[];
  differentials: string[];
  images: string[];
  videoUrl: string;
  virtualTourUrl: string;
  exclusive: boolean;
  featured: boolean;
  status: PropertyStatus;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface Development {
  id: string;
  tenantId: string;
  slug: string;
  name: string;
  neighborhood: string;
  city: string;
  developer: string;
  stage: DevelopmentStage;
  description: string;
  startingPrice: number;
  images: string[];
  typologies: string[];
  differentials: string[];
  floorPlanNotes: string;
  published: boolean;
  updatedAt: string;
}

export interface Region {
  id: string;
  tenantId: string;
  slug: string;
  name: string;
  city: string;
  headline: string;
  description: string;
  highlights: string[];
  coverImage: string;
  published: boolean;
  updatedAt: string;
}

export interface Article {
  id: string;
  tenantId: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  coverImage: string;
  author: string;
  publishedAt: string;
  published: boolean;
  updatedAt: string;
}

export interface MarketMetricRow {
  street: string;
  avgPricePerSqm: string;
  peakPricePerSqm: string;
}

export interface MarketReport {
  id: string;
  tenantId: string;
  slug: string;
  title: string;
  region: string;
  source: string;
  referenceDate: string;
  summary: string;
  headlineMetric: string;
  metrics: MarketMetricRow[];
  published: boolean;
  updatedAt: string;
}

export interface VideoItem {
  id: string;
  tenantId: string;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  description: string;
  published: boolean;
  updatedAt: string;
}

export interface InstagramPost {
  id: string;
  tenantId: string;
  permalink: string;
  mediaType: InstagramMediaType;
  mediaUrl: string;
  caption: string;
  category: string;
  publishedDate: string;
  approved: boolean;
  published: boolean;
  updatedAt: string;
}

export interface Lead {
  id: string;
  tenantId: string;
  name: string;
  phone: string;
  email: string;
  interest: string;
  propertyTitle: string;
  region: string;
  source: string;
  status: LeadStatus;
  notes: string;
  lgpdConsent: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  tenantId: string;
  clientName: string;
  serviceType: string;
  propertyRef: string;
  quote: string;
  dateLabel: string;
  published: boolean;
  updatedAt: string;
}

export interface FaqItem {
  id: string;
  tenantId: string;
  category: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
  updatedAt: string;
}

export interface TeamProfile {
  id: string;
  tenantId: string;
  name: string;
  role: string;
  instagramHandle: string;
  bio: string;
  focusRegions: string;
  photoUrl?: string;
  highlights?: string[];
  published: boolean;
  updatedAt: string;
}

export interface AnalyticsEvent {
  id: string;
  tenantId: string;
  eventType: 'page_view' | 'property_view' | 'whatsapp_click';
  targetId: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  tenantId: string;
  actor: string;
  action: string;
  resource: string;
  createdAt: string;
}

export interface LandingPageItem {
  id: string;
  tenantId: string;
  slug: string;
  title: string;
  subtitle: string;
  ctaText: string;
  published: boolean;
  updatedAt: string;
}

export interface AppStoreData {
  settings: SiteSettings;
  properties: Property[];
  developments: Development[];
  regions: Region[];
  articles: Article[];
  marketReports: MarketReport[];
  videos: VideoItem[];
  instagramPosts: InstagramPost[];
  leads: Lead[];
  testimonials: Testimonial[];
  faqs: FaqItem[];
  profiles: TeamProfile[];
  landingPages: LandingPageItem[];
  analytics: AnalyticsEvent[];
  auditLogs: AuditLog[];
}
