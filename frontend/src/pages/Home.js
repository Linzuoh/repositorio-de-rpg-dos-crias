import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getPublicGallery } from '../services/api';
import CharacterCard from '../components/CharacterCard';
import { motion } from 'framer-motion';
import { Scroll, Users, Sparkles, ChevronRight } from 'lucide-react';

const Home = () => {
  const { t } = useLanguage();
  const [featuredCharacters, setFeaturedCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const characters = await getPublicGallery(6, 0);
        setFeaturedCharacters(characters);
      } catch (error) {
        console.error('Error fetching featured characters:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen" data-testid="home-page">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url("https://images.pexels.com/photos/8957699/pexels-photo-8957699.jpeg")`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/70 to-void" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative element */}
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center animate-glowPulse">
                <Scroll className="w-10 h-10 text-gold" />
              </div>
            </div>

            <h1 className="font-cinzel text-4xl sm:text-5xl lg:text-7xl font-bold text-gold mb-6 tracking-wide">
              {t('heroTitle')}
            </h1>
            
            <p className="font-crimson text-lg sm:text-xl text-[#a8a29e] max-w-2xl mx-auto mb-10">
              {t('heroSubtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/create"
                data-testid="start-creating-btn"
                className="btn-primary flex items-center gap-2 group"
              >
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                {t('startCreating')}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link
                to="/gallery"
                data-testid="explore-gallery-btn"
                className="btn-secondary flex items-center gap-2"
              >
                <Users className="w-5 h-5" />
                {t('exploreGallery')}
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-[#44403c] rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-gold rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Characters Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-12">
            <div>
              <h2 className="font-cinzel text-2xl sm:text-3xl text-gold mb-2">
                {t('featuredCharacters')}
              </h2>
              <p className="text-[#78716c] font-lato">
                {t('gallerySubtitle')}
              </p>
            </div>
            <Link
              to="/gallery"
              className="btn-ghost flex items-center gap-2 text-sm"
            >
              {t('viewAll')}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Characters Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="card-character h-64 animate-pulse">
                  <div className="h-32 bg-[#292524]" />
                  <div className="p-5 space-y-3">
                    <div className="h-6 bg-[#292524] rounded w-2/3" />
                    <div className="h-4 bg-[#292524] rounded w-1/2" />
                    <div className="h-12 bg-[#292524] rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : featuredCharacters.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCharacters.map((character, index) => (
                <motion.div
                  key={character.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CharacterCard character={character} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-16 h-16 rounded-full bg-[#1c1917] border border-[#44403c] flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#57534e]" />
              </div>
              <p className="text-[#78716c] mb-4">{t('noCharacters')}</p>
              <Link to="/create" className="btn-primary inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                {t('startCreating')}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-paper">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Scroll,
                title: 'Criação Guiada',
                titleEn: 'Guided Creation',
                desc: 'Wizard intuitivo em 5 passos para criar seu personagem único.',
                descEn: 'Intuitive 5-step wizard to create your unique character.',
              },
              {
                icon: Sparkles,
                title: 'Histórias com IA',
                titleEn: 'AI-Powered Stories',
                desc: 'Narrativas épicas geradas por inteligência artificial avançada.',
                descEn: 'Epic narratives generated by advanced artificial intelligence.',
              },
              {
                icon: Users,
                title: 'Galeria Pública',
                titleEn: 'Public Gallery',
                desc: 'Explore e inspire-se com personagens criados pela comunidade.',
                descEn: 'Explore and get inspired by community-created characters.',
              },
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6"
                >
                  <div className="w-16 h-16 rounded bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="font-cinzel text-lg text-gold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[#78716c] font-lato text-sm">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
