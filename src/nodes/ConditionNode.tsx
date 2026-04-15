import { memo } from 'react';
import { Handle, Position, NodeProps, Node } from '@xyflow/react';
import { GitBranch, ToggleLeft, Clock } from 'lucide-react';
import clsx from 'clsx';
import { Badge } from '../atoms/Badge';
import type { WorkflowNodeData } from '../types';

const subtypeIcons: Record<string, React.ReactNode> = {
  'If/Else': <GitBranch size={13} />,
  Switch: <ToggleLeft size={13} />,
  Wait: <Clock size={13} />,
};

export const ConditionNode = memo(({ data, selected }: NodeProps<Node<WorkflowNodeData>>) => {
  return (
    <div
      className={clsx(
        'node-card w-56 rounded-xl overflow-hidden border bg-gray-900 transition-all duration-200',
        selected
          ? 'border-amber-500 shadow-[0_0_0_1px_#f59e0b,0_0_20px_rgba(245,158,11,0.25)]'
          : 'border-gray-700/80 shadow-xl shadow-black/40 hover:border-gray-600',
      )}
    >
      {/* Input handle */}
      <Handle
        type="target"
        position={Position.Left}
        className="!w-3 !h-3 !bg-amber-500 !border-2 !border-gray-900 !rounded-full hover:!scale-125 transition-transform"
      />

      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5 bg-gradient-to-r from-amber-600/80 to-amber-500/60 border-b border-amber-500/30">
        <div className="flex items-center justify-center w-6 h-6 rounded-md bg-amber-500/30 text-amber-200 flex-shrink-0">
          {subtypeIcons[data.subtype] ?? <GitBranch size={13} />}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-amber-100 truncate">{data.label}</p>
          <p className="text-[10px] text-amber-300/70 truncate">{data.subtype}</p>
        </div>
        <Badge variant="warning" className="text-[10px] px-1.5 py-0.5 flex-shrink-0">
          COND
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

      {/* True / False output handles */}
      <Handle
        type="source"
        position={Position.Right}
        id="true"
        style={{ top: '35%' }}
        className="!w-3 !h-3 !bg-emerald-500 !border-2 !border-gray-900 !rounded-full hover:!scale-125 transition-transform"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="false"
        style={{ top: '65%' }}
        className="!w-3 !h-3 !bg-red-500 !border-2 !border-gray-900 !rounded-full hover:!scale-125 transition-transform"
      />

      {/* Handle labels */}
      <div className="absolute right-4 top-0 h-full flex flex-col justify-around pointer-events-none">
        <span className="text-[9px] text-emerald-500 font-bold translate-y-1">T</span>
        <span className="text-[9px] text-red-500 font-bold -translate-y-1">F</span>
      </div>
    </div>
  );
});

ConditionNode.displayName = 'ConditionNode';
