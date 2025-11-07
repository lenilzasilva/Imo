// Workflow de Criação de Anúncios - Exports principais

// Types
export * from './types';

// Components
export { WorkflowManager } from './components/WorkflowManager';
export { VisualEditor } from './components/VisualEditor';
export { BlockPalette } from './components/BlockPalette';
export { CanvasEditor } from './components/CanvasEditor';
export { BlockRenderer } from './components/BlockRenderer';
export { ResizeHandle } from './components/ResizeHandle';
export { PropertyInspector } from './components/PropertyInspector';
export { Toolbar } from './components/Toolbar';
export { PreviewPanel } from './components/PreviewPanel';

// Templates
export { 
  apartmentTemplates, 
  houseTemplates, 
  commercialTemplates, 
  landTemplates,
  socialMediaTemplate,
  allTemplates 
} from './templates';

// Services
export { aiDescriptionService } from './services/aiDescriptionService';
export { exportService } from './services/exportService';
export { schedulingService } from './services/schedulingService';

// Utils
export { useWorkflow, useTemplateManager } from './utils/useWorkflow';

// Constants
export const WORKFLOW_CONFIG = {
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 1000,
  GRID_SIZE: 10,
  AUTO_SAVE_INTERVAL: 30000,
  MAX_BLOCKS_PER_AD: 20,
  SUPPORTED_EXPORT_FORMATS: ['pdf', 'png', 'jpg', 'html', 'docx'],
  SUPPORTED_PLATFORMS: [
    'web',
    'facebook', 
    'instagram',
    'zap',
    'ml',
    'olx'
  ],
};

// Helper functions
export const createEmptyAdContent = (propertyId: string): AdContent => ({
  id: `ad-${Date.now()}`,
  propertyId,
  templateId: '',
  blocks: [],
  title: '',
  description: '',
  status: 'draft',
  platforms: [],
  createdAt: new Date(),
  updatedAt: new Date(),
});

export const duplicateBlock = (block: AdLayoutBlock, offset: { x: number; y: number } = { x: 20, y: 20 }): AdLayoutBlock => ({
  ...block,
  id: `${block.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
  position: {
    x: block.position.x + offset.x,
    y: block.position.y + offset.y,
  },
});

export const snapToGrid = (value: number, gridSize: number = WORKFLOW_CONFIG.GRID_SIZE): number => {
  return Math.round(value / gridSize) * gridSize;
};

export const validateBlockPosition = (
  position: { x: number; y: number },
  size: { width: number; height: number },
  canvasSize = { width: WORKFLOW_CONFIG.CANVAS_WIDTH, height: WORKFLOW_CONFIG.CANVAS_HEIGHT }
): { x: number; y: number } => {
  return {
    x: Math.max(0, Math.min(canvasSize.width - size.width, position.x)),
    y: Math.max(0, Math.min(canvasSize.height - size.height, position.y)),
  };
};

export const generateThumbnail = async (adContent: AdContent): Promise<string> => {
  // This would generate a thumbnail of the ad
  // Implementation would use html2canvas or similar
  return '/placeholder-thumbnail.png';
};

export const exportAdAsJSON = (adContent: AdContent): string => {
  return JSON.stringify(adContent, null, 2);
};

export const importAdFromJSON = (jsonString: string): AdContent => {
  try {
    const data = JSON.parse(jsonString);
    return {
      ...data,
      createdAt: new Date(data.createdAt),
      updatedAt: new Date(data.updatedAt),
    };
  } catch (error) {
    throw new Error('Invalid JSON format');
  }
};

export const getBlockDefaults = (type: string): Partial<AdLayoutBlock> => {
  const defaults: Record<string, Partial<AdLayoutBlock>> = {
    header: {
      content: { title: 'Título do Anúncio', subtitle: 'Subtítulo opcional' },
      style: {
        backgroundColor: '#1e40af',
        textColor: '#ffffff',
        fontSize: 24,
        fontWeight: 'bold',
        borderRadius: 8,
        padding: 16,
      },
      size: { width: 400, height: 80 },
    },
    image: {
      content: { src: '', alt: 'Imagem do imóvel' },
      style: { borderRadius: 8 },
      size: { width: 300, height: 200 },
    },
    price: {
      content: { price: 'R$ 0,00', priceLabel: 'Valor' },
      style: {
        backgroundColor: '#059669',
        textColor: '#ffffff',
        fontSize: 20,
        fontWeight: 'bold',
        borderRadius: 8,
        padding: 12,
      },
      size: { width: 200, height: 60 },
    },
    features: {
      content: { features: [] },
      style: {
        backgroundColor: '#f3f4f6',
        borderRadius: 8,
        padding: 16,
      },
      size: { width: 400, height: 120 },
    },
    description: {
      content: { description: 'Descrição detalhada do imóvel...' },
      style: {
        fontSize: 14,
        lineHeight: 1.5,
        padding: 16,
      },
      size: { width: 400, height: 150 },
    },
    contact: {
      content: { phone: '', email: '', whatsapp: true },
      style: {
        backgroundColor: '#f0f9ff',
        borderRadius: 8,
        padding: 16,
      },
      size: { width: 400, height: 100 },
    },
    location: {
      content: { address: '', neighborhood: '', city: '', state: '' },
      style: {
        backgroundColor: '#f1f5f9',
        borderRadius: 8,
        padding: 12,
      },
      size: { width: 400, height: 80 },
    },
    gallery: {
      content: { images: [] },
      style: { borderRadius: 8 },
      size: { width: 400, height: 300 },
    },
  };

  return defaults[type] || {};
};

export const calculatePricePerM2 = (price: number, area: number): number => {
  if (!price || !area) return 0;
  return Math.round(price / area);
};

export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

export const formatArea = (value: number): string => {
  return `${value}m²`;
};

export const generateSeoTitle = (property: Property): string => {
  const { type, bedrooms, area, address } = property;
  
  const typeMap = {
    apartment: 'apartamento',
    house: 'casa',
    commercial: 'imóvel comercial',
    land: 'terreno',
  };
  
  const roomText = bedrooms ? `${bedrooms} quarto${bedrooms > 1 ? 's' : ''}` : '';
  const areaText = area ? `${area}m²` : '';
  const neighborhood = address.neighborhood;
  
  return `${typeMap[type]} ${roomText} ${areaText} ${neighborhood}`.trim();
};

export const generateSeoDescription = (property: Property): string => {
  const { type, bedrooms, bathrooms, area, price, address } = property;
  
  const typeMap = {
    apartment: 'apartamento',
    house: 'casa', 
    commercial: 'imóvel comercial',
    land: 'terreno',
  };
  
  const characteristics = [];
  if (bedrooms) characteristics.push(`${bedrooms} quartos`);
  if (bathrooms) characteristics.push(`${bathrooms} banheiros`);
  if (area) characteristics.push(`${area}m²`);
  
  const priceText = price ? ` por R$ ${formatCurrency(price)}` : '';
  const neighborhood = address.neighborhood;
  
  return `${typeMap[type]} ${characteristics.join(', ')} no ${neighborhood}${priceText}.`;
};