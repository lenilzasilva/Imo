import React, { useRef, useState, useCallback } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { AdContent, AdLayoutBlock } from '../types';
import { BlockRenderer } from './BlockRenderer';
import { ResizeHandle } from './ResizeHandle';

interface CanvasEditorProps {
  adContent: AdContent;
  selectedBlockId: string | null;
  isPreviewMode: boolean;
  onBlockSelect: (blockId: string) => void;
  onBlockUpdate: (blockId: string, updates: Partial<AdLayoutBlock>) => void;
  onBlockDelete: (blockId: string) => void;
}

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 1000;
const GRID_SIZE = 10;

export const CanvasEditor: React.FC<CanvasEditorProps> = ({
  adContent,
  selectedBlockId,
  isPreviewMode,
  onBlockSelect,
  onBlockUpdate,
  onBlockDelete,
}) => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const snapToGrid = (value: number): number => {
    return Math.round(value / GRID_SIZE) * GRID_SIZE;
  };

  const handleBlockMouseDown = useCallback((e: React.MouseEvent, blockId: string) => {
    if (isPreviewMode) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const block = adContent.blocks.find(b => b.id === blockId);
    if (!block) return;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    setDragOffset({
      x: mouseX - block.position.x,
      y: mouseY - block.position.y,
    });
    
    setIsDragging(true);
    onBlockSelect(blockId);
  }, [adContent.blocks, isPreviewMode, onBlockSelect]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !selectedBlockId) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const newX = snapToGrid(e.clientX - rect.left - dragOffset.x);
    const newY = snapToGrid(e.clientY - rect.top - dragOffset.y);

    // Garantir que o bloco permaneça dentro dos limites do canvas
    const constrainedX = Math.max(0, Math.min(CANVAS_WIDTH - 50, newX));
    const constrainedY = Math.max(0, Math.min(CANVAS_HEIGHT - 50, newY));

    onBlockUpdate(selectedBlockId, {
      position: { x: constrainedX, y: constrainedY },
    });
  }, [isDragging, selectedBlockId, dragOffset, onBlockUpdate]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onBlockSelect('');
    }
  }, [onBlockSelect]);

  const handleBlockDoubleClick = useCallback((blockId: string) => {
    // Implementar edição inline do conteúdo do bloco
    console.log('Editar bloco:', blockId);
  }, []);

  const DraggableBlock: React.FC<{ block: AdLayoutBlock }> = ({ block }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      isDragging: isDraggableDragging,
    } = useDraggable({
      id: block.id,
      disabled: isPreviewMode,
    });

    const style = transform ? {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    const isSelected = selectedBlockId === block.id;
    const isVisible = block.isVisible;

    if (!isVisible) return null;

    return (
      <div
        ref={setNodeRef}
        style={{
          ...style,
          position: 'absolute',
          left: block.position.x,
          top: block.position.y,
          width: block.size.width,
          height: block.size.height,
          zIndex: isSelected ? 1000 : 1,
        }}
        className={`${isSelected ? 'ring-2 ring-blue-500 ring-opacity-50' : ''} ${
          isDraggableDragging ? 'opacity-50' : ''
        } ${!isPreviewMode ? 'cursor-move' : ''}`}
        onMouseDown={(e) => !isDraggableDragging && handleBlockMouseDown(e, block.id)}
        onDoubleClick={() => handleBlockDoubleClick(block.id)}
        {...listeners}
        {...attributes}
      >
        <BlockRenderer
          block={block}
          isPreviewMode={isPreviewMode}
          onUpdate={(updates) => onBlockUpdate(block.id, updates)}
        />

        {/* Controles de redimensionamento */}
        {!isPreviewMode && isSelected && (
          <ResizeHandle
            block={block}
            onUpdate={(updates) => onBlockUpdate(block.id, updates)}
          />
        )}
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-100">
      {/* Canvas Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h3 className="text-sm font-medium text-gray-700">
              Canvas do Anúncio
            </h3>
            <span className="text-xs text-gray-500">
              {adContent.blocks.length} bloco{adContent.blocks.length !== 1 ? 's' : ''}
            </span>
          </div>
          
          {!isPreviewMode && (
            <div className="flex items-center space-x-2">
              <div className="text-xs text-gray-500">
                Tamanho: {CANVAS_WIDTH} × {CANVAS_HEIGHT}px
              </div>
              <div className="w-px h-4 bg-gray-300"></div>
              <button
                className="text-xs text-blue-600 hover:text-blue-800"
                onClick={() => onBlockSelect('')}
              >
                Desmarcar tudo
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto p-8">
        <div
          ref={canvasRef}
          className="relative mx-auto bg-white shadow-lg"
          style={{
            width: CANVAS_WIDTH,
            height: CANVAS_HEIGHT,
            backgroundImage: isPreviewMode ? 'none' : `
              linear-gradient(to right, #f3f4f6 1px, transparent 1px),
              linear-gradient(to bottom, #f3f4f6 1px, transparent 1px)
            `,
            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
          }}
          onClick={handleCanvasClick}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Grid Overlay */}
          {!isPreviewMode && (
            <>
              {/* Grade horizontal */}
              {Array.from({ length: Math.ceil(CANVAS_HEIGHT / GRID_SIZE) }, (_, i) => (
                <div
                  key={`h-${i}`}
                  className="absolute w-full border-t border-gray-200 opacity-30"
                  style={{ top: i * GRID_SIZE }}
                />
              ))}
              
              {/* Grade vertical */}
              {Array.from({ length: Math.ceil(CANVAS_WIDTH / GRID_SIZE) }, (_, i) => (
                <div
                  key={`v-${i}`}
                  className="absolute h-full border-l border-gray-200 opacity-30"
                  style={{ left: i * GRID_SIZE }}
                />
              ))}
            </>
          )}

          {/* Blocks */}
          {adContent.blocks.map((block) => (
            <DraggableBlock key={block.id} block={block} />
          ))}

          {/* Empty State */}
          {adContent.blocks.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-6xl mb-4">🏗️</div>
                <h3 className="text-lg font-medium mb-2">Canvas Vazio</h3>
                <p className="text-sm">
                  Adicione blocos do painel esquerdo para começar a construir seu anúncio
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Canvas Footer */}
      {!isPreviewMode && (
        <div className="bg-white border-t border-gray-200 px-4 py-2">
          <div className="flex items-center justify-between text-xs text-gray-600">
            <div className="flex items-center space-x-4">
              <span>⌨️ Dica: Use as setas do teclado para mover blocos selecionados</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>Grid: {GRID_SIZE}px</span>
              <div className="w-px h-3 bg-gray-300"></div>
              <span>Blocos visíveis: {adContent.blocks.filter(b => b.isVisible).length}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};