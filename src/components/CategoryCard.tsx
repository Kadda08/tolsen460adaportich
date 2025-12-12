import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  title: string;
  image: string;
  link: string;
  className?: string;
  style?: React.CSSProperties;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, image, link, className, style }) => {
  return (
    <Link
      to={link}
      className={cn(
        'group relative overflow-hidden rounded-lg card-hover block',
        className
      )}
      style={style}
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
        <h3 className="font-oswald text-lg md:text-xl font-bold text-secondary-foreground uppercase tracking-wide group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        
        {/* Animated underline */}
        <div className="mt-2 h-0.5 bg-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
      </div>
      
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/20 transform rotate-45 translate-x-12 -translate-y-12 group-hover:bg-primary/40 transition-colors duration-300" />
      </div>
    </Link>
  );
};

export default CategoryCard;
