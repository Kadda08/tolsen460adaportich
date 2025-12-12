import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface Slide {
  id: number;
  image: string;
  titleKey1: string;
  titleKey2: string;
  subtitleKey: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: 'img/unoFull.jpg',
    titleKey1: 'heroTitle1',
    titleKey2: 'heroTitle2',
    subtitleKey: 'heroSubtitle',
  },
  {
    id: 2,
    image: 'img/dos.jpg',
    titleKey1: 'slide1Title',
    titleKey2: '',
    subtitleKey: 'slide1Subtitle',
  },
  {
    id: 3,
    image: './img/tres.jpg',
    titleKey1: 'slide2Title',
    titleKey2: '',
    subtitleKey: 'slide2Subtitle',
  },
];

const HeroBanner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const { t } = useLanguage();

  const goToSlide = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            'absolute inset-0 transition-all duration-700 ease-in-out',
            index === currentSlide 
              ? 'opacity-100 scale-100' 
              : 'opacity-0 scale-105'
          )}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 gradient-overlay" />
          
          {/* Yellow accent overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-transparent" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <h1
              key={`title-${currentSlide}`}
              className="font-oswald text-4xl md:text-6xl lg:text-7xl font-bold text-secondary-foreground uppercase leading-tight animate-fade-in-up"
            >
              {t(slides[currentSlide].titleKey1)}
              {slides[currentSlide].titleKey2 && (
                <>
                  <br />
                  <span className="text-primary">{t(slides[currentSlide].titleKey2)}</span>
                </>
              )}
              {slides[currentSlide].titleKey1 === 'heroTitle1' && (
                <>
                  <br />
                  <span className="text-primary">{t('heroTitle3')}</span>
                </>
              )}
            </h1>
            
            <p
              key={`subtitle-${currentSlide}`}
              className="mt-6 text-lg md:text-xl text-secondary-foreground/80 font-roboto animate-fade-in-up"
              style={{ animationDelay: '0.2s' }}
            >
              {t(slides[currentSlide].subtitleKey)}
            </p>
            
            <div 
              className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up"
              style={{ animationDelay: '0.4s' }}
            >
              <button className="btn-primary rounded-sm">
                {t('knowMore')}
              </button>
              <button className="btn-outline rounded-sm border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary">
                {t('exploreProducts')}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-secondary/50 backdrop-blur-sm text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-full"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-secondary/50 backdrop-blur-sm text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 rounded-full"
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-300',
              index === currentSlide 
                ? 'bg-primary w-8' 
                : 'bg-secondary-foreground/50 hover:bg-secondary-foreground'
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroBanner;
