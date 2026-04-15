import { ReactNode } from 'react';

interface ToolbarProps {
  children: ReactNode;
}

export function Toolbar({ children }: ToolbarProps) {
  return (
    <div className="flex items-center gap-1.5 px-3 py-2 bg-gray-900 border-b border-gray-800">
      {children}
    </div>
  );
}

interface ToolbarGroupProps {
  children: ReactNode;
  separated?: boolean;
}

export function ToolbarGroup({ children, separated = false }: ToolbarGroupProps) {
  return (
    <>
      {separated && <div className="w-px h-5 bg-gray-700 mx-1" />}
      <div className="flex items-center gap-1">{children}</div>
    </>
  );
}
