import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import SectionTitle from '@/components/SectionTitle';
import CategoryCard from '@/components/CategoryCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

const categories = ['all', 'lithiumPlatform', 'toolSet', 'holdingTools', 'cuttingTools'];

const products = [
  {
    id: '1',
    name: 'Cordless Drill 20V',
    category: 'lithiumPlatform',
    image: 'img/productos1.jpg',
  },
  {
    id: '2',
    name: 'Impact Wrench 20V',
    category: 'lithiumPlatform',
    image: 'img/productos2.jpg',
  },
  {
    id: '3',
    name: 'Professional Socket Set',
    category: 'toolSet',
    image: 'img/productos3.jpg',
  },
  {
    id: '4',
    name: 'Mechanics Tool Kit',
    category: 'toolSet',
    image: 'img/productos4.jpg',
  },
  {
    id: '5',
    name: 'Locking Pliers Set',
    category: 'holdingTools',
    image: 'img/productos5.jpg',
  },
  {
    id: '6',
    name: 'Adjustable Wrench',
    category: 'holdingTools',
    image: 'img/productos6.jpg',
  },
  {
    id: '7',
    name: 'Circular Saw',
    category: 'cuttingTools',
    image: 'img/productos7.jpg',
  },
  {
    id: '8',
    name: 'Jigsaw 20V',
    category: 'cuttingTools',
    image: 'img/productos8.jpg',
  },
];

const Products: React.FC = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-6 text-center">
          <h1 className="section-title text-secondary-foreground">
            {t('ourProducts')}
          </h1>
          <p className="mt-4 text-xl text-secondary-foreground/70 max-w-2xl mx-auto">
            {t('productsDesc')}
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-muted border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'px-6 py-2 font-oswald uppercase tracking-wider text-sm rounded-sm transition-all duration-300',
                  activeCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-foreground hover:bg-primary/10 border border-border'
                )}
              >
                {category === 'all' ? (category === 'all' && t('home') === 'Inicio' ? 'Todos' : 'All') : t(category)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                category={t(product.category)}
                image={product.image}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-6">
          <SectionTitle
            title={t('browseCategories')}
            subtitle={t('fullRange')}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <CategoryCard
              title={t('lithiumPlatform')}
              image="img/productos12.jpg"
              link="/products"
            />
            <CategoryCard
              title={t('toolSet')}
              image="img/productos11.jpg"
              link="/products"
            />
            <CategoryCard
              title={t('holdingTools')}
              image="img/productos13.jpg"
              link="/products"
            />
            <CategoryCard
              title={t('cuttingTools')}
              image="img/productos14.jpg"
              link="/products"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
