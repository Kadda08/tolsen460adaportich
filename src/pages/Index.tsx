import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroBanner from '@/components/HeroBanner';
import CategoryCard from '@/components/CategoryCard';
import SectionTitle from '@/components/SectionTitle';
import { useLanguage } from '@/contexts/LanguageContext';

const categories = [
  {
    id: '1',
    titleKey: 'lithiumPlatform',
    image: './img/filename1.jpg',
    link: '/products',
  },
  {
    id: '2',
    titleKey: 'toolSet',
    image: './img/filename2.jpg',
    link: '/products',
  },
  {
    id: '3',
    titleKey: 'holdingTools',
    image: 'img/filename3.jpg',
    link: '/products',
  },
  {
    id: '4',
    titleKey: 'cuttingTools',
    image: 'img/filename4.jpg',
    link: '/products',
  },
];

const Index: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <HeroBanner />

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionTitle
            title={t('browseCategories')}
            subtitle={t('fullRange')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                title={t(category.titleKey)}
                image={category.image}
                link={category.link}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="btn-primary inline-flex items-center gap-2 rounded-sm"
            >
              <span>{t('exploreMore')}</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Banner */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title text-secondary-foreground">
                {t('slide1Title')}
              </h2>
              <p className="mt-4 text-2xl text-primary font-oswald uppercase tracking-wider">
                {t('slide1Subtitle')}
              </p>
              <p className="mt-6 text-secondary-foreground/70 leading-relaxed">
                Experience the freedom of cordless power with our 20V lithium-ion platform. 
                One battery powers all tools in the system.
              </p>
              <Link
                to="/products"
                className="mt-8 btn-primary inline-flex items-center gap-2 rounded-sm"
              >
                <span>{t('knowMore')}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
            <div className="relative">
              <img
                src="./img/presentaciones1.jpg"
                alt="20V Lithium-ion Platform"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary rounded-lg flex items-center justify-center animate-pulse-glow">
                <span className="font-oswald text-2xl font-bold text-primary-foreground">20V</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tool Set Banner */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <img
                src="./img/presentaciones2.jpg"
                alt="Professional Tool Set"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="section-title text-foreground">
                {t('slide2Title')}
              </h2>
              <p className="mt-4 text-2xl text-primary font-oswald uppercase tracking-wider">
                {t('slide2Subtitle')}
              </p>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Complete tool sets designed for professionals. Every tool you need, 
                organized and ready for any job.
              </p>
              <Link
                to="/products"
                className="mt-8 btn-secondary inline-flex items-center gap-2 rounded-sm"
              >
                <span>{t('knowMore')}</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
