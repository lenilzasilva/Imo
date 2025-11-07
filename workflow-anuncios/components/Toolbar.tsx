import React, { useState } from 'react';
import { AdContent, AdTemplate, ExportOptions } from '../types';
import { allTemplates } from '../templates';

interface ToolbarProps {
  adContent: AdContent;
  isPreviewMode: boolean;
  onPreviewToggle: () => void;
  onSave: () => void;
  onExport: (format: string) => void;
  onSchedule: (date: Date, platforms: string[]) => void;
  onTemplateChange: (template: AdTemplate) => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  adContent,
  isPreviewMode,
  onPreviewToggle,
  onSave,
  onExport,
  onSchedule,
  onTemplateChange,
}) => {
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: 'pdf',
    quality: 'high',
    size: 'a4',
    includeWatermark: false,
  });
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const platforms = [
    { id: 'web', name: 'Site Web', icon: '🌐' },
    { id: 'facebook', name: 'Facebook', icon: '📘' },
    { id: 'instagram', name: 'Instagram', icon: '📷' },
    { id: 'zap', name: 'WhatsApp', icon: '💬' },
    { id: 'ml', name: 'Mercado Livre', icon: '🛒' },
    { id: 'olx', name: 'OLX', icon: '🏠' },
  ];

  const handleTemplateSelect = (template: AdTemplate) => {
    onTemplateChange(template);
    setShowTemplateSelector(false);
  };

  const handleExport = () => {
    onExport(exportOptions.format);
    setShowExportDialog(false);
  };

  const handleSchedule = () => {
    if (scheduleDate && scheduleTime && selectedPlatforms.length > 0) {
      const dateTime = new Date(`${scheduleDate}T${scheduleTime}`);
      onSchedule(dateTime, selectedPlatforms);
      setShowScheduleDialog(false);
      setScheduleDate('');
      setScheduleTime('');
      setSelectedPlatforms([]);
    }
  };

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platformId)
        ? prev.filter(p => p !== platformId)
        : [...prev, platformId]
    );
  };

  return (
    <>
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            {/* Logo/Title */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">🏠</span>
              </div>
              <h1 className="text-lg font-semibold text-gray-900">Editor de Anúncios</h1>
            </div>

            {/* Template Selector */}
            <div className="relative">
              <button
                onClick={() => setShowTemplateSelector(!showTemplateSelector)}
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                <span>📋</span>
                <span>Templates</span>
                <span className="text-gray-400">▼</span>
              </button>

              {showTemplateSelector && (
                <div className="absolute top-full left-0 mt-1 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-4">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Escolher Template</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {allTemplates.map((template) => (
                        <div
                          key={template.id}
                          onClick={() => handleTemplateSelect(template)}
                          className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-2xl">
                              {template.type === 'apartment' && '🏢'}
                              {template.type === 'house' && '🏡'}
                              {template.type === 'commercial' && '🏬'}
                              {template.type === 'land' && '🗺️'}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900">{template.name}</p>
                              <p className="text-xs text-gray-500 mt-1">{template.description}</p>
                              <div className="flex items-center mt-2">
                                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                                  template.category === 'premium' ? 'bg-yellow-400' :
                                  template.category === 'social' ? 'bg-pink-400' :
                                  'bg-green-400'
                                }`}></span>
                                <span className="text-xs text-gray-600 capitalize">{template.category}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center Section - Status */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                adContent.status === 'draft' ? 'bg-gray-100 text-gray-800' :
                adContent.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                adContent.status === 'published' ? 'bg-green-100 text-green-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {adContent.status === 'draft' && '📝'}
                {adContent.status === 'scheduled' && '⏰'}
                {adContent.status === 'published' && '✅'}
                {adContent.status === 'expired' && '⏳'}
                {adContent.status.charAt(0).toUpperCase() + adContent.status.slice(1)}
              </span>
            </div>
            <div className="text-sm text-gray-500">
              {adContent.blocks.length} blocos
            </div>
          </div>

          {/* Right Section - Actions */}
          <div className="flex items-center space-x-2">
            {/* Preview Toggle */}
            <button
              onClick={onPreviewToggle}
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isPreviewMode
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span>👁️</span>
              <span>{isPreviewMode ? 'Editar' : 'Visualizar'}</span>
            </button>

            {/* Save */}
            <button
              onClick={onSave}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
            >
              <span>💾</span>
              <span>Salvar</span>
            </button>

            {/* Export */}
            <button
              onClick={() => setShowExportDialog(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
            >
              <span>📤</span>
              <span>Exportar</span>
            </button>

            {/* Schedule */}
            <button
              onClick={() => setShowScheduleDialog(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
            >
              <span>⏰</span>
              <span>Agendar</span>
            </button>
          </div>
        </div>
      </div>

      {/* Export Dialog */}
      {showExportDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4">Exportar Anúncio</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Formato
                </label>
                <select
                  value={exportOptions.format}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, format: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="pdf">PDF</option>
                  <option value="png">PNG</option>
                  <option value="jpg">JPG</option>
                  <option value="html">HTML</option>
                  <option value="docx">DOCX</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tamanho
                </label>
                <select
                  value={exportOptions.size}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, size: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="a4">A4</option>
                  <option value="a3">A3</option>
                  <option value="square">Quadrado (1080x1080)</option>
                  <option value="story">Story (1080x1920)</option>
                  <option value="custom">Customizado</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Qualidade
                </label>
                <select
                  value={exportOptions.quality}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, quality: e.target.value as any }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="high">Alta</option>
                  <option value="medium">Média</option>
                  <option value="low">Baixa</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="watermark"
                  checked={exportOptions.includeWatermark}
                  onChange={(e) => setExportOptions(prev => ({ ...prev, includeWatermark: e.target.checked }))}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="watermark" className="ml-2 block text-sm text-gray-700">
                  Incluir marca d'água
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowExportDialog(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700"
              >
                Exportar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Dialog */}
      {showScheduleDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h2 className="text-lg font-semibold mb-4">Agendar Publicação</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Data
                </label>
                <input
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hora
                </label>
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Plataformas
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {platforms.map((platform) => (
                    <div
                      key={platform.id}
                      onClick={() => togglePlatform(platform.id)}
                      className={`flex items-center space-x-2 p-2 rounded-md cursor-pointer border ${
                        selectedPlatforms.includes(platform.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <span>{platform.icon}</span>
                      <span className="text-sm">{platform.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowScheduleDialog(false)}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSchedule}
                disabled={!scheduleDate || !scheduleTime || selectedPlatforms.length === 0}
                className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Agendar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};