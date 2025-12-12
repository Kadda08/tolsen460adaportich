import React from 'react';
import { User, Mail, Phone, Building, MessageSquare, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useForm } from '@/contexts/FormContext';

const Submissions: React.FC = () => {
  const { t } = useLanguage();
  const { submissions } = useForm();

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-6 text-center">
          <h1 className="section-title text-secondary-foreground">
            {t('submissionsTitle')}
          </h1>
          <p className="mt-4 text-xl text-secondary-foreground/70 max-w-2xl mx-auto">
            {t('submissionsDesc')}
          </p>
        </div>
      </section>

      {/* Submissions List */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          {submissions.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
                <MessageSquare size={40} className="text-muted-foreground" />
              </div>
              <h3 className="font-oswald text-2xl text-foreground uppercase">
                {t('noSubmissions')}
              </h3>
              <p className="mt-2 text-muted-foreground">
                {t('contactSubtitle')}
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {submissions.map((submission, index) => (
                <div
                  key={submission.id}
                  className="bg-card p-6 rounded-lg border border-border/50 shadow-lg animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` } as React.CSSProperties}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <User size={24} className="text-primary" />
                      </div>
                      <div>
                        <h3 className="font-oswald text-xl font-semibold text-foreground">
                          {submission.name}
                        </h3>
                        {submission.company && (
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Building size={14} />
                            {submission.company}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={14} />
                      {submission.date}
                    </div>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Mail size={16} className="text-primary" />
                      <span className="text-foreground">{submission.email}</span>
                    </div>
                    {submission.phone && (
                      <div className="flex items-center gap-2 text-sm">
                        <Phone size={16} className="text-primary" />
                        <span className="text-foreground">{submission.phone}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-foreground leading-relaxed">
                      {submission.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Submissions;
