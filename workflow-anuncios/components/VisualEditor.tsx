import React, { useState, useCallback, useRef } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Property, AdContent, AdLayoutBlock, AdTemplate } from '../types';
import { BlockPalette } from './BlockPalette';
import { CanvasEditor } from './CanvasEditor';
import { PropertyInspector } from './PropertyInspector';
import { Toolbar } from './Toolbar';
import { PreviewPanel } from './PreviewPanel';

interface VisualEditorProps {
  property: Property;
  initialTemplate?: AdTemplate;
  onSave: (adContent: AdContent) => void;
  onExport: (adContent: AdContent, format: string) => void;
  onSchedule: (adContent: AdContent, date: Date, platforms: string[]) => void;
}

export const VisualEditor: React.FC<VisualEditorProps> = ({
  property,
  initialTemplate,
  onSave,
  onExport,
  onSchedule,
}) => {
  const [adContent, setAdContent] = useState<AdContent>(() => ({
    id: `ad-${Date.now()}`,
    propertyId: property.id,
    templateId: initialTemplate?.id || '',
    blocks: initialTemplate?.layout || [],
    title: property.title,
    description: property.description,
    status: 'draft',
    platforms: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<AdTemplate | null>(initialTemplate || null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      setActiveId(null);
      return;
    }

    setAdContent((prev) => {
      const oldIndex = prev.blocks.findIndex((block) => block.id === active.id);
      const newIndex = prev.blocks.findIndex((block) => block.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        return {
          ...prev,
          blocks: arrayMove(prev.blocks, oldIndex, newIndex),
          updatedAt: new Date(),
        };
      }

      return prev;
    });

    setActiveId(null);
  }, []);

  const handleBlockSelect = useCallback((blockId: string) => {
    setSelectedBlockId(blockId);
  }, []);

  const handleBlockUpdate = useCallback((blockId: string, updates: Partial<AdLayoutBlock>) => {
    setAdContent((prev) => ({
      ...prev,
      blocks: prev.blocks.map((block) =>
        block.id === blockId ? { ...block, ...updates } : block
      ),
      updatedAt: new Date(),
    }));
  }, []);

  const handleBlockDelete = useCallback((blockId: string) => {
    setAdContent((prev) => ({
      ...prev,
      blocks: prev.blocks.filter((block) => block.id !== blockId),
      updatedAt: new Date(),
    }));
    setSelectedBlockId(null);
  }, []);

  const handleBlockAdd = useCallback((newBlock: AdLayoutBlock) => {
    setAdContent((prev) => ({
      ...prev,
      blocks: [...prev.blocks, newBlock],
      updatedAt: new Date(),
    }));
  }, []);

  const handleTemplateChange = useCallback((template: AdTemplate) => {
    setActiveTemplate(template);
    setAdContent((prev) => ({
      ...prev,
      templateId: template.id,
      blocks: template.layout.map(block => ({
        ...block,
        id: `${block.type}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      })),
      updatedAt: new Date(),
    }));
    setSelectedBlockId(null);
  }, []);

  const handleContentUpdate = useCallback((updates: Partial<AdContent>) => {
    setAdContent((prev) => ({
      ...prev,
      ...updates,
      updatedAt: new Date(),
    }));
  }, []);

  const handleSave = useCallback(() => {
    onSave(adContent);
  }, [adContent, onSave]);

  const handleExport = useCallback((format: string) => {
    onExport(adContent, format);
  }, [adContent, onExport]);

  const handleSchedule = useCallback((date: Date, platforms: string[]) => {
    onSchedule(adContent, date, platforms);
  }, [adContent, onSchedule]);

  const selectedBlock = selectedBlockId
    ? adContent.blocks.find((block) => block.id === selectedBlockId)
    : null;

  return (
    <div className="visual-editor h-screen flex flex-col bg-gray-50">
      {/* Toolbar */}
      <Toolbar
        adContent={adContent}
        isPreviewMode={isPreviewMode}
        onPreviewToggle={() => setIsPreviewMode(!isPreviewMode)}
        onSave={handleSave}
        onExport={handleExport}
        onSchedule={handleSchedule}
        onTemplateChange={handleTemplateChange}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Block Palette */}
        {!isPreviewMode && (
          <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
            <BlockPalette
              onBlockAdd={handleBlockAdd}
              selectedTemplate={activeTemplate}
              property={property}
            />
          </div>
        )}

        {/* Center - Canvas Editor */}
        <div className="flex-1 flex flex-col">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <CanvasEditor
              adContent={adContent}
              selectedBlockId={selectedBlockId}
              isPreviewMode={isPreviewMode}
              onBlockSelect={handleBlockSelect}
              onBlockUpdate={handleBlockUpdate}
              onBlockDelete={handleBlockDelete}
            />
            
            <DragOverlay>
              {activeId ? (
                <div className="bg-white p-4 rounded-lg shadow-lg opacity-90">
                  Movendo bloco...
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>

        {/* Right Sidebar - Inspector */}
        {!isPreviewMode && selectedBlock && (
          <div className="w-80 bg-white border-l border-gray-200">
            <PropertyInspector
              block={selectedBlock}
              property={property}
              onUpdate={(updates) => selectedBlock && handleBlockUpdate(selectedBlock.id, updates)}
            />
          </div>
        )}

        {/* Preview Panel */}
        {isPreviewMode && (
          <div className="w-96 bg-white border-l border-gray-200">
            <PreviewPanel
              adContent={adContent}
              property={property}
            />
          </div>
        )}
      </div>
    </div>
  );
};