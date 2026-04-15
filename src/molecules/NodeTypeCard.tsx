import { ReactNode } from 'react';
import clsx from 'clsx';
import type { NodeTypeDefinition } from '../types';

interface NodeTypeCardProps {
  definition: NodeTypeDefinition;
  icon: ReactNode;
  accentColor: string;
  onDragStart: (event: React.DragEvent, definition: NodeTypeDefinition) => void;
}

export function NodeTypeCard({ definition, icon, accentColor, onDragStart }: NodeTypeCardProps) {
  return (
    <div
      className={clsx(
        'flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-grab active:cursor-grabbing',
        'bg-gray-800/50 hover:bg-gray-800 border border-gray-700/50 hover:border-gray-600',
        'transition-all duration-150 select-none group',
      )}
      draggable
      onDragStart={(e) => onDragStart(e, definition)}
    >
      <div
        className={clsx(
          'flex items-center justify-center w-7 h-7 rounded-md flex-shrink-0 transition-transform duration-150 group-hover:scale-110',
          accentColor,
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-200 truncate leading-none mb-0.5">
          {definition.label}
        </p>
        <p className="text-xs text-gray-500 truncate leading-none">{definition.description}</p>
      </div>
    </div>
  );
}
