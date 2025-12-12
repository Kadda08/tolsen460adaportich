import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'home' },
    { path: '/products', label: 'products' },
    { path: '/about', label: 'about' },
    { path: '/contact', label: 'contact' },
    { path: '/submissions', label: 'submissions' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-sm">
      {/* Top bar */}
      <div className="hidden md:flex items-center justify-between px-6 py-2 bg-secondary border-b border-border/20">
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="flex items-center gap-2 text-secondary-foreground/70 hover:text-primary transition-colors"
          >
            <Globe size={16} />
            <span className="uppercase text-sm font-medium">{language}</span>
          </button>
          
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-secondary-foreground/70 hover:text-primary transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <span className="font-oswald text-3xl font-bold text-primary tracking-wider">
            TOLSEN
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                'nav-link',
                isActive(item.path) 
                  ? 'text-primary' 
                  : 'text-secondary-foreground'
              )}
            >
              {t(item.label)}
            </Link>
          ))}
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="p-2 text-secondary-foreground hover:text-primary transition-colors"
          >
            <Globe size={20} />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 text-secondary-foreground hover:text-primary transition-colors"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-secondary-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'md:hidden absolute top-full left-0 right-0 bg-secondary border-t border-border/20 transition-all duration-300 overflow-hidden',
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="flex flex-col p-4">
          {navItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className={cn(
                'py-3 px-4 font-oswald uppercase tracking-wider text-lg border-b border-border/10 last:border-0 transition-colors',
                isActive(item.path)
                  ? 'text-primary bg-primary/10'
                  : 'text-secondary-foreground hover:text-primary hover:bg-primary/5'
              )}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {t(item.label)}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;
