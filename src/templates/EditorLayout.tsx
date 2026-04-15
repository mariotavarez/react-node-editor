import { ReactNode } from 'react';

interface EditorLayoutProps {
  topBar: ReactNode;
  palette: ReactNode;
  canvas: ReactNode;
  properties: ReactNode;
}

export function EditorLayout({ topBar, palette, canvas, properties }: EditorLayoutProps) {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-gray-950 text-gray-100">
      {/* Top bar */}
      {topBar}

      {/* Main area: palette + canvas + properties */}
      <div className="flex flex-1 overflow-hidden">
        {palette}
        {canvas}
        {properties}
      </div>
    </div>
  );
}
