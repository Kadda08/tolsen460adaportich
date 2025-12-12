import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SectionTitle from '@/components/SectionTitle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useForm } from '@/contexts/FormContext';
import { toast } from '@/hooks/use-toast';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const { addSubmission } = useForm();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addSubmission(formData);
    
    toast({
      title: t('messageSent'),
      description: formData.name,
    });
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    });
    
    navigate('/submissions');
  };

  const contactInfo = [
    { icon: <MapPin size={24} />, title: 'Address', content: '123 Industrial Avenue, City, Country' },
    { icon: <Phone size={24} />, title: 'Phone', content: '+1 234 567 890' },
    { icon: <Mail size={24} />, title: 'Email', content: 'info@tolsentools.com' },
    { icon: <Clock size={24} />, title: 'Hours', content: 'Mon - Fri: 9:00 - 18:00' },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-secondary">
        <div className="container mx-auto px-6 text-center">
          <h1 className="section-title text-secondary-foreground">
            {t('contactTitle')}
          </h1>
          <p className="mt-4 text-xl text-secondary-foreground/70 max-w-2xl mx-auto">
            {t('contactSubtitle')}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card p-8 rounded-lg border border-border/50 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-oswald uppercase tracking-wider text-foreground mb-2">
                      {t('yourName')} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder={t('yourName')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-oswald uppercase tracking-wider text-foreground mb-2">
                      {t('yourEmail')} *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder={t('yourEmail')}
                    />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-oswald uppercase tracking-wider text-foreground mb-2">
                      {t('yourPhone')}
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder={t('yourPhone')}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-oswald uppercase tracking-wider text-foreground mb-2">
                      {t('yourCompany')}
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder={t('yourCompany')}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-oswald uppercase tracking-wider text-foreground mb-2">
                    {t('yourMessage')} *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-background border border-border rounded-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder={t('yourMessage')}
                  />
                </div>
                
                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2 rounded-sm"
                >
                  <Send size={18} />
                  <span>{t('sendMessage')}</span>
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <SectionTitle
                title={t('contact')}
                centered={false}
              />
              
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={info.title}
                    className="flex items-start gap-4 p-6 bg-card rounded-lg border border-border/50 card-hover animate-fade-in-up"
                    style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
                  >
                    <div className="p-3 bg-primary/10 text-primary rounded-full">
                      {info.icon}
                    </div>
                    <div>
                      <h4 className="font-oswald text-lg font-semibold text-foreground uppercase">
                        {info.title}
                      </h4>
                      <p className="mt-1 text-muted-foreground text-sm">
                        {info.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-8 h-64 bg-muted rounded-lg overflow-hidden border border-border/50">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933185!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a23e28c1191%3A0x49f75d3281df052a!2s150%20Park%20Row%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1645564756836!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
