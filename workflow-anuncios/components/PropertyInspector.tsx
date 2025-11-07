import React, { useState } from 'react';
import { AdLayoutBlock, Property } from '../types';

interface PropertyInspectorProps {
  block: AdLayoutBlock;
  property: Property;
  onUpdate: (updates: Partial<AdLayoutBlock>) => void;
}

export const PropertyInspector: React.FC<PropertyInspectorProps> = ({
  block,
  property,
  onUpdate,
}) => {
  const [activeTab, setActiveTab] = useState<'content' | 'style' | 'position'>('content');

  const updateContent = (field: string, value: any) => {
    onUpdate({
      content: {
        ...block.content,
        [field]: value,
      },
    });
  };

  const updateStyle = (field: string, value: any) => {
    onUpdate({
      style: {
        ...block.style,
        [field]: value,
      },
    });
  };

  const updatePosition = (field: 'x' | 'y', value: number) => {
    onUpdate({
      position: {
        ...block.position,
        [field]: value,
      },
    });
  };

  const updateSize = (field: 'width' | 'height', value: number) => {
    onUpdate({
      size: {
        ...block.size,
        [field]: value,
      },
    });
  };

  const renderContentTab = () => {
    switch (block.type) {
      case 'header':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Título
              </label>
              <textarea
                value={block.content.title || ''}
                onChange={(e) => updateContent('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={2}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subtítulo
              </label>
              <input
                type="text"
                value={block.content.subtitle || ''}
                onChange={(e) => updateContent('subtitle', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                URL da Imagem
              </label>
              <input
                type="url"
                value={block.content.src || ''}
                onChange={(e) => updateContent('src', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Texto Alternativo
              </label>
              <input
                type="text"
                value={block.content.alt || ''}
                onChange={(e) => updateContent('alt', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      case 'price':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Preço
              </label>
              <input
                type="text"
                value={block.content.price || ''}
                onChange={(e) => updateContent('price', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rótulo
              </label>
              <input
                type="text"
                value={block.content.priceLabel || ''}
                onChange={(e) => updateContent('priceLabel', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        );

      case 'features':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Características
              </label>
              <div className="space-y-2">
                {(block.content.features || []).map((feature: any, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={typeof feature === 'string' ? feature : feature.label}
                      onChange={(e) => {
                        const newFeatures = [...(block.content.features || [])];
                        newFeatures[index] = { ...feature, label: e.target.value };
                        updateContent('features', newFeatures);
                      }}
                      className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {typeof feature === 'object' && (
                      <input
                        type="text"
                        value={feature.unit}
                        onChange={(e) => {
                          const newFeatures = [...(block.content.features || [])];
                          newFeatures[index] = { ...feature, unit: e.target.value };
                          updateContent('features', newFeatures);
                        }}
                        placeholder="unidade"
                        className="w-20 px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    )}
                    <button
                      onClick={() => {
                        const newFeatures = (block.content.features || []).filter((_, i) => i !== index);
                        updateContent('features', newFeatures);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newFeatures = [...(block.content.features || []), 'Nova característica'];
                    updateContent('features', newFeatures);
                  }}
                  className="w-full px-3 py-2 border border-dashed border-gray-300 rounded-md text-gray-500 hover:border-blue-400 hover:text-blue-600"
                >
                  + Adicionar característica
                </button>
              </div>
            </div>
          </div>
        );

      case 'description':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição
              </label>
              <textarea
                value={block.content.description || ''}
                onChange={(e) => updateContent('description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={6}
              />
            </div>
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telefone
              </label>
              <input
                type="tel"
                value={block.content.phone || ''}
                onChange={(e) => updateContent('phone', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                E-mail
              </label>
              <input
                type="email"
                value={block.content.email || ''}
                onChange={(e) => updateContent('email', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="whatsapp"
                checked={block.content.whatsapp || false}
                onChange={(e) => updateContent('whatsapp', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="whatsapp" className="ml-2 block text-sm text-gray-700">
                WhatsApp disponível
              </label>
            </div>
          </div>
        );

      case 'location':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Endereço
              </label>
              <input
                type="text"
                value={block.content.address || ''}
                onChange={(e) => updateContent('address', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bairro
              </label>
              <input
                type="text"
                value={block.content.neighborhood || ''}
                onChange={(e) => updateContent('neighborhood', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cidade
                </label>
                <input
                  type="text"
                  value={block.content.city || ''}
                  onChange={(e) => updateContent('city', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <input
                  type="text"
                  value={block.content.state || ''}
                  onChange={(e) => updateContent('state', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Imagens
              </label>
              <div className="space-y-2">
                {(block.content.images || []).map((image: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="url"
                      value={image}
                      onChange={(e) => {
                        const newImages = [...(block.content.images || [])];
                        newImages[index] = e.target.value;
                        updateContent('images', newImages);
                      }}
                      className="flex-1 px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={() => {
                        const newImages = (block.content.images || []).filter((_, i) => i !== index);
                        updateContent('images', newImages);
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => {
                    const newImages = [...(block.content.images || []), ''];
                    updateContent('images', newImages);
                  }}
                  className="w-full px-3 py-2 border border-dashed border-gray-300 rounded-md text-gray-500 hover:border-blue-400 hover:text-blue-600"
                >
                  + Adicionar imagem
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center text-gray-500 py-8">
            Nenhuma configuração de conteúdo disponível para este tipo de bloco.
          </div>
        );
    }
  };

  const renderStyleTab = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cor de Fundo
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="color"
            value={block.style.backgroundColor || '#ffffff'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
            className="w-12 h-8 border border-gray-300 rounded cursor-pointer"
          />
          <input
            type="text"
            value={block.style.backgroundColor || '#ffffff'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cor do Texto
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="color"
            value={block.style.textColor || '#000000'}
            onChange={(e) => updateStyle('textColor', e.target.value)}
            className="w-12 h-8 border border-gray-300 rounded cursor-pointer"
          />
          <input
            type="text"
            value={block.style.textColor || '#000000'}
            onChange={(e) => updateStyle('textColor', e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tamanho da Fonte (px)
        </label>
        <input
          type="number"
          min="8"
          max="72"
          value={block.style.fontSize || 14}
          onChange={(e) => updateStyle('fontSize', parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Peso da Fonte
        </label>
        <select
          value={block.style.fontWeight || 'normal'}
          onChange={(e) => updateStyle('fontWeight', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="normal">Normal</option>
          <option value="bold">Negrito</option>
          <option value="lighter">Claro</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Raio da Borda (px)
        </label>
        <input
          type="number"
          min="0"
          max="50"
          value={block.style.borderRadius || 0}
          onChange={(e) => updateStyle('borderRadius', parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Preenchimento (px)
        </label>
        <input
          type="number"
          min="0"
          max="50"
          value={block.style.padding || 0}
          onChange={(e) => updateStyle('padding', parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );

  const renderPositionTab = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Posição X (px)
        </label>
        <input
          type="number"
          min="0"
          value={block.position.x}
          onChange={(e) => updatePosition('x', parseInt(e.target.value) || 0)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Posição Y (px)
        </label>
        <input
          type="number"
          min="0"
          value={block.position.y}
          onChange={(e) => updatePosition('y', parseInt(e.target.value) || 0)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Largura (px)
        </label>
        <input
          type="number"
          min="50"
          max="800"
          value={block.size.width}
          onChange={(e) => updateSize('width', parseInt(e.target.value) || 50)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Altura (px)
        </label>
        <input
          type="number"
          min="30"
          max="1000"
          value={block.size.height}
          onChange={(e) => updateSize('height', parseInt(e.target.value) || 30)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="visible"
          checked={block.isVisible}
          onChange={(e) => onUpdate({ isVisible: e.target.checked })}
          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
        />
        <label htmlFor="visible" className="ml-2 block text-sm text-gray-700">
          Bloco visível
        </label>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">
          Inspector - {block.type}
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          Configure as propriedades do bloco selecionado
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          {[
            { id: 'content', label: 'Conteúdo', icon: '📝' },
            { id: 'style', label: 'Estilo', icon: '🎨' },
            { id: 'position', label: 'Posição', icon: '📐' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className="mr-1">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'content' && renderContentTab()}
        {activeTab === 'style' && renderStyleTab()}
        {activeTab === 'position' && renderPositionTab()}
      </div>
    </div>
  );
};