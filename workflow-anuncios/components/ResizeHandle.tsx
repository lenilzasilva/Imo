import React, { useState, useCallback } from 'react';
import { AdLayoutBlock } from '../types';

interface ResizeHandleProps {
  block: AdLayoutBlock;
  onUpdate: (updates: Partial<AdLayoutBlock>) => void;
}

type HandlePosition = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

const MIN_SIZE = { width: 50, height: 30 };

export const ResizeHandle: React.FC<ResizeHandleProps> = ({ block, onUpdate }) => {
  const [isResizing, setIsResizing] = useState(false);
  const [resizeStart, setResizeStart] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
    position: HandlePosition;
  } | null>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent, position: HandlePosition) => {
    e.preventDefault();
    e.stopPropagation();

    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: block.size.width,
      height: block.size.height,
      position,
    });
  }, [block.size]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing || !resizeStart) return;

    const deltaX = e.clientX - resizeStart.x;
    const deltaY = e.clientY - resizeStart.y;

    let newWidth = block.size.width;
    let newHeight = block.size.height;
    let newX = block.position.x;
    let newY = block.position.y;

    switch (resizeStart.position) {
      case 'nw':
        newWidth = Math.max(MIN_SIZE.width, resizeStart.width - deltaX);
        newHeight = Math.max(MIN_SIZE.height, resizeStart.height - deltaY);
        newX = block.position.x + (resizeStart.width - newWidth);
        newY = block.position.y + (resizeStart.height - newHeight);
        break;

      case 'n':
        newHeight = Math.max(MIN_SIZE.height, resizeStart.height - deltaY);
        newY = block.position.y + (resizeStart.height - newHeight);
        break;

      case 'ne':
        newWidth = Math.max(MIN_SIZE.width, resizeStart.width + deltaX);
        newHeight = Math.max(MIN_SIZE.height, resizeStart.height - deltaY);
        newY = block.position.y + (resizeStart.height - newHeight);
        break;

      case 'e':
        newWidth = Math.max(MIN_SIZE.width, resizeStart.width + deltaX);
        break;

      case 'se':
        newWidth = Math.max(MIN_SIZE.width, resizeStart.width + deltaX);
        newHeight = Math.max(MIN_SIZE.height, resizeStart.height + deltaY);
        break;

      case 's':
        newHeight = Math.max(MIN_SIZE.height, resizeStart.height + deltaY);
        break;

      case 'sw':
        newWidth = Math.max(MIN_SIZE.width, resizeStart.width - deltaX);
        newHeight = Math.max(MIN_SIZE.height, resizeStart.height + deltaY);
        newX = block.position.x + (resizeStart.width - newWidth);
        break;

      case 'w':
        newWidth = Math.max(MIN_SIZE.width, resizeStart.width - deltaX);
        newX = block.position.x + (resizeStart.width - newWidth);
        break;
    }

    // Snap to grid (10px)
    const GRID_SIZE = 10;
    newWidth = Math.round(newWidth / GRID_SIZE) * GRID_SIZE;
    newHeight = Math.round(newHeight / GRID_SIZE) * GRID_SIZE;
    newX = Math.round(newX / GRID_SIZE) * GRID_SIZE;
    newY = Math.round(newY / GRID_SIZE) * GRID_SIZE;

    // Ensure minimum size
    newWidth = Math.max(MIN_SIZE.width, newWidth);
    newHeight = Math.max(MIN_SIZE.height, newHeight);

    onUpdate({
      size: { width: newWidth, height: newHeight },
      position: { x: newX, y: newY },
    });
  }, [isResizing, resizeStart, onUpdate, block.size, block.position]);

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
    setResizeStart(null);
  }, []);

  // Add global mouse move and up listeners
  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isResizing, handleMouseMove, handleMouseUp]);

  const handleStyle = {
    position: 'absolute' as const,
    width: '8px',
    height: '8px',
    backgroundColor: '#3b82f6',
    border: '2px solid white',
    borderRadius: '50%',
    cursor: 'pointer',
    zIndex: 1001,
  };

  return (
    <>
      {/* Northwest handle */}
      <div
        style={{
          ...handleStyle,
          top: '-4px',
          left: '-4px',
          cursor: 'nw-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'nw')}
      />

      {/* North handle */}
      <div
        style={{
          ...handleStyle,
          top: '-4px',
          left: '50%',
          transform: 'translateX(-50%)',
          cursor: 'n-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'n')}
      />

      {/* Northeast handle */}
      <div
        style={{
          ...handleStyle,
          top: '-4px',
          right: '-4px',
          cursor: 'ne-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'ne')}
      />

      {/* East handle */}
      <div
        style={{
          ...handleStyle,
          top: '50%',
          right: '-4px',
          transform: 'translateY(-50%)',
          cursor: 'e-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'e')}
      />

      {/* Southeast handle */}
      <div
        style={{
          ...handleStyle,
          bottom: '-4px',
          right: '-4px',
          cursor: 'se-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'se')}
      />

      {/* South handle */}
      <div
        style={{
          ...handleStyle,
          bottom: '-4px',
          left: '50%',
          transform: 'translateX(-50%)',
          cursor: 's-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 's')}
      />

      {/* Southwest handle */}
      <div
        style={{
          ...handleStyle,
          bottom: '-4px',
          left: '-4px',
          cursor: 'sw-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'sw')}
      />

      {/* West handle */}
      <div
        style={{
          ...handleStyle,
          top: '50%',
          left: '-4px',
          transform: 'translateY(-50%)',
          cursor: 'w-resize',
        }}
        onMouseDown={(e) => handleMouseDown(e, 'w')}
      />

      {/* Selection border */}
      <div
        className="absolute inset-0 border-2 border-blue-500 border-dashed pointer-events-none"
        style={{ zIndex: 1000 }}
      />

      {/* Block info tooltip */}
      <div
        className="absolute -top-8 left-0 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap pointer-events-none"
        style={{ zIndex: 1002 }}
      >
        {block.size.width} × {block.size.height}px
      </div>
    </>
  );
};