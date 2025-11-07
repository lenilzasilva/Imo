import React, { useState } from 'react';
import { AdLayoutBlock } from '../types';

interface BlockRendererProps {
  block: AdLayoutBlock;
  isPreviewMode: boolean;
  onUpdate?: (updates: Partial<AdLayoutBlock>) => void;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({
  block,
  isPreviewMode,
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const startEditing = () => {
    if (isPreviewMode) return;
    
    switch (block.type) {
      case 'header':
        setEditValue(block.content.title || '');
        break;
      case 'description':
        setEditValue(block.content.description || '');
        break;
      default:
        return;
    }
    setIsEditing(true);
  };

  const saveEdit = () => {
    if (!onUpdate) return;
    
    const updates: any = { content: { ...block.content } };
    
    switch (block.type) {
      case 'header':
        updates.content.title = editValue;
        break;
      case 'description':
        updates.content.description = editValue;
        break;
    }
    
    onUpdate(updates);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setEditValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      saveEdit();
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const renderBlockContent = () => {
    switch (block.type) {
      case 'header':
        return (
          <div className="text-center">
            {isEditing ? (
              <div className="space-y-2">
                <textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full text-center bg-white border border-blue-300 rounded px-2 py-1"
                  rows={2}
                  autoFocus
                />
                {block.content.subtitle && (
                  <p className="text-sm opacity-80">{block.content.subtitle}</p>
                )}
                <div className="flex justify-center space-x-2">
                  <button
                    onClick={saveEdit}
                    className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                  >
                    Salvar
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-2 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={startEditing}
                className={!isPreviewMode ? 'cursor-text hover:bg-black hover:bg-opacity-5 rounded p-1' : ''}
              >
                <h1 className="font-bold">{block.content.title}</h1>
                {block.content.subtitle && (
                  <p className="text-sm opacity-80">{block.content.subtitle}</p>
                )}
              </div>
            )}
          </div>
        );

      case 'image':
        return (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded">
            {block.content.src ? (
              <img
                src={block.content.src}
                alt={block.content.alt}
                className="w-full h-full object-cover rounded"
                style={{ borderRadius: block.style.borderRadius }}
              />
            ) : (
              <div className="text-gray-400 text-center">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-sm">Imagem</p>
              </div>
            )}
          </div>
        );

      case 'price':
        return (
          <div className="text-center">
            {block.content.priceLabel && (
              <div className="text-xs opacity-80 mb-1">{block.content.priceLabel}</div>
            )}
            <div className="text-2xl font-bold">{block.content.price}</div>
          </div>
        );

      case 'features':
        return (
          <ul className="space-y-1">
            {(block.content.features || []).map((feature: any, index: number) => (
              <li key={index} className="flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></span>
                <span className="text-sm">
                  {typeof feature === 'string' ? (
                    feature
                  ) : (
                    <>
                      <span className="font-semibold">{feature.label}</span>{' '}
                      <span className="opacity-80">{feature.unit}</span>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        );

      case 'description':
        return (
          <div>
            {isEditing ? (
              <div className="space-y-2">
                <textarea
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full bg-white border border-blue-300 rounded px-2 py-1"
                  rows={4}
                  autoFocus
                />
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={saveEdit}
                    className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                  >
                    Salvar
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-2 py-1 bg-gray-500 text-white text-xs rounded hover:bg-gray-600"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <div
                onClick={startEditing}
                className={`${!isPreviewMode ? 'cursor-text hover:bg-black hover:bg-opacity-5 rounded p-1' : ''}`}
              >
                <p className="text-sm leading-relaxed">
                  {block.content.description || 'Clique para editar a descrição...'}
                </p>
              </div>
            )}
          </div>
        );

      case 'contact':
        return (
          <div className="space-y-2">
            {block.content.phone && (
              <div className="flex items-center text-sm">
                <span className="mr-2">📞</span>
                <span>{block.content.phone}</span>
              </div>
            )}
            {block.content.email && (
              <div className="flex items-center text-sm">
                <span className="mr-2">✉️</span>
                <span>{block.content.email}</span>
              </div>
            )}
            {block.content.whatsapp && (
              <div className="flex items-center text-sm">
                <span className="mr-2">💬</span>
                <span>WhatsApp disponível</span>
              </div>
            )}
          </div>
        );

      case 'location':
        return (
          <div className="space-y-1">
            {block.content.address && (
              <div className="flex items-start text-sm">
                <span className="mr-2 mt-0.5">📍</span>
                <div>
                  <div className="font-medium">{block.content.address}</div>
                  {block.content.neighborhood && (
                    <div className="opacity-80">
                      {block.content.neighborhood}
                      {block.content.city && `, ${block.content.city}`}
                      {block.content.state && ` - ${block.content.state}`}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );

      case 'gallery':
        const images = block.content.images || [];
        return (
          <div className="grid grid-cols-2 gap-2 h-full">
            {images.slice(0, 4).map((src: string, index: number) => (
              <div key={index} className="relative bg-gray-100 rounded overflow-hidden">
                <img
                  src={src}
                  alt={`Imagem ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                {index === 3 && images.length > 4 && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center text-white font-semibold">
                    +{images.length - 4} mais
                  </div>
                )}
              </div>
            ))}
            {images.length === 0 && (
              <div className="col-span-2 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="text-3xl mb-2">🖼️</div>
                  <p className="text-sm">Galeria de imagens</p>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="text-center text-gray-500 text-sm">
            Tipo de bloco não reconhecido: {block.type}
          </div>
        );
    }
  };

  const blockStyle = {
    backgroundColor: block.style.backgroundColor || 'transparent',
    color: block.style.textColor || '#000000',
    fontSize: `${block.style.fontSize || 14}px`,
    fontWeight: block.style.fontWeight || 'normal',
    borderRadius: `${block.style.borderRadius || 0}px`,
    padding: `${block.style.padding || 10}px`,
    margin: `${block.style.margin || 0}px`,
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  return (
    <div style={blockStyle}>
      {renderBlockContent()}
    </div>
  );
};