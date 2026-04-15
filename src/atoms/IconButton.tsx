import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';
import type { ButtonVariant, ButtonSize } from '../types';

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  'aria-label': string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white border border-indigo-500 shadow-lg shadow-indigo-500/20',
  ghost:
    'bg-transparent hover:bg-gray-800 active:bg-gray-700 text-gray-400 hover:text-white border border-transparent hover:border-gray-700',
  danger:
    'bg-red-600/20 hover:bg-red-600/30 text-red-400 hover:text-red-300 border border-red-700/50 hover:border-red-600/60',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'w-7 h-7 rounded-md text-xs',
  md: 'w-8 h-8 rounded-lg text-sm',
  lg: 'w-10 h-10 rounded-xl text-base',
};

export function IconButton({
  variant = 'ghost',
  size = 'md',
  children,
  className,
  disabled,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={clsx(
        'inline-flex items-center justify-center transition-all duration-150 cursor-pointer select-none flex-shrink-0',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-1 focus-visible:ring-offset-gray-950',
        variantClasses[variant],
        sizeClasses[size],
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className,
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
