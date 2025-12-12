import React from 'react';
import { cn } from '@/lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  centered = true,
  light = false,
  className,
}) => {
  return (
    <div
      className={cn(
        'mb-12',
        centered && 'text-center',
        className
      )}
    >
      <h2
        className={cn(
          'section-title',
          light ? 'text-secondary-foreground' : 'text-foreground'
        )}
      >
        {title}
      </h2>
      
      {/* Decorative line */}
      <div className={cn('mt-4 flex items-center gap-2', centered && 'justify-center')}>
        <div className="w-12 h-1 bg-primary rounded-full" />
        <div className="w-3 h-3 bg-primary rounded-full" />
        <div className="w-12 h-1 bg-primary rounded-full" />
      </div>
      
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-lg',
            light ? 'text-secondary-foreground/70' : 'text-muted-foreground'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
