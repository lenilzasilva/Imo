import { AdTemplate } from '../types';

// Templates para Apartamentos
export const apartmentTemplates: AdTemplate[] = [
  {
    id: 'apt-basic-1',
    name: 'Apartamento Clássico',
    type: 'apartment',
    category: 'basic',
    description: 'Layout clássico com foco nas informações essenciais',
    thumbnail: '/templates/apartment-basic.png',
    isActive: true,
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    layout: [
      {
        id: 'header-1',
        type: 'header',
        content: { title: '{{property.title}}', subtitle: '{{property.address.neighborhood}}' },
        position: { x: 20, y: 20 },
        size: { width: 460, height: 80 },
        style: { backgroundColor: '#1e40af', textColor: '#ffffff', fontSize: 24, fontWeight: 'bold' },
        isVisible: true
      },
      {
        id: 'price-1',
        type: 'price',
        content: { price: '{{property.price}}', priceLabel: 'Valor' },
        position: { x: 20, y: 120 },
        size: { width: 200, height: 60 },
        style: { backgroundColor: '#059669', textColor: '#ffffff', fontSize: 20, fontWeight: 'bold', borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'image-1',
        type: 'image',
        content: { src: '{{property.images[0]}}', alt: 'Vista do apartamento' },
        position: { x: 240, y: 120 },
        size: { width: 240, height: 180 },
        style: { borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'features-1',
        type: 'features',
        content: { 
          features: [
            '{{property.bedrooms}} quartos',
            '{{property.bathrooms}} banheiros',
            '{{property.area}}m²',
            '{{property.parkingSpaces}} vagas'
          ]
        },
        position: { x: 20, y: 320 },
        size: { width: 460, height: 100 },
        style: { backgroundColor: '#f3f4f6', borderRadius: 8, padding: 16 },
        isVisible: true
      },
      {
        id: 'description-1',
        type: 'description',
        content: { description: '{{property.description}}' },
        position: { x: 20, y: 440 },
        size: { width: 460, height: 120 },
        style: { fontSize: 14, lineHeight: 1.5 },
        isVisible: true
      }
    ]
  },
  {
    id: 'apt-premium-1',
    name: 'Apartamento Premium',
    type: 'apartment',
    category: 'premium',
    description: 'Layout elegante com destaque para imagens',
    thumbnail: '/templates/apartment-premium.png',
    isActive: true,
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    layout: [
      {
        id: 'header-2',
        type: 'header',
        content: { title: '{{property.title}}', subtitle: '{{property.address.neighborhood}} • {{property.area}}m²' },
        position: { x: 20, y: 20 },
        size: { width: 760, height: 100 },
        style: { backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', textColor: '#ffffff', fontSize: 28, fontWeight: 'bold', borderRadius: 12 },
        isVisible: true
      },
      {
        id: 'gallery-1',
        type: 'gallery',
        content: { images: '{{property.images}}' },
        position: { x: 20, y: 140 },
        size: { width: 760, height: 300 },
        style: { borderRadius: 12 },
        isVisible: true
      },
      {
        id: 'price-2',
        type: 'price',
        content: { price: '{{property.price}}', priceLabel: 'Investimento' },
        position: { x: 20, y: 460 },
        size: { width: 180, height: 80 },
        style: { backgroundColor: '#dc2626', textColor: '#ffffff', fontSize: 24, fontWeight: 'bold', borderRadius: 50 },
        isVisible: true
      },
      {
        id: 'features-2',
        type: 'features',
        content: { 
          features: [
            { icon: 'bed', label: '{{property.bedrooms}}', unit: 'quartos' },
            { icon: 'bath', label: '{{property.bathrooms}}', unit: 'banheiros' },
            { icon: 'area', label: '{{property.area}}', unit: 'm²' },
            { icon: 'parking', label: '{{property.parkingSpaces}}', unit: 'vagas' }
          ]
        },
        position: { x: 220, y: 460 },
        size: { width: 560, height: 80 },
        style: { backgroundColor: '#f8fafc', borderRadius: 12, padding: 16 },
        isVisible: true
      }
    ]
  }
];

// Templates para Casas
export const houseTemplates: AdTemplate[] = [
  {
    id: 'house-basic-1',
    name: 'Casa Familiar',
    type: 'house',
    category: 'basic',
    description: 'Perfeita para famílias, com destaque para o espaço',
    thumbnail: '/templates/house-basic.png',
    isActive: true,
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    layout: [
      {
        id: 'house-header-1',
        type: 'header',
        content: { title: '{{property.title}}', subtitle: 'Casa em {{property.address.neighborhood}}' },
        position: { x: 20, y: 20 },
        size: { width: 460, height: 80 },
        style: { backgroundColor: '#0f766e', textColor: '#ffffff', fontSize: 22, fontWeight: 'bold' },
        isVisible: true
      },
      {
        id: 'house-image-1',
        type: 'image',
        content: { src: '{{property.images[0]}}', alt: 'Fachada da casa' },
        position: { x: 20, y: 120 },
        size: { width: 300, height: 200 },
        style: { borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'house-features-1',
        type: 'features',
        content: { 
          features: [
            '{{property.bedrooms}} quartos',
            '{{property.bathrooms}} banheiros',
            '{{property.area}}m² de área',
            '{{property.parkingSpaces}} vagas na garagem'
          ]
        },
        position: { x: 340, y: 120 },
        size: { width: 140, height: 200 },
        style: { backgroundColor: '#ecfccb', borderRadius: 8, padding: 12 },
        isVisible: true
      },
      {
        id: 'house-price-1',
        type: 'price',
        content: { price: '{{property.price}}', priceLabel: 'Valor da casa' },
        position: { x: 20, y: 340 },
        size: { width: 460, height: 60 },
        style: { backgroundColor: '#15803d', textColor: '#ffffff', fontSize: 18, fontWeight: 'bold', borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'house-location-1',
        type: 'location',
        content: { 
          address: '{{property.address.street}}, {{property.address.number}}',
          neighborhood: '{{property.address.neighborhood}}'
        },
        position: { x: 20, y: 420 },
        size: { width: 460, height: 60 },
        style: { backgroundColor: '#f1f5f9', borderRadius: 8, padding: 12 },
        isVisible: true
      }
    ]
  }
];

// Templates para Imóveis Comerciais
export const commercialTemplates: AdTemplate[] = [
  {
    id: 'comm-basic-1',
    name: 'Comercial Profissional',
    type: 'commercial',
    category: 'basic',
    description: 'Layout profissional para imóveis comerciais',
    thumbnail: '/templates/commercial-basic.png',
    isActive: true,
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    layout: [
      {
        id: 'comm-header-1',
        type: 'header',
        content: { title: '{{property.title}}', subtitle: 'Imóvel Comercial' },
        position: { x: 20, y: 20 },
        size: { width: 460, height: 80 },
        style: { backgroundColor: '#1e293b', textColor: '#ffffff', fontSize: 24, fontWeight: 'bold' },
        isVisible: true
      },
      {
        id: 'comm-image-1',
        type: 'image',
        content: { src: '{{property.images[0]}}', alt: 'Vista do imóvel comercial' },
        position: { x: 20, y: 120 },
        size: { width: 220, height: 160 },
        style: { borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'comm-features-1',
        type: 'features',
        content: { 
          features: [
            '{{property.area}}m²',
            'Estacionamento disponível',
            'Acesso fácil',
            'Localização estratégica'
          ]
        },
        position: { x: 260, y: 120 },
        size: { width: 220, height: 160 },
        style: { backgroundColor: '#fef3c7', borderRadius: 8, padding: 12 },
        isVisible: true
      },
      {
        id: 'comm-price-1',
        type: 'price',
        content: { price: '{{property.price}}', priceLabel: 'Investimento' },
        position: { x: 20, y: 300 },
        size: { width: 460, height: 60 },
        style: { backgroundColor: '#7c3aed', textColor: '#ffffff', fontSize: 20, fontWeight: 'bold', borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'comm-contact-1',
        type: 'contact',
        content: { 
          phone: '(11) 99999-9999',
          email: 'contato@imobiliaria.com',
          whatsapp: true
        },
        position: { x: 20, y: 380 },
        size: { width: 460, height: 100 },
        style: { backgroundColor: '#f0f9ff', borderRadius: 8, padding: 16 },
        isVisible: true
      }
    ]
  }
];

// Template universal para redes sociais
export const socialMediaTemplate: AdTemplate = {
  id: 'social-1',
  name: 'Social Media',
  type: 'apartment',
  category: 'social',
  description: 'Template otimizado para redes sociais',
  thumbnail: '/templates/social-media.png',
  isActive: true,
  createdAt: new Date('2025-01-01'),
  updatedAt: new Date('2025-01-01'),
  layout: [
    {
      id: 'social-image-1',
      type: 'image',
      content: { src: '{{property.images[0]}}', alt: 'Imóvel' },
      position: { x: 0, y: 0 },
      size: { width: 1080, height: 1080 },
      style: { borderRadius: 0 },
      isVisible: true
    },
    {
      id: 'social-overlay-1',
      type: 'header',
      content: { 
        title: '{{property.title}}',
        subtitle: '{{property.bedrooms}} quartos • {{property.area}}m²'
      },
      position: { x: 0, y: 800 },
      size: { width: 1080, height: 280 },
      style: { 
        backgroundColor: 'rgba(0,0,0,0.7)', 
        textColor: '#ffffff', 
        fontSize: 32, 
        fontWeight: 'bold',
        padding: 40
      },
      isVisible: true
    },
    {
      id: 'social-price-1',
      type: 'price',
      content: { price: '{{property.price}}', priceLabel: 'R$' },
      position: { x: 40, y: 900 },
      size: { width: 300, height: 120 },
      style: { 
        backgroundColor: '#10b981', 
        textColor: '#ffffff', 
        fontSize: 36, 
        fontWeight: 'bold', 
        borderRadius: 60,
        padding: 20
      },
      isVisible: true
    }
  ]
};

// Templates para terrenos
export const landTemplates: AdTemplate[] = [
  {
    id: 'land-basic-1',
    name: 'Terreno Residencial',
    type: 'land',
    category: 'basic',
    description: 'Perfeito para terrenos residenciais',
    thumbnail: '/templates/land-basic.png',
    isActive: true,
    createdAt: new Date('2025-01-01'),
    updatedAt: new Date('2025-01-01'),
    layout: [
      {
        id: 'land-header-1',
        type: 'header',
        content: { title: '{{property.title}}', subtitle: 'Terreno em {{property.address.neighborhood}}' },
        position: { x: 20, y: 20 },
        size: { width: 460, height: 80 },
        style: { backgroundColor: '#92400e', textColor: '#ffffff', fontSize: 22, fontWeight: 'bold' },
        isVisible: true
      },
      {
        id: 'land-image-1',
        type: 'image',
        content: { src: '{{property.images[0]}}', alt: 'Terreno' },
        position: { x: 20, y: 120 },
        size: { width: 460, height: 250 },
        style: { borderRadius: 8 },
        isVisible: true
      },
      {
        id: 'land-features-1',
        type: 'features',
        content: { 
          features: [
            '{{property.area}}m²',
            'Título regularizado',
            'Rua pavimentada',
            'Comodidades próximas'
          ]
        },
        position: { x: 20, y: 390 },
        size: { width: 460, height: 100 },
        style: { backgroundColor: '#fef3c7', borderRadius: 8, padding: 16 },
        isVisible: true
      },
      {
        id: 'land-price-1',
        type: 'price',
        content: { price: '{{property.price}}', priceLabel: 'm²: R$ {{pricePerM2}}' },
        position: { x: 20, y: 510 },
        size: { width: 460, height: 60 },
        style: { backgroundColor: '#b45309', textColor: '#ffffff', fontSize: 18, fontWeight: 'bold', borderRadius: 8 },
        isVisible: true
      }
    ]
  }
];

export const allTemplates: AdTemplate[] = [
  ...apartmentTemplates,
  ...houseTemplates,
  ...commercialTemplates,
  ...landTemplates,
  socialMediaTemplate
];