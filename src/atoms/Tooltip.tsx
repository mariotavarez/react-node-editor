import { ReactNode, useState } from 'react';
import clsx from 'clsx';

interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

const positionClasses = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

export function Tooltip({ content, children, position = 'top', className }: TooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={clsx('relative inline-flex', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          className={clsx(
            'absolute z-50 px-2.5 py-1.5 text-xs font-medium text-white bg-gray-800 border border-gray-700 rounded-md shadow-xl whitespace-nowrap pointer-events-none',
            positionClasses[position],
          )}
        >
          {content}
          <div
            className={clsx(
              'absolute w-1.5 h-1.5 bg-gray-800 border-gray-700 rotate-45',
              position === 'top' && 'top-full left-1/2 -translate-x-1/2 -mt-1 border-b border-r',
              position === 'bottom' && 'bottom-full left-1/2 -translate-x-1/2 -mb-1 border-t border-l',
              position === 'left' && 'left-full top-1/2 -translate-y-1/2 -ml-1 border-t border-r',
              position === 'right' && 'right-full top-1/2 -translate-y-1/2 -mr-1 border-b border-l',
            )}
          />
        </div>
      )}
    </div>
  );
}
