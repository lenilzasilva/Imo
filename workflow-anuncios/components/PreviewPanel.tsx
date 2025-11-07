import React, { useState } from 'react';
import { AdContent, Property, PreviewConfig } from '../types';

interface PreviewPanelProps {
  adContent: AdContent;
  property: Property;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  adContent,
  property,
}) => {
  const [selectedPlatform, setSelectedPlatform] = useState('web');
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const platforms = [
    { id: 'web', name: 'Site Web', icon: '🌐', color: 'blue' },
    { id: 'facebook', name: 'Facebook', icon: '📘', color: 'blue' },
    { id: 'instagram', name: 'Instagram', icon: '📷', color: 'pink' },
    { id: 'zap', name: 'WhatsApp', icon: '💬', color: 'green' },
    { id: 'ml', name: 'Mercado Livre', icon: '🛒', color: 'yellow' },
    { id: 'olx', name: 'OLX', icon: '🏠', color: 'red' },
  ];

  const devices = [
    { id: 'desktop', name: 'Desktop', icon: '🖥️', width: '100%', height: '600px' },
    { id: 'tablet', name: 'Tablet', icon: '📱', width: '768px', height: '1024px' },
    { id: 'mobile', name: 'Mobile', icon: '📱', width: '375px', height: '667px' },
  ];

  const getPlatformPreview = () => {
    switch (selectedPlatform) {
      case 'web':
        return renderWebPreview();
      case 'facebook':
        return renderFacebookPreview();
      case 'instagram':
        return renderInstagramPreview();
      case 'zap':
        return renderWhatsAppPreview();
      case 'ml':
        return renderMercadoLivrePreview();
      case 'olx':
        return renderOLXPreview();
      default:
        return renderWebPreview();
    }
  };

  const renderWebPreview = () => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* Browser Header */}
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="flex-1 bg-white rounded px-3 py-1 text-sm text-gray-600">
            www.imobiliaria.com/anuncio/{adContent.id}
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        {adContent.blocks.map((block) => (
          <div key={block.id} className="mb-4">
            {block.type === 'header' && (
              <div className="text-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{block.content.title}</h1>
                {block.content.subtitle && (
                  <p className="text-lg text-gray-600">{block.content.subtitle}</p>
                )}
              </div>
            )}
            
            {block.type === 'image' && block.content.src && (
              <div className="mb-6">
                <img
                  src={block.content.src}
                  alt={block.content.alt}
                  className="w-full rounded-lg shadow-md"
                />
              </div>
            )}
            
            {block.type === 'price' && (
              <div className="text-center mb-6 p-4 bg-green-50 rounded-lg">
                {block.content.priceLabel && (
                  <p className="text-sm text-green-700 mb-1">{block.content.priceLabel}</p>
                )}
                <p className="text-4xl font-bold text-green-800">{block.content.price}</p>
              </div>
            )}
            
            {block.type === 'features' && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                {(block.content.features || []).map((feature: any, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-gray-700">
                      {typeof feature === 'string' ? feature : `${feature.label} ${feature.unit}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
            
            {block.type === 'description' && (
              <div className="mb-6">
                <p className="text-gray-700 leading-relaxed">{block.content.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderFacebookPreview = () => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Facebook Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">IM</span>
          </div>
          <div>
            <p className="font-semibold text-gray-900">Imobiliária</p>
            <p className="text-sm text-gray-500">2h • 🌐</p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="mb-4">
          <img
            src={property.images[0] || '/placeholder-house.jpg'}
            alt="Imóvel"
            className="w-full rounded-lg"
          />
        </div>
        
        <h3 className="font-bold text-lg mb-2">{property.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{property.description?.substring(0, 150)}...</p>
        
        <div className="flex items-center justify-between">
          <span className="text-green-600 font-bold text-lg">R$ {property.price?.toLocaleString('pt-BR')}</span>
          <div className="flex space-x-2">
            <button className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded text-sm">
              <span>👍</span>
              <span>Curtir</span>
            </button>
            <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 rounded text-sm">
              <span>💬</span>
              <span>Comentar</span>
            </button>
            <button className="flex items-center space-x-1 px-3 py-1 border border-gray-300 rounded text-sm">
              <span>📤</span>
              <span>Compartilhar</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInstagramPreview = () => (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Instagram Header */}
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">IM</span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">imobiliaria</p>
            <p className="text-xs text-gray-500">{property.address.neighborhood}</p>
          </div>
          <span className="text-gray-600">•••</span>
        </div>
      </div>
      
      {/* Image */}
      <div className="aspect-square bg-gray-200">
        <img
          src={property.images[0] || '/placeholder-house.jpg'}
          alt="Imóvel"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex space-x-4">
            <span className="text-2xl">❤️</span>
            <span className="text-2xl">💬</span>
            <span className="text-2xl">📤</span>
          </div>
          <span className="text-2xl">🔖</span>
        </div>
        
        <p className="font-semibold text-sm mb-1">Curtido por você e outras pessoas</p>
        
        <div className="text-sm">
          <p className="mb-1">
            <span className="font-semibold">imobiliaria</span> {property.title}
          </p>
          <p className="text-gray-500">Ver todos os comentários</p>
        </div>
      </div>
    </div>
  );

  const renderWhatsAppPreview = () => (
    <div className="bg-[#0a4d68] rounded-lg p-4 text-white">
      {/* WhatsApp Header */}
      <div className="mb-4 pb-2 border-b border-gray-600">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">🏠</span>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">Anúncio Imóvel</p>
            <p className="text-xs text-gray-300">online</p>
          </div>
        </div>
      </div>
      
      {/* Message */}
      <div className="space-y-3">
        <div className="bg-gray-100 text-gray-900 rounded-lg p-3 max-w-xs ml-auto">
          <div className="flex items-center space-x-2 mb-2">
            <img
              src={property.images[0] || '/placeholder-house.jpg'}
              alt="Imóvel"
              className="w-16 h-16 rounded object-cover"
            />
            <div>
              <p className="font-semibold text-sm">{property.title}</p>
              <p className="text-green-600 font-bold">{property.price ? `R$ ${property.price.toLocaleString('pt-BR')}` : 'Consulte o valor'}</p>
            </div>
          </div>
          <p className="text-xs text-gray-600">
            {property.bedrooms} quartos • {property.area}m² • {property.address.neighborhood}
          </p>
          <button className="mt-2 px-3 py-1 bg-green-500 text-white text-xs rounded">
            Ver detalhes
          </button>
        </div>
        
        <div className="bg-gray-100 text-gray-900 rounded-lg p-3 max-w-xs">
          <p className="text-sm mb-2">Olá! 👋</p>
          <p className="text-sm mb-2">
            Tenho um imóvel incrível que pode ser do seu interesse:
          </p>
          <p className="text-sm">
            📍 {property.address.neighborhood}, {property.address.city}
          </p>
          <p className="text-sm mt-1">
            💰 A partir de R$ {property.price?.toLocaleString('pt-BR')}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            Gostaria de mais informações? 📱
          </p>
        </div>
      </div>
    </div>
  );

  const renderMercadoLivrePreview = () => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* ML Header */}
      <div className="bg-yellow-400 p-3">
        <div className="flex items-center space-x-2">
          <span className="text-yellow-600">🟡</span>
          <span className="font-semibold text-sm">MERCADO LIVRE</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="mb-4">
          <img
            src={property.images[0] || '/placeholder-house.jpg'}
            alt="Imóvel"
            className="w-full rounded-lg"
          />
        </div>
        
        <h3 className="font-bold text-lg mb-2">{property.title}</h3>
        <p className="text-yellow-600 font-bold text-2xl mb-3">
          R$ {property.price?.toLocaleString('pt-BR')}
        </p>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Características:</p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex items-center space-x-1">
              <span>🏠</span>
              <span>{property.bedrooms} quartos</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>🚿</span>
              <span>{property.bathrooms} banheiros</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>📐</span>
              <span>{property.area}m²</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>🚗</span>
              <span>{property.parkingSpaces} vagas</span>
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600">📍 {property.address.neighborhood}, {property.address.city}</p>
        </div>
        
        <button className="w-full bg-blue-600 text-white py-2 rounded font-semibold">
          Comprar agora
        </button>
      </div>
    </div>
  );

  const renderOLXPreview = () => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      {/* OLX Header */}
      <div className="bg-orange-500 p-3">
        <div className="flex items-center space-x-2">
          <span className="text-white font-bold">OLX</span>
          <span className="text-white text-sm">Anúncios</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4">
        <div className="mb-4">
          <img
            src={property.images[0] || '/placeholder-house.jpg'}
            alt="Imóvel"
            className="w-full rounded-lg"
          />
        </div>
        
        <h3 className="font-bold text-lg mb-2">{property.title}</h3>
        <p className="text-orange-600 font-bold text-2xl mb-3">
          R$ {property.price?.toLocaleString('pt-BR')}
        </p>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Detalhes:</p>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>Quartos:</span>
              <span>{property.bedrooms}</span>
            </div>
            <div className="flex justify-between">
              <span>Banheiros:</span>
              <span>{property.bathrooms}</span>
            </div>
            <div className="flex justify-between">
              <span>Área:</span>
              <span>{property.area}m²</span>
            </div>
            <div className="flex justify-between">
              <span>Vagas:</span>
              <span>{property.parkingSpaces}</span>
            </div>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-600">📍 {property.address.neighborhood}, {property.address.city} - {property.address.state}</p>
        </div>
        
        <div className="space-y-2">
          <button className="w-full bg-orange-500 text-white py-2 rounded font-semibold">
            Falar com vendedor
          </button>
          <button className="w-full border border-orange-500 text-orange-500 py-2 rounded font-semibold">
            Salvar anúncio
          </button>
        </div>
      </div>
    </div>
  );

  const selectedDeviceConfig = devices.find(d => d.id === selectedDevice) || devices[0];

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <h2 className="text-lg font-semibold text-gray-900">Preview</h2>
        <p className="text-sm text-gray-600 mt-1">
          Visualização em tempo real para diferentes plataformas
        </p>
      </div>

      {/* Platform Selector */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Plataforma</h3>
        <div className="grid grid-cols-3 gap-2">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              className={`p-2 rounded-lg text-xs font-medium transition-colors ${
                selectedPlatform === platform.id
                  ? `bg-${platform.color}-100 text-${platform.color}-800 border-2 border-${platform.color}-300`
                  : 'bg-gray-100 text-gray-600 border-2 border-transparent hover:bg-gray-200'
              }`}
            >
              <div className="text-lg mb-1">{platform.icon}</div>
              <div>{platform.name}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Device Selector */}
      <div className="p-4 border-b border-gray-200 bg-white">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Dispositivo</h3>
        <div className="flex space-x-2">
          {devices.map((device) => (
            <button
              key={device.id}
              onClick={() => setSelectedDevice(device.id as any)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedDevice === device.id
                  ? 'bg-blue-100 text-blue-800 border border-blue-300'
                  : 'bg-gray-100 text-gray-600 border border-transparent hover:bg-gray-200'
              }`}
            >
              <span>{device.icon}</span>
              <span>{device.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-auto p-4">
        <div 
          className="mx-auto bg-gray-100 rounded-lg p-4 transition-all duration-300"
          style={{
            width: selectedDevice === 'desktop' ? '100%' : selectedDeviceConfig.width,
            maxWidth: selectedDeviceConfig.width,
            height: selectedDeviceConfig.height,
          }}
        >
          <div className="w-full h-full overflow-auto">
            {getPlatformPreview()}
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="p-4 border-t border-gray-200 bg-white">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>Plataforma: {platforms.find(p => p.id === selectedPlatform)?.name}</span>
          <span>Dispositivo: {selectedDeviceConfig.name}</span>
        </div>
      </div>
    </div>
  );
};