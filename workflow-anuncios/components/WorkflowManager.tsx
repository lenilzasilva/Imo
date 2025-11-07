import React, { useState } from 'react';
import { Property, AdTemplate, ExportOptions, ScheduleConfig, GeneratedDescription } from '../types';
import { VisualEditor } from './VisualEditor';
import { useWorkflow, useTemplateManager } from '../utils/useWorkflow';
import { allTemplates } from '../templates';
import { aiDescriptionService } from '../services/aiDescriptionService';

interface WorkflowManagerProps {
  property: Property;
  onSave?: (adContent: any) => void;
  onExport?: (adContent: any, format: string) => void;
  onSchedule?: (adContent: any, config: ScheduleConfig) => void;
  initialTemplateId?: string;
}

export const WorkflowManager: React.FC<WorkflowManagerProps> = ({
  property,
  onSave,
  onExport,
  onSchedule,
  initialTemplateId,
}) => {
  const [currentStep, setCurrentStep] = useState<'template' | 'editor' | 'export'>('template');
  const [showAIDescription, setShowAIDescription] = useState(false);
  const [generatedDescriptions, setGeneratedDescriptions] = useState<GeneratedDescription[]>([]);
  
  const initialTemplate = initialTemplateId 
    ? allTemplates.find(t => t.id === initialTemplateId) 
    : undefined;
    
  const [state, actions] = useWorkflow({
    property,
    initialTemplate,
    autoSave: true,
    saveInterval: 30000,
  });

  const { templates } = useTemplateManager();

  const handleTemplateSelect = (template: AdTemplate) => {
    actions.applyTemplate(template);
    setCurrentStep('editor');
  };

  const handleSave = async () => {
    try {
      await actions.saveAd();
      onSave?.(state.adContent);
    } catch (error) {
      console.error('Erro ao salvar:', error);
    }
  };

  const handleExport = async (format: string) => {
    try {
      const options: ExportOptions = {
        format: format as any,
        quality: 'high',
        size: 'a4',
        includeWatermark: false,
      };
      
      await actions.exportAd(options);
      onExport?.(state.adContent, format);
      setCurrentStep('export');
    } catch (error) {
      console.error('Erro ao exportar:', error);
    }
  };

  const handleSchedule = async (date: Date, platforms: string[]) => {
    try {
      const config: ScheduleConfig = {
        id: `schedule-${Date.now()}`,
        adId: state.adContent.id,
        platforms,
        scheduledDate: date,
        recurrence: 'none',
        timezone: 'America/Sao_Paulo',
        isActive: true,
      };
      
      const scheduleIds = await actions.scheduleAd(config);
      onSchedule?.(state.adContent, config);
      
      console.log('Post agendado com IDs:', scheduleIds);
    } catch (error) {
      console.error('Erro ao agendar:', error);
    }
  };

  const handleGenerateAIDescription = async () => {
    setShowAIDescription(true);
    try {
      const descriptions = await aiDescriptionService.generateMultipleDescriptions(
        property,
        ['professional', 'casual', 'luxury', 'family']
      );
      setGeneratedDescriptions(descriptions);
    } catch (error) {
      console.error('Erro ao gerar descrições:', error);
    }
  };

  const handleSelectAIDescription = (description: GeneratedDescription) => {
    // Update the ad content with selected description
    actions.updateBlock(state.adContent.blocks[0]?.id, {
      content: {
        ...state.adContent.blocks[0]?.content,
        title: description.title,
        description: description.description,
      }
    });
    setShowAIDescription(false);
  };

  const renderTemplateSelector = () => (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Escolha um Template para seu Anúncio
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Selecione um template que melhor se adapte ao tipo do seu imóvel para começar a criar
            um anúncio profissional e atrativo.
          </p>
        </div>

        <div className="mb-8 text-center">
          <button
            onClick={handleGenerateAIDescription}
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <span className="mr-2">🤖</span>
            Gerar Descrição com IA
          </button>
        </div>

        {/* Template Categories */}
        <div className="space-y-8">
          {/* Apartamentos */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">🏢</span>
              Apartamentos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTemplates.filter(t => t.type === 'apartment').map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={() => handleTemplateSelect(template)}
                />
              ))}
            </div>
          </div>

          {/* Casas */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">🏡</span>
              Casas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTemplates.filter(t => t.type === 'house').map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={() => handleTemplateSelect(template)}
                />
              ))}
            </div>
          </div>

          {/* Comerciais */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">🏬</span>
              Imóveis Comerciais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTemplates.filter(t => t.type === 'commercial').map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={() => handleTemplateSelect(template)}
                />
              ))}
            </div>
          </div>

          {/* Terrenos */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">🗺️</span>
              Terrenos
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTemplates.filter(t => t.type === 'land').map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={() => handleTemplateSelect(template)}
                />
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">📱</span>
              Redes Sociais
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allTemplates.filter(t => t.category === 'social').map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onSelect={() => handleTemplateSelect(template)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Description Modal */}
      {showAIDescription && (
        <AIDescriptionModal
          descriptions={generatedDescriptions}
          property={property}
          onSelect={handleSelectAIDescription}
          onClose={() => setShowAIDescription(false)}
        />
      )}
    </div>
  );

  if (currentStep === 'template') {
    return renderTemplateSelector();
  }

  return (
    <VisualEditor
      property={property}
      initialTemplate={initialTemplate}
      onSave={handleSave}
      onExport={handleExport}
      onSchedule={handleSchedule}
    />
  );
};

// Template Card Component
interface TemplateCardProps {
  template: AdTemplate;
  onSelect: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect }) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
      <div className="aspect-video bg-gray-200 flex items-center justify-center">
        <div className="text-4xl">
          {template.type === 'apartment' && '🏢'}
          {template.type === 'house' && '🏡'}
          {template.type === 'commercial' && '🏬'}
          {template.type === 'land' && '🗺️'}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-gray-900">{template.name}</h3>
          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            template.category === 'premium' ? 'bg-yellow-100 text-yellow-800' :
            template.category === 'social' ? 'bg-pink-100 text-pink-800' :
            'bg-green-100 text-green-800'
          }`}>
            {template.category}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 mb-3">{template.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {template.layout.length} bloco{template.layout.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={onSelect}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
          >
            Usar Template
          </button>
        </div>
      </div>
    </div>
  );
};

// AI Description Modal Component
interface AIDescriptionModalProps {
  descriptions: GeneratedDescription[];
  property: Property;
  onSelect: (description: GeneratedDescription) => void;
  onClose: () => void;
}

const AIDescriptionModal: React.FC<AIDescriptionModalProps> = ({
  descriptions,
  property,
  onSelect,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Descrições Geradas por IA
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="sr-only">Fechar</span>
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {descriptions.map((description, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 cursor-pointer"
                onClick={() => onSelect(description)}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">{description.title}</h3>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    description.tone === 'luxury' ? 'bg-purple-100 text-purple-800' :
                    description.tone === 'family' ? 'bg-blue-100 text-blue-800' :
                    description.tone === 'casual' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {description.tone}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {description.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {description.highlights.length} destaques
                  </span>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Usar esta descrição
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};