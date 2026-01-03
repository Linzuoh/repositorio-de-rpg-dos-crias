import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Scroll, Users, Heart, Home, Globe, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const { t, language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { path: '/', label: t('home'), icon: Home },
    { path: '/create', label: t('createCharacter'), icon: Scroll },
    { path: '/gallery', label: t('gallery'), icon: Users },
    { path: '/favorites', label: t('favorites'), icon: Heart },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-void/95 backdrop-blur-sm border-b border-[#44403c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center group-hover:border-[#d4af37] transition-colors">
                <Scroll className="w-5 h-5 text-gold" />
              </div>
              <span className="font-cinzel text-lg text-gold hidden sm:block">
                The Obsidian Chronicle
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    data-testid={`nav-${link.path.replace('/', '') || 'home'}`}
                    className={`flex items-center gap-2 px-4 py-2 rounded transition-all duration-200 ${
                      isActive(link.path)
                        ? 'bg-[#d4af37]/10 text-gold border border-[#d4af37]/30'
                        : 'text-[#a8a29e] hover:text-gold hover:bg-[#1c1917]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-lato uppercase tracking-wider">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Language Toggle & Mobile Menu */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleLanguage}
                data-testid="language-toggle"
                className="flex items-center gap-2 px-3 py-2 rounded border border-[#44403c] hover:border-[#d4af37] transition-colors"
              >
                <Globe className="w-4 h-4 text-[#a8a29e]" />
                <span className="text-sm font-lato uppercase text-[#a8a29e]">
                  {language === 'pt' ? 'PT' : 'EN'}
                </span>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-[#a8a29e] hover:text-gold transition-colors"
                data-testid="mobile-menu-toggle"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-paper border-t border-[#44403c]"
            >
              <nav className="px-4 py-4 space-y-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded transition-all duration-200 ${
                        isActive(link.path)
                          ? 'bg-[#d4af37]/10 text-gold border border-[#d4af37]/30'
                          : 'text-[#a8a29e] hover:text-gold hover:bg-[#1c1917]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-lato uppercase tracking-wider">{link.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-paper border-t border-[#44403c] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[#57534e] text-sm">
              <span>{t('madeWith')}</span>
              <Heart className="w-4 h-4 text-[#7f1d1d] fill-current" />
              <span>{t('and')}</span>
              <span className="text-gold">{t('ai')}</span>
            </div>
            <div className="font-cinzel text-sm text-[#57534e]">
              The Obsidian Chronicle © 2025
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
