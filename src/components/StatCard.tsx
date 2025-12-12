import React from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  value: string;
  label: string;
  icon?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const StatCard: React.FC<StatCardProps> = ({ value, label, icon, className, style }) => {
  return (
    <div
      className={cn(
        'text-center p-6 rounded-lg bg-card border border-border/50 card-hover',
        className
      )}
      style={style}
    >
      {icon && (
        <div className="mb-4 inline-flex items-center justify-center w-14 h-14 bg-primary/10 text-primary rounded-full">
          {icon}
        </div>
      )}
      <div className="font-oswald text-4xl md:text-5xl font-bold text-primary">
        {value}
      </div>
      <div className="mt-2 text-muted-foreground font-roboto uppercase tracking-wider text-sm">
        {label}
      </div>
    </div>
  );
};

export default StatCard;
