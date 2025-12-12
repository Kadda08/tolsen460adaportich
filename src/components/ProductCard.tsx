import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  image: string;
  className?: string;
  style?: React.CSSProperties;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, category, image, className, style }) => {
  const { t } = useLanguage();

  return (
    <div
      className={cn(
        'group bg-card rounded-lg overflow-hidden shadow-lg card-hover border border-border/50',
        className
      )}
      style={style}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
        
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-oswald uppercase tracking-wider rounded-sm">
          {category}
        </span>
      </div>
      
      {/* Content */}
      <div className="p-4 md:p-5">
        <h3 className="font-oswald text-lg font-semibold text-card-foreground uppercase tracking-wide line-clamp-2 group-hover:text-primary transition-colors duration-300">
          {name}
        </h3>
        
        <Link
          to={`/products/${id}`}
          className="mt-4 inline-flex items-center gap-2 text-primary font-oswald text-sm uppercase tracking-wider group/link"
        >
          <span>{t('viewDetails')}</span>
          <ArrowRight size={16} className="transform group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
