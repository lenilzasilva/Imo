import { useState, useCallback, useEffect } from 'react';
import { AdContent, AdLayoutBlock, Property, AdTemplate, ExportOptions, ScheduleConfig } from '../types';
import { aiDescriptionService } from '../services/aiDescriptionService';
import { exportService } from '../services/exportService';
import { schedulingService } from '../services/schedulingService';
import { v4 as uuidv4 } from 'uuid';

interface UseWorkflowOptions {
  property: Property;
  initialTemplate?: AdTemplate;
  autoSave?: boolean;
  saveInterval?: number;
}

interface WorkflowState {
  adContent: AdContent;
  isLoading: boolean;
  isSaving: boolean;
  isExporting: boolean;
  error: string | null;
  savedAt: Date | null;
  exportProgress: number;
}

interface WorkflowActions {
  saveAd: () => Promise<void>;
  exportAd: (options: ExportOptions) => Promise<void>;
  scheduleAd: (config: ScheduleConfig) => Promise<string[]>;
  generateDescription: (tone?: string) => Promise<void>;
  applyTemplate: (template: AdTemplate) => void;
  updateBlock: (blockId: string, updates: Partial<AdLayoutBlock>) => void;
  addBlock: (block: AdLayoutBlock) => void;
  removeBlock: (blockId: string) => void;
  duplicateBlock: (blockId: string) => void;
  clearCanvas: () => void;
  resetWorkflow: () => void;
}

export const useWorkflow = (options: UseWorkflowOptions): [WorkflowState, WorkflowActions] => {
  const { property, initialTemplate, autoSave = true, saveInterval = 30000 } = options;
  
  const [state, setState] = useState<WorkflowState>(() => ({
    adContent: {
      id: `ad-${Date.now()}`,
      propertyId: property.id,
      templateId: initialTemplate?.id || '',
      blocks: initialTemplate?.layout.map(block => ({
        ...block,
        id: `${block.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      })) || [],
      title: property.title,
      description: property.description,
      status: 'draft',
      platforms: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    isLoading: false,
    isSaving: false,
    isExporting: false,
    error: null,
    savedAt: null,
    exportProgress: 0,
  }));

  // Auto-save effect
  useEffect(() => {
    if (!autoSave) return;

    const interval = setInterval(async () => {
      if (state.adContent.blocks.length > 0) {
        await saveAd();
      }
    }, saveInterval);

    return () => clearInterval(interval);
  }, [autoSave, saveInterval, state.adContent]);

  // Local storage persistence
  useEffect(() => {
    const saved = localStorage.getItem(`workflow-${property.id}`);
    if (saved) {
      try {
        const savedData = JSON.parse(saved);
        setState(prev => ({
          ...prev,
          adContent: {
            ...savedData,
            createdAt: new Date(savedData.createdAt),
            updatedAt: new Date(savedData.updatedAt),
          },
        }));
      } catch (error) {
        console.error('Erro ao carregar dados salvos:', error);
      }
    }
  }, [property.id]);

  const saveAd = useCallback(async () => {
    setState(prev => ({ ...prev, isSaving: true, error: null }));
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Save to localStorage
      const adToSave = {
        ...state.adContent,
        updatedAt: new Date(),
      };
      
      localStorage.setItem(`workflow-${property.id}`, JSON.stringify(adToSave));
      
      setState(prev => ({
        ...prev,
        adContent: adToSave,
        isSaving: false,
        savedAt: new Date(),
      }));
      
      console.log('Anúncio salvo com sucesso!');
    } catch (error) {
      setState(prev => ({
        ...prev,
        isSaving: false,
        error: error instanceof Error ? error.message : 'Erro ao salvar',
      }));
      throw error;
    }
  }, [state.adContent, property.id]);

  const exportAd = useCallback(async (options: ExportOptions) => {
    setState(prev => ({ ...prev, isExporting: true, exportProgress: 0, error: null }));
    
    try {
      setState(prev => ({ ...prev, exportProgress: 25 }));
      
      const blob = await exportService.exportAd(state.adContent, options);
      
      setState(prev => ({ ...prev, exportProgress: 75 }));
      
      // Download file
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${state.adContent.title.replace(/\s+/g, '-').toLowerCase()}.${options.format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      setState(prev => ({ ...prev, exportProgress: 100, isExporting: false }));
      
      setTimeout(() => {
        setState(prev => ({ ...prev, exportProgress: 0 }));
      }, 2000);
      
    } catch (error) {
      setState(prev => ({
        ...prev,
        isExporting: false,
        exportProgress: 0,
        error: error instanceof Error ? error.message : 'Erro ao exportar',
      }));
      throw error;
    }
  }, [state.adContent]);

  const scheduleAd = useCallback(async (config: ScheduleConfig): Promise<string[]> => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      const scheduleIds = await schedulingService.createRecurringSchedule(
        state.adContent,
        config
      );
      
      setState(prev => ({
        ...prev,
        adContent: {
          ...prev.adContent,
          status: 'scheduled',
          scheduledDate: config.scheduledDate,
        },
        isLoading: false,
      }));
      
      return scheduleIds;
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erro ao agendar',
      }));
      throw error;
    }
  }, [state.adContent]);

  const generateDescription = useCallback(async (tone?: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    try {
      if (tone) {
        aiDescriptionService.updateConfig({ tone: tone as any });
      }
      
      const description = await aiDescriptionService.generateDescription(property);
      
      setState(prev => ({
        ...prev,
        adContent: {
          ...prev.adContent,
          description: description.description,
          title: description.title,
        },
        isLoading: false,
      }));
      
    } catch (error) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Erro ao gerar descrição',
      }));
      throw error;
    }
  }, [property]);

  const applyTemplate = useCallback((template: AdTemplate) => {
    setState(prev => ({
      ...prev,
      adContent: {
        ...prev.adContent,
        templateId: template.id,
        blocks: template.layout.map(block => ({
          ...block,
          id: `${block.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        })),
        updatedAt: new Date(),
      },
    }));
  }, []);

  const updateBlock = useCallback((blockId: string, updates: Partial<AdLayoutBlock>) => {
    setState(prev => ({
      ...prev,
      adContent: {
        ...prev.adContent,
        blocks: prev.adContent.blocks.map(block =>
          block.id === blockId ? { ...block, ...updates } : block
        ),
        updatedAt: new Date(),
      },
    }));
  }, []);

  const addBlock = useCallback((block: AdLayoutBlock) => {
    setState(prev => ({
      ...prev,
      adContent: {
        ...prev.adContent,
        blocks: [...prev.adContent.blocks, block],
        updatedAt: new Date(),
      },
    }));
  }, []);

  const removeBlock = useCallback((blockId: string) => {
    setState(prev => ({
      ...prev,
      adContent: {
        ...prev.adContent,
        blocks: prev.adContent.blocks.filter(block => block.id !== blockId),
        updatedAt: new Date(),
      },
    }));
  }, []);

  const duplicateBlock = useCallback((blockId: string) => {
    const blockToDuplicate = state.adContent.blocks.find(block => block.id === blockId);
    if (!blockToDuplicate) return;
    
    const duplicatedBlock: AdLayoutBlock = {
      ...blockToDuplicate,
      id: `${blockToDuplicate.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      position: {
        x: blockToDuplicate.position.x + 20,
        y: blockToDuplicate.position.y + 20,
      },
    };
    
    addBlock(duplicatedBlock);
  }, [state.adContent.blocks, addBlock]);

  const clearCanvas = useCallback(() => {
    setState(prev => ({
      ...prev,
      adContent: {
        ...prev.adContent,
        blocks: [],
        updatedAt: new Date(),
      },
    }));
  }, []);

  const resetWorkflow = useCallback(() => {
    setState({
      adContent: {
        id: `ad-${Date.now()}`,
        propertyId: property.id,
        templateId: initialTemplate?.id || '',
        blocks: initialTemplate?.layout.map(block => ({
          ...block,
          id: `${block.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        })) || [],
        title: property.title,
        description: property.description,
        status: 'draft',
        platforms: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      isLoading: false,
      isSaving: false,
      isExporting: false,
      error: null,
      savedAt: null,
      exportProgress: 0,
    });
    
    localStorage.removeItem(`workflow-${property.id}`);
  }, [property.id, property.title, property.description, initialTemplate]);

  const actions: WorkflowActions = {
    saveAd,
    exportAd,
    scheduleAd,
    generateDescription,
    applyTemplate,
    updateBlock,
    addBlock,
    removeBlock,
    duplicateBlock,
    clearCanvas,
    resetWorkflow,
  };

  return [state, actions];
};

// Additional hook for template management
export const useTemplateManager = () => {
  const [templates, setTemplates] = useState<AdTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load templates
    const loadTemplates = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/templates');
        const data = await response.json();
        setTemplates(data);
      } catch (error) {
        console.error('Erro ao carregar templates:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTemplates();
  }, []);

  const createCustomTemplate = useCallback((template: Omit<AdTemplate, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTemplate: AdTemplate = {
      ...template,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setTemplates(prev => [...prev, newTemplate]);
    
    // Save to localStorage for persistence
    const saved = JSON.parse(localStorage.getItem('customTemplates') || '[]');
    saved.push(newTemplate);
    localStorage.setItem('customTemplates', JSON.stringify(saved));
    
    return newTemplate;
  }, []);

  const updateTemplate = useCallback((templateId: string, updates: Partial<AdTemplate>) => {
    setTemplates(prev => prev.map(template =>
      template.id === templateId
        ? { ...template, ...updates, updatedAt: new Date() }
        : template
    ));
  }, []);

  const deleteTemplate = useCallback((templateId: string) => {
    setTemplates(prev => prev.filter(template => template.id !== templateId));
    
    // Remove from localStorage
    const saved = JSON.parse(localStorage.getItem('customTemplates') || '[]');
    const filtered = saved.filter((t: AdTemplate) => t.id !== templateId);
    localStorage.setItem('customTemplates', JSON.stringify(filtered));
  }, []);

  return {
    templates,
    isLoading,
    createCustomTemplate,
    updateTemplate,
    deleteTemplate,
  };
};