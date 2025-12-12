import React from 'react';
import { Award, Globe, Package, Users } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import StatCard from '@/components/StatCard';
import { useLanguage } from '@/contexts/LanguageContext';

const About: React.FC = () => {
  const { t } = useLanguage();

  const stats = [
    { value: '30+', labelKey: 'yearsExperience', icon: <Award size={28} /> },
    { value: '150+', labelKey: 'countriesPresence', icon: <Globe size={28} /> },
    { value: '5000+', labelKey: 'productsAvailable', icon: <Package size={28} /> },
    { value: '1M+', labelKey: 'satisfiedClients', icon: <Users size={28} /> },
  ];

  const values = [
    { titleKey: 'ourHistory', textKey: 'historyText' },
    { titleKey: 'ourMission', textKey: 'missionText' },
    { titleKey: 'ourVision', textKey: 'visionText' },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 bg-secondary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="section-title text-secondary-foreground animate-fade-in-up">
              {t('aboutTitle')}
            </h1>
            <p className="mt-6 text-xl text-secondary-foreground/70 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t('aboutSubtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background -mt-12 relative z-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.labelKey}
                value={stat.value}
                label={t(stat.labelKey)}
                icon={stat.icon}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-6">
          <SectionTitle
            title={t('aboutTitle')}
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={value.titleKey}
                className="bg-card p-8 rounded-lg border border-border/50 card-hover animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              >
                <div className="w-12 h-1 bg-primary rounded-full mb-6" />
                <h3 className="font-oswald text-2xl font-bold text-foreground uppercase mb-4">
                  {t(value.titleKey)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(value.textKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="./img/filename485.jpg"
                alt="Our Team"
                className="rounded-lg shadow-2xl"
              />
            </div>
            <div>
              <h2 className="section-title text-foreground text-left">
                {t('ourMission')}
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
                {t('missionText')}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-primary/10 rounded-lg">
                  <div className="font-oswald text-2xl font-bold text-primary">ISO 9001</div>
                  <div className="text-sm text-muted-foreground">Quality Certified</div>
                </div>
                <div className="p-4 bg-primary/10 rounded-lg">
                  <div className="font-oswald text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Customer Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Image Grid */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-6">
          <SectionTitle
            title={t('ourVision')}
            subtitle={t('visionText')}
            light
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img
              src="img/presentaciones3.jpg"
              alt="Tools"
              className="rounded-lg aspect-square object-cover"
            />
            <img
              src="img/presentaciones4.jpg"
              alt="Power Tools"
              className="rounded-lg aspect-square object-cover"
            />
            <img
              src="img/presentaciones2.jpg"
              alt="Tool Sets"
              className="rounded-lg aspect-square object-cover"
            />
            <img
              src="img/presentaciones1.jpg"
              alt="Professional Tools"
              className="rounded-lg aspect-square object-cover"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
