// Tipos para o Workflow de Criação de Anúncios

export interface Property {
  id: string;
  type: 'apartment' | 'house' | 'commercial' | 'land';
  title: string;
  description: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  parkingSpaces: number;
  address: {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
  };
  features: string[];
  images: string[];
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface AdTemplate {
  id: string;
  name: string;
  type: 'apartment' | 'house' | 'commercial' | 'land';
  category: 'basic' | 'premium' | 'social';
  description: string;
  layout: AdLayoutBlock[];
  thumbnail: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdLayoutBlock {
  id: string;
  type: 'header' | 'image' | 'description' | 'features' | 'price' | 'contact' | 'location' | 'gallery';
  content: any;
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  style: {
    backgroundColor?: string;
    textColor?: string;
    fontSize?: number;
    fontWeight?: string;
    borderRadius?: number;
    padding?: number;
    margin?: number;
  };
  isVisible: boolean;
}

export interface AdContent {
  id: string;
  propertyId: string;
  templateId: string;
  blocks: AdLayoutBlock[];
  title: string;
  description: string;
  status: 'draft' | 'scheduled' | 'published' | 'expired';
  platforms: PlatformConfig[];
  scheduledDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlatformConfig {
  platform: 'web' | 'facebook' | 'instagram' | 'zap' | 'ml' | 'olx';
  isEnabled: boolean;
  format: 'image' | 'carousel' | 'story' | 'text';
  customizations: {
    title?: string;
    description?: string;
    hashtags?: string[];
    callToAction?: string;
  };
}

export interface GeneratedDescription {
  propertyType: string;
  title: string;
  description: string;
  highlights: string[];
  keywords: string[];
  tone: 'professional' | 'casual' | 'luxury' | 'family';
}

export interface ExportOptions {
  format: 'pdf' | 'png' | 'jpg' | 'docx' | 'html';
  quality: 'low' | 'medium' | 'high';
  size: 'a4' | 'a3' | 'square' | 'story' | 'custom';
  customDimensions?: {
    width: number;
    height: number;
  };
  includeWatermark: boolean;
  watermarkText?: string;
}

export interface ScheduleConfig {
  id: string;
  adId: string;
  platforms: string[];
  scheduledDate: Date;
  recurrence: 'none' | 'daily' | 'weekly' | 'monthly';
  frequency?: number;
  timezone: string;
  isActive: boolean;
}

export interface DragDropData {
  blockType: string;
  template: AdLayoutBlock;
  index: number;
}

export interface PreviewConfig {
  platform: string;
  device: 'desktop' | 'tablet' | 'mobile';
  theme: 'light' | 'dark';
  showBackground: boolean;
  showWatermark: boolean;
}

export interface AIConfig {
  model: 'gpt-4' | 'claude' | 'local';
  tone: 'professional' | 'casual' | 'luxury' | 'family';
  language: 'pt-BR' | 'en-US' | 'es-ES';
  includeKeywords: boolean;
  maxLength: number;
  targetAudience: 'families' | 'young_professionals' | 'investors' | 'seniors';
}