import { memo } from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { Terminal, Bell, Webhook } from 'lucide-react';
import clsx from 'clsx';
import { Badge } from '../atoms/Badge';
import type { WorkflowNodeData } from '../types';

const subtypeIcons: Record<string, React.ReactNode> = {
  Log: <Terminal size={13} />,
  Notify: <Bell size={13} />,
  'Webhook Response': <Webhook size={13} />,
};

export const OutputNode = memo(({ data, selected }: NodeProps<Node<WorkflowNodeData>>) => {
  return (
    <div
      className={clsx(
        'node-card w-56 rounded-xl overflow-hidden border bg-gray-900 transition-all duration-200',
        selected
          ? 'border-violet-500 shadow-[0_0_0_1px_#8b5cf6,0_0_20px_rgba(139,92,246,0.25)]'
          : 'border-gray-700/80 shadow-xl shadow-black/40 hover:border-gray-600',
      )}
    >
      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-violet-500 !border-2 !border-gray-900 !rounded-full hover:!scale-125 transition-transform"
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5 bg-gradient-to-r from-violet-600/80 to-violet-500/60 border-b border-violet-500/30">
        <div className="flex items-center justify-center w-6 h-6 rounded-md bg-violet-500/30 text-violet-200 flex-shrink-0">
          {subtypeIcons[data.subtype] ?? <Terminal size={13} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-violet-100 truncate">{data.label}</p>
          <p className="text-[10px] text-violet-300/70 truncate">{data.subtype}</p>
        </div>
        <Badge variant="default" className="text-[10px] px-1.5 py-0.5 flex-shrink-0 bg-violet-500/20 text-violet-300 border-violet-500/40">
          OUTPUT
        </Badge>
      </div>

      {/* Body */}
      <div className="px-3 py-2.5 space-y-1.5">
        {data.fields.slice(0, 2).map((field) => (
          <div key={field.key} className="flex items-center justify-between gap-2">
            <span className="text-[11px] text-gray-500 truncate flex-shrink-0">{field.label}</span>
            <span className="text-[11px] text-gray-300 truncate text-right font-medium">
              {String(field.value) || '—'}
            </span>
          </div>
        ))}
        {data.description && (
          <p className="text-[10px] text-gray-600 truncate pt-0.5">{data.description}</p>
        )}
      </div>
    </div>
  );
});

OutputNode.displayName = 'OutputNode';
