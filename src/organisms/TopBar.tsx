import { Download, Workflow, ZoomIn, ZoomOut, Maximize2, Trash2, Undo2, Redo2 } from 'lucide-react';
import { useReactFlow } from '@xyflow/react';
import { Button } from '../atoms/Button';
import { IconButton } from '../atoms/IconButton';
import { Tooltip } from '../atoms/Tooltip';
import { Badge } from '../atoms/Badge';

interface TopBarProps {
  nodeCount: number;
  edgeCount: number;
  onExport: () => void;
  onClear: () => void;
}

export function TopBar({ nodeCount, edgeCount, onExport, onClear }: TopBarProps) {
  const { zoomIn, zoomOut, fitView } = useReactFlow();

  return (
    <header className="flex items-center gap-3 px-4 py-2.5 bg-gray-900 border-b border-gray-800 z-10 flex-shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-2.5 mr-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-500/25">
          <Workflow size={16} className="text-white" />
        </div>
        <div className="leading-none">
          <p className="text-sm font-bold text-white tracking-tight">Node Editor</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Visual Workflow Builder</p>
        </div>
      </div>

      <div className="w-px h-6 bg-gray-800 mx-1" />

      {/* Stats */}
      <div className="flex items-center gap-2">
        <Badge variant="info">
          {nodeCount} {nodeCount === 1 ? 'node' : 'nodes'}
        </Badge>
        <Badge variant="default">
          {edgeCount} {edgeCount === 1 ? 'edge' : 'edges'}
        </Badge>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Undo / Redo (visual only — state is external) */}
      <div className="flex items-center gap-1">
        <Tooltip content="Undo (Ctrl+Z)">
          <IconButton aria-label="Undo" variant="ghost" size="sm" disabled>
            <Undo2 size={14} />
          </IconButton>
        </Tooltip>
        <Tooltip content="Redo (Ctrl+Y)">
          <IconButton aria-label="Redo" variant="ghost" size="sm" disabled>
            <Redo2 size={14} />
          </IconButton>
        </Tooltip>
      </div>

      <div className="w-px h-5 bg-gray-800" />

      {/* Zoom controls */}
      <div className="flex items-center gap-1">
        <Tooltip content="Zoom in">
          <IconButton aria-label="Zoom in" variant="ghost" size="sm" onClick={() => zoomIn()}>
            <ZoomIn size={14} />
          </IconButton>
        </Tooltip>
        <Tooltip content="Zoom out">
          <IconButton aria-label="Zoom out" variant="ghost" size="sm" onClick={() => zoomOut()}>
            <ZoomOut size={14} />
          </IconButton>
        </Tooltip>
        <Tooltip content="Fit view">
          <IconButton aria-label="Fit view" variant="ghost" size="sm" onClick={() => fitView({ padding: 0.2 })}>
            <Maximize2 size={14} />
          </IconButton>
        </Tooltip>
      </div>

      <div className="w-px h-5 bg-gray-800" />

      {/* Actions */}
      <Tooltip content="Clear all nodes">
        <Button variant="danger" size="sm" onClick={onClear}>
          <Trash2 size={13} />
          Clear
        </Button>
      </Tooltip>

      <Button variant="primary" size="sm" onClick={onExport}>
        <Download size={13} />
        Export JSON
      </Button>
    </header>
  );
}
