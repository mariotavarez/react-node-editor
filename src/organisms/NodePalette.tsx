import { useState } from 'react';
import {
  Zap, Clock, Hand, Globe, Shuffle, Filter,
  GitBranch, ToggleLeft, Timer, Terminal, Bell, Webhook,
  ChevronDown, ChevronRight, Layers,
} from 'lucide-react';
import { NodeTypeCard } from '../molecules/NodeTypeCard';
import type { NodeTypeDefinition, NodeCategory } from '../types';

const nodeTypes: Array<{
  category: NodeCategory;
  label: string;
  color: string;
  headerColor: string;
  nodes: NodeTypeDefinition[];
}> = [
  {
    category: 'trigger',
    label: 'Triggers',
    color: 'text-emerald-400',
    headerColor: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    nodes: [
      {
        type: 'trigger',
        label: 'Webhook',
        subtype: 'Webhook',
        category: 'trigger',
        description: 'Receive HTTP requests',
        fields: [
          { key: 'path', label: 'Path', type: 'text', value: '/webhook' },
          { key: 'method', label: 'Method', type: 'select', value: 'POST', options: ['GET', 'POST', 'PUT', 'PATCH'] },
          { key: 'auth', label: 'Auth Required', type: 'boolean', value: false },
        ],
      },
      {
        type: 'trigger',
        label: 'Schedule',
        subtype: 'Schedule',
        category: 'trigger',
        description: 'Run on a cron schedule',
        fields: [
          { key: 'cron', label: 'Cron Expression', type: 'text', value: '0 * * * *' },
          { key: 'timezone', label: 'Timezone', type: 'select', value: 'UTC', options: ['UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London'] },
        ],
      },
      {
        type: 'trigger',
        label: 'Manual',
        subtype: 'Manual',
        category: 'trigger',
        description: 'Trigger manually',
        fields: [
          { key: 'payload', label: 'Sample Payload', type: 'textarea', value: '{"key": "value"}' },
        ],
      },
    ],
  },
  {
    category: 'action',
    label: 'Actions',
    color: 'text-blue-400',
    headerColor: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    nodes: [
      {
        type: 'action',
        label: 'HTTP Request',
        subtype: 'HTTP Request',
        category: 'action',
        description: 'Make an HTTP call',
        fields: [
          { key: 'url', label: 'URL', type: 'text', value: 'https://api.example.com' },
          { key: 'method', label: 'Method', type: 'select', value: 'GET', options: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] },
          { key: 'body', label: 'Request Body', type: 'textarea', value: '' },
          { key: 'timeout', label: 'Timeout (ms)', type: 'number', value: 5000 },
        ],
      },
      {
        type: 'action',
        label: 'Transform Data',
        subtype: 'Transform Data',
        category: 'action',
        description: 'Map and reshape data',
        fields: [
          { key: 'expression', label: 'Expression', type: 'textarea', value: '{ id: $.id }' },
          { key: 'format', label: 'Output Format', type: 'select', value: 'JSON', options: ['JSON', 'XML', 'CSV', 'YAML'] },
        ],
      },
      {
        type: 'action',
        label: 'Filter',
        subtype: 'Filter',
        category: 'action',
        description: 'Filter array items',
        fields: [
          { key: 'field', label: 'Field', type: 'text', value: 'status' },
          { key: 'value', label: 'Value', type: 'text', value: 'active' },
          { key: 'invert', label: 'Invert Match', type: 'boolean', value: false },
        ],
      },
    ],
  },
  {
    category: 'condition',
    label: 'Conditions',
    color: 'text-amber-400',
    headerColor: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    nodes: [
      {
        type: 'condition',
        label: 'If/Else',
        subtype: 'If/Else',
        category: 'condition',
        description: 'Branch on a condition',
        fields: [
          { key: 'field', label: 'Field', type: 'text', value: 'status' },
          { key: 'operator', label: 'Operator', type: 'select', value: 'equals', options: ['equals', 'not equals', 'contains', 'greater than', 'less than', 'is empty', 'is not empty'] },
          { key: 'value', label: 'Value', type: 'text', value: '' },
        ],
      },
      {
        type: 'condition',
        label: 'Switch',
        subtype: 'Switch',
        category: 'condition',
        description: 'Multi-branch routing',
        fields: [
          { key: 'field', label: 'Switch On', type: 'text', value: 'type' },
          { key: 'default', label: 'Default Route', type: 'text', value: 'fallback' },
        ],
      },
      {
        type: 'condition',
        label: 'Wait',
        subtype: 'Wait',
        category: 'condition',
        description: 'Pause execution',
        fields: [
          { key: 'duration', label: 'Duration (ms)', type: 'number', value: 1000 },
          { key: 'unit', label: 'Unit', type: 'select', value: 'ms', options: ['ms', 'seconds', 'minutes', 'hours'] },
        ],
      },
    ],
  },
  {
    category: 'output',
    label: 'Outputs',
    color: 'text-violet-400',
    headerColor: 'bg-violet-500/15 text-violet-400 border-violet-500/20',
    nodes: [
      {
        type: 'output',
        label: 'Log',
        subtype: 'Log',
        category: 'output',
        description: 'Write to application log',
        fields: [
          { key: 'level', label: 'Log Level', type: 'select', value: 'info', options: ['debug', 'info', 'warn', 'error'] },
          { key: 'message', label: 'Message', type: 'textarea', value: '{{data}}' },
        ],
      },
      {
        type: 'output',
        label: 'Notify',
        subtype: 'Notify',
        category: 'output',
        description: 'Send a notification',
        fields: [
          { key: 'channel', label: 'Channel', type: 'text', value: '#general' },
          { key: 'message', label: 'Message', type: 'textarea', value: 'Workflow completed' },
          { key: 'urgent', label: 'Urgent', type: 'boolean', value: false },
        ],
      },
      {
        type: 'output',
        label: 'Webhook Response',
        subtype: 'Webhook Response',
        category: 'output',
        description: 'Return HTTP response',
        fields: [
          { key: 'statusCode', label: 'Status Code', type: 'number', value: 200 },
          { key: 'body', label: 'Response Body', type: 'textarea', value: '{"success": true}' },
          { key: 'contentType', label: 'Content-Type', type: 'select', value: 'application/json', options: ['application/json', 'text/plain', 'text/html'] },
        ],
      },
    ],
  },
];

const categoryIcons: Record<NodeCategory, React.ReactNode> = {
  trigger: <Zap size={14} />,
  action: <Globe size={14} />,
  condition: <GitBranch size={14} />,
  output: <Terminal size={14} />,
};

const nodeIconMap: Record<string, React.ReactNode> = {
  Webhook: <Zap size={12} />,
  Schedule: <Clock size={12} />,
  Manual: <Hand size={12} />,
  'HTTP Request': <Globe size={12} />,
  'Transform Data': <Shuffle size={12} />,
  Filter: <Filter size={12} />,
  'If/Else': <GitBranch size={12} />,
  Switch: <ToggleLeft size={12} />,
  Wait: <Timer size={12} />,
  Log: <Terminal size={12} />,
  Notify: <Bell size={12} />,
  'Webhook Response': <Webhook size={12} />,
};

const nodeAccentMap: Record<NodeCategory, string> = {
  trigger: 'bg-emerald-600/60 text-emerald-200',
  action: 'bg-blue-600/60 text-blue-200',
  condition: 'bg-amber-600/60 text-amber-200',
  output: 'bg-violet-600/60 text-violet-200',
};

interface NodePaletteProps {
  onDragStart: (event: React.DragEvent, definition: NodeTypeDefinition) => void;
}

export function NodePalette({ onDragStart }: NodePaletteProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setCollapsed((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  return (
    <aside className="w-64 flex-shrink-0 bg-gray-900 border-r border-gray-800 flex flex-col overflow-hidden">
      {/* Palette header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
        <Layers size={16} className="text-indigo-400" />
        <h2 className="text-sm font-semibold text-gray-200">Node Palette</h2>
        <span className="ml-auto text-xs text-gray-500">Drag to canvas</span>
      </div>

      {/* Categories */}
      <div className="flex-1 overflow-y-auto py-2">
        {nodeTypes.map((group) => {
          const isCollapsed = collapsed[group.category];
          return (
            <div key={group.category} className="mb-1">
              {/* Category header */}
              <button
                onClick={() => toggleCategory(group.category)}
                className={`w-full flex items-center gap-2 px-3 py-2 mx-2 rounded-lg text-left transition-colors hover:bg-gray-800/50 ${group.headerColor} border`}
                style={{ width: 'calc(100% - 16px)' }}
              >
                <span className="flex-shrink-0">{categoryIcons[group.category]}</span>
                <span className="text-xs font-semibold uppercase tracking-wider flex-1">
                  {group.label}
                </span>
                <span className="text-xs opacity-60">{group.nodes.length}</span>
                <span className="ml-1">
                  {isCollapsed ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
                </span>
              </button>

              {/* Node cards */}
              {!isCollapsed && (
                <div className="px-2 pt-1 pb-2 space-y-1">
                  {group.nodes.map((node) => (
                    <NodeTypeCard
                      key={node.subtype}
                      definition={node}
                      icon={nodeIconMap[node.subtype] ?? categoryIcons[node.category]}
                      accentColor={nodeAccentMap[node.category]}
                      onDragStart={onDragStart}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Footer hint */}
      <div className="px-4 py-3 border-t border-gray-800 bg-gray-950/50">
        <p className="text-[11px] text-gray-600 leading-relaxed">
          Drag any node onto the canvas to add it to your workflow.
        </p>
      </div>
    </aside>
  );
}
