import React from 'react';
import { AdLayoutBlock, AdTemplate, Property } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface BlockPaletteProps {
  onBlockAdd: (block: AdLayoutBlock) => void;
  selectedTemplate?: AdTemplate | null;
  property: Property;
}

const BLOCK_TYPES = [
  {
    type: 'header' as const,
    name: 'Cabeçalho',
    icon: '📝',
    description: 'Título e subtítulo do anúncio',
  },
  {
    type: 'image' as const,
    name: 'Imagem',
    icon: '🖼️',
    description: 'Imagem principal do imóvel',
  },
  {
    type: 'price' as const,
    name: 'Preço',
    icon: '💰',
    description: 'Valor do imóvel',
  },
  {
    type: 'features' as const,
    name: 'Características',
    icon: '🏠',
    description: 'Lista de características do imóvel',
  },
  {
    type: 'description' as const,
    name: 'Descrição',
    icon: '📄',
    description: 'Descrição detalhada do imóvel',
  },
  {
    type: 'contact' as const,
    name: 'Contato',
    icon: '📞',
    description: 'Informações de contato',
  },
  {
    type: 'location' as const,
    name: 'Localização',
    icon: '📍',
    description: 'Endereço e localização',
  },
  {
    type: 'gallery' as const,
    name: 'Galeria',
    icon: '🖼️',
    description: 'Galeria de imagens',
  },
];

export const BlockPalette: React.FC<BlockPaletteProps> = ({
  onBlockAdd,
  selectedTemplate,
  property,
}) => {
  const createBlock = (type: string): AdLayoutBlock => {
    const baseBlock: AdLayoutBlock = {
      id: uuidv4(),
      type: type as any,
      content: {},
      position: { x: 20, y: 20 },
      size: { width: 300, height: 100 },
      style: {
        backgroundColor: type === 'header' ? '#1e40af' : 'transparent',
        textColor: type === 'header' ? '#ffffff' : '#000000',
        fontSize: type === 'header' ? 20 : 14,
        fontWeight: type === 'header' ? 'bold' : 'normal',
        borderRadius: 8,
        padding: 16,
        margin: 4,
      },
      isVisible: true,
    };

    // Configurar conteúdo baseado no tipo e propriedade
    switch (type) {
      case 'header':
        baseBlock.content = {
          title: property.title,
          subtitle: `${property.address.neighborhood} • ${property.area}m²`,
        };
        baseBlock.size = { width: 400, height: 80 };
        break;

      case 'image':
        baseBlock.content = {
          src: property.images[0] || '/placeholder-house.jpg',
          alt: property.title,
        };
        baseBlock.size = { width: 300, height: 200 };
        baseBlock.style.backgroundColor = '#f3f4f6';
        break;

      case 'price':
        baseBlock.content = {
          price: `R$ ${property.price.toLocaleString('pt-BR')}`,
          priceLabel: 'Valor',
        };
        baseBlock.size = { width: 200, height: 60 };
        baseBlock.style.backgroundColor = '#059669';
        break;

      case 'features':
        baseBlock.content = {
          features: [
            { label: property.bedrooms || 0, unit: 'quartos' },
            { label: property.bathrooms || 0, unit: 'banheiros' },
            { label: property.area || 0, unit: 'm²' },
            { label: property.parkingSpaces || 0, unit: 'vagas' },
          ],
        };
        baseBlock.size = { width: 400, height: 120 };
        baseBlock.style.backgroundColor = '#f3f4f6';
        break;

      case 'description':
        baseBlock.content = {
          description: property.description || 'Descrição do imóvel será inserida aqui...',
        };
        baseBlock.size = { width: 400, height: 150 };
        break;

      case 'contact':
        baseBlock.content = {
          phone: '(11) 99999-9999',
          email: 'contato@imobiliaria.com',
          whatsapp: true,
        };
        baseBlock.size = { width: 400, height: 100 };
        baseBlock.style.backgroundColor = '#f0f9ff';
        break;

      case 'location':
        baseBlock.content = {
          address: `${property.address.street}, ${property.address.number}`,
          neighborhood: property.address.neighborhood,
          city: property.address.city,
          state: property.address.state,
        };
        baseBlock.size = { width: 400, height: 80 };
        baseBlock.style.backgroundColor = '#f1f5f9';
        break;

      case 'gallery':
        baseBlock.content = {
          images: property.images || [],
        };
        baseBlock.size = { width: 400, height: 300 };
        baseBlock.style.backgroundColor = '#f3f4f6';
        break;
    }

    return baseBlock;
  };

  const handleBlockAdd = (blockType: string) => {
    const newBlock = createBlock(blockType);
    onBlockAdd(newBlock);
  };

  const predefinedBlocks = selectedTemplate?.layout || [];

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Blocos de Anúncio</h2>
        <p className="text-sm text-gray-600 mt-1">
          Arraste blocos para o canvas ou clique para adicionar
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Templates Sugeridos */}
        {selectedTemplate && (
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Template Ativo</h3>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p className="text-sm font-medium text-blue-900">{selectedTemplate.name}</p>
              <p className="text-xs text-blue-700 mt-1">{selectedTemplate.description}</p>
              <div className="mt-2">
                <p className="text-xs text-blue-600 font-medium">Blocos incluídos:</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {predefinedBlocks.map((block) => (
                    <span
                      key={block.id}
                      className="inline-block bg-blue-200 text-blue-800 text-xs px-2 py-1 rounded"
                    >
                      {block.type}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blocos Disponíveis */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Blocos Disponíveis</h3>
          <div className="space-y-2">
            {BLOCK_TYPES.map((blockType) => {
              const Icon = blockType.icon;
              return (
                <div
                  key={blockType.type}
                  className="group cursor-pointer bg-white border border-gray-200 rounded-lg p-3 hover:border-blue-300 hover:bg-blue-50 transition-all duration-200"
                  onClick={() => handleBlockAdd(blockType.type)}
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
                      {blockType.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-blue-900">
                        {blockType.name}
                      </p>
                      <p className="text-xs text-gray-500 group-hover:text-blue-700 mt-1">
                        {blockType.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Blocos Sugeridos Baseado no Imóvel */}
        <div className="p-4 border-t border-gray-200">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Sugestões para este Imóvel</h3>
          <div className="space-y-2">
            {/* Sempre sugerir bloco de preço */}
            <div
              className="cursor-pointer bg-green-50 border border-green-200 rounded-lg p-3 hover:bg-green-100 transition-colors"
              onClick={() => handleBlockAdd('price')}
            >
              <div className="flex items-center space-x-2">
                <span className="text-green-600">💰</span>
                <div>
                  <p className="text-sm font-medium text-green-800">Bloco de Preço</p>
                  <p className="text-xs text-green-600">Valor atual: R$ {property.price?.toLocaleString('pt-BR')}</p>
                </div>
              </div>
            </div>

            {/* Sugerir características relevantes */}
            {property.bedrooms > 0 && (
              <div
                className="cursor-pointer bg-purple-50 border border-purple-200 rounded-lg p-3 hover:bg-purple-100 transition-colors"
                onClick={() => handleBlockAdd('features')}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-purple-600">🏠</span>
                  <div>
                    <p className="text-sm font-medium text-purple-800">Características</p>
                    <p className="text-xs text-purple-600">{property.bedrooms} quartos • {property.bathrooms} banheiros</p>
                  </div>
                </div>
              </div>
            )}

            {/* Sugerir contato se informações disponíveis */}
            {property.address && (
              <div
                className="cursor-pointer bg-orange-50 border border-orange-200 rounded-lg p-3 hover:bg-orange-100 transition-colors"
                onClick={() => handleBlockAdd('contact')}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-orange-600">📞</span>
                  <div>
                    <p className="text-sm font-medium text-orange-800">Informações de Contato</p>
                    <p className="text-xs text-orange-600">WhatsApp, telefone e email</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};