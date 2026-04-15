import clsx from 'clsx';
import type { NodeField } from '../types';

interface PropertyRowProps {
  field: NodeField;
  onChange: (key: string, value: string | number | boolean) => void;
}

export function PropertyRow({ field, onChange }: PropertyRowProps) {
  const inputBase = clsx(
    'w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-200',
    'placeholder-gray-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50',
    'transition-colors duration-150',
  );

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
        {field.label}
      </label>
      {field.type === 'text' && (
        <input
          type="text"
          className={inputBase}
          value={String(field.value)}
          onChange={(e) => onChange(field.key, e.target.value)}
          placeholder={`Enter ${field.label.toLowerCase()}…`}
        />
      )}
      {field.type === 'number' && (
        <input
          type="number"
          className={inputBase}
          value={Number(field.value)}
          onChange={(e) => onChange(field.key, Number(e.target.value))}
        />
      )}
      {field.type === 'textarea' && (
        <textarea
          className={clsx(inputBase, 'resize-none h-20 leading-relaxed')}
          value={String(field.value)}
          onChange={(e) => onChange(field.key, e.target.value)}
          placeholder={`Enter ${field.label.toLowerCase()}…`}
        />
      )}
      {field.type === 'select' && field.options && (
        <select
          className={clsx(inputBase, 'cursor-pointer')}
          value={String(field.value)}
          onChange={(e) => onChange(field.key, e.target.value)}
        >
          {field.options.map((opt) => (
            <option key={opt} value={opt} className="bg-gray-800">
              {opt}
            </option>
          ))}
        </select>
      )}
      {field.type === 'boolean' && (
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <div className="relative">
            <input
              type="checkbox"
              className="sr-only"
              checked={Boolean(field.value)}
              onChange={(e) => onChange(field.key, e.target.checked)}
            />
            <div
              className={clsx(
                'w-10 h-6 rounded-full transition-colors duration-200',
                Boolean(field.value) ? 'bg-indigo-600' : 'bg-gray-700',
              )}
            />
            <div
              className={clsx(
                'absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200',
                Boolean(field.value) ? 'translate-x-5' : 'translate-x-1',
              )}
            />
          </div>
          <span className="text-sm text-gray-300">
            {Boolean(field.value) ? 'Enabled' : 'Disabled'}
          </span>
        </label>
      )}
    </div>
  );
}
