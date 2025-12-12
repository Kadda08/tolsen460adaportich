import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          
          {/* Quick Links */}
          <div>
            <h4 className="font-oswald text-lg font-semibold mb-4 text-primary">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
                  {t('products')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-secondary-foreground/70 hover:text-primary transition-colors text-sm">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/**/}

          {/* Social */}
          <div>
            <h4 className="font-oswald text-lg font-semibold mb-4 text-primary">
              {t('followUs')}
            </h4>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center bg-secondary-foreground/10 rounded-full text-secondary-foreground/70 hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-border/20 text-center text-sm text-secondary-foreground/50">
          <p>!Gracias por tu visita y regresa pronto!</p>
          <p>© Copyright 2025</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
