import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getPublicGallery } from '../services/api';
import CharacterCard from '../components/CharacterCard';
import { motion } from 'framer-motion';
import { Users, Loader2, ChevronDown } from 'lucide-react';

const Gallery = () => {
  const { t } = useLanguage();
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [skip, setSkip] = useState(0);
  const LIMIT = 12;

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const data = await getPublicGallery(LIMIT, 0);
        setCharacters(data);
        setHasMore(data.length === LIMIT);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    try {
      const newSkip = skip + LIMIT;
      const data = await getPublicGallery(LIMIT, newSkip);
      setCharacters(prev => [...prev, ...data]);
      setSkip(newSkip);
      setHasMore(data.length === LIMIT);
    } catch (error) {
      console.error('Error loading more:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8" data-testid="gallery-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-[#d4af37]/10 border-2 border-[#d4af37]/30 flex items-center justify-center">
              <Users className="w-8 h-8 text-gold" />
            </div>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl text-gold mb-2">
            {t('galleryTitle')}
          </h1>
          <p className="text-[#78716c] font-lato max-w-md mx-auto">
            {t('gallerySubtitle')}
          </p>
        </motion.div>

        {/* Characters Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 text-gold animate-spin" />
          </div>
        ) : characters.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {characters.map((character, index) => (
                <motion.div
                  key={character.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                >
                  <CharacterCard character={character} />
                </motion.div>
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="flex justify-center mt-12">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  data-testid="load-more-btn"
                  className="btn-secondary flex items-center gap-2"
                >
                  {loadingMore ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                  {t('loadMore')}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-[#1c1917] border border-[#44403c] flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-[#57534e]" />
            </div>
            <p className="text-[#78716c] font-lato">{t('noCharacters')}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
