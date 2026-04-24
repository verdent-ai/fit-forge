import { forwardRef, InputHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, id, ...props }, ref) => {
    const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-slate-600"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {icon && (
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              {icon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              // Base
              'w-full px-4 py-2.5 rounded-xl',
              'border border-slate-200 bg-white',
              'text-sm text-slate-800',
              'placeholder:text-slate-400',
              'transition-all duration-200',
              // Focus
              'focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400',
              // Error state
              error && 'border-red-300 focus:ring-red-200 focus:border-red-400',
              // Icon padding
              icon && 'pl-10',
              // Disabled
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-slate-50',
              className
            )}
            {...props}
          />
        </div>

        {error && (
          <p className="text-xs text-red-500 mt-0.5">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
export type { InputProps };
