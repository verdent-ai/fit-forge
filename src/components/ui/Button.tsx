import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-gradient-to-r from-violet-600 to-indigo-600',
    'text-white',
    'shadow-[0_4px_14px_0_rgba(99,102,241,0.35)]',
    'hover:from-violet-700 hover:to-indigo-700',
    'hover:shadow-[0_6px_20px_0_rgba(99,102,241,0.45)]',
    'active:scale-[0.98]',
  ].join(' '),
  secondary: [
    'bg-white',
    'text-slate-700',
    'border border-slate-200',
    'hover:border-violet-300 hover:bg-violet-50',
  ].join(' '),
  ghost: [
    'text-slate-600',
    'hover:text-violet-700 hover:bg-violet-50',
  ].join(' '),
  outline: [
    'border-2 border-violet-500',
    'text-violet-700',
    'hover:bg-violet-50',
  ].join(' '),
  danger: [
    'bg-red-500',
    'text-white',
    'hover:bg-red-600',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'text-sm px-3.5 py-2',
  md: 'text-sm px-5 py-2.5',
  lg: 'text-base px-7 py-3.5',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          // Base
          'inline-flex items-center justify-center gap-2',
          'rounded-xl font-medium',
          'cursor-pointer',
          'transition-all duration-300',
          // Focus ring
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2',
          // Disabled
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
          // Variant
          variantStyles[variant],
          // Size
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps, ButtonVariant, ButtonSize };
