import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type CardPadding = 'none' | 'sm' | 'md' | 'lg';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: CardPadding;
}

const paddingStyles: Record<CardPadding, string> = {
  none: '',
  sm:   'p-4',
  md:   'p-6',
  lg:   'p-8',
};

function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
  return (
    <div
      className={cn(
        // Base
        'bg-white rounded-2xl border border-slate-100',
        'shadow-[0_2px_16px_0_rgba(15,23,42,0.06)]',
        // Hover
        hover && [
          'transition-all duration-300',
          'hover:shadow-[0_8px_30px_0_rgba(15,23,42,0.12)]',
          'hover:-translate-y-0.5',
        ],
        // Padding
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  );
}

export { Card };
export type { CardProps, CardPadding };
