import { Node } from '@xyflow/react';
import {
  Settings2, Zap, Globe, GitBranch, Terminal,
  Lightbulb, MousePointerClick,
} from 'lucide-react';
import { PropertyRow } from '../molecules/PropertyRow';
import { Badge } from '../atoms/Badge';
import type { WorkflowNodeData, NodeField, BadgeVariant } from '../types';

interface PropertiesPanelProps {
  selectedNode: Node<WorkflowNodeData> | null;
  onFieldChange: (nodeId: string, key: string, value: string | number | boolean) => void;
}

const categoryBadge: Record<string, BadgeVariant> = {
  trigger: 'success',
  action: 'info',
  condition: 'warning',
  output: 'default',
};

const categoryIcon: Record<string, React.ReactNode> = {
  trigger: <Zap size={14} />,
  action: <Globe size={14} />,
  condition: <GitBranch size={14} />,
  output: <Terminal size={14} />,
};

const categoryLabel: Record<string, string> = {
  trigger: 'Trigger',
  action: 'Action',
  condition: 'Condition',
  output: 'Output',
};

export function PropertiesPanel({ selectedNode, onFieldChange }: PropertiesPanelProps) {
  if (!selectedNode) {
    return (
      <aside className="w-64 flex-shrink-0 bg-gray-900 border-l border-gray-800 flex flex-col overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
          <Settings2 size={16} className="text-indigo-400" />
          <h2 className="text-sm font-semibold text-gray-200">Properties</h2>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-5 text-gray-600">
          <MousePointerClick size={36} className="text-gray-700" />
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1.5">No node selected</p>
            <p className="text-xs leading-relaxed">Click on any node in the canvas to view and edit its properties here.</p>
          </div>
          <div className="w-full space-y-2 text-left">
            <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider flex items-center gap-1.5">
              <Lightbulb size={11} /> Tips
            </p>
            <ul className="text-xs text-gray-600 space-y-1.5 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-indigo-500 mt-0.5">•</span>
                Drag nodes from the left palette onto the canvas
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-indigo-500 mt-0.5">•</span>
                Connect nodes by dragging from the circle handles
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-indigo-500 mt-0.5">•</span>
                Use the Export button to download workflow JSON
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-indigo-500 mt-0.5">•</span>
                Delete selected nodes with the Backspace key
              </li>
            </ul>
          </div>
        </div>
      </aside>
    );
  }

  const data = selectedNode.data;

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-900 border-l border-gray-800 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
        <Settings2 size={16} className="text-indigo-400" />
        <h2 className="text-sm font-semibold text-gray-200">Properties</h2>
      </div>

      {/* Node info */}
      <div className="px-4 py-3 border-b border-gray-800 bg-gray-800/30">
        <div className="flex items-center gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-100 truncate">{data.label}</p>
            <p className="text-xs text-gray-500 truncate">{data.subtype}</p>
          </div>
          <Badge variant={categoryBadge[data.category] ?? 'default'} className="flex-shrink-0">
            {categoryIcon[data.category]}
            {categoryLabel[data.category]}
          </Badge>
        </div>
        {data.description && (
          <p className="text-xs text-gray-500 leading-relaxed">{data.description}</p>
        )}
        <p className="text-[10px] text-gray-700 mt-1.5 font-mono">ID: {selectedNode.id}</p>
      </div>

      {/* Fields */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {(data.fields as NodeField[]).map((field) => (
          <PropertyRow
            key={field.key}
            field={field}
            onChange={(key, value) => onFieldChange(selectedNode.id, key, value)}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-gray-800 bg-gray-950/50">
        <p className="text-[11px] text-gray-600">
          Changes apply immediately to the canvas.
        </p>
      </div>
    </aside>
  );
}
