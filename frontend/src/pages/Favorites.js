import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getFavorites, getCharacter, removeFavorite } from '../services/api';
import CharacterCard from '../components/CharacterCard';
import { motion } from 'framer-motion';
import { Heart, Loader2, Sparkles } from 'lucide-react';

const Favorites = () => {
  const { t } = useLanguage();
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const favoriteIds = getFavorites();
        const characterPromises = favoriteIds.map(id => 
          getCharacter(id).catch(() => null)
        );
        const results = await Promise.all(characterPromises);
        const validCharacters = results.filter(Boolean);
        setCharacters(validCharacters);
        
        // Clean up invalid favorites
        const validIds = validCharacters.map(c => c.id);
        favoriteIds.forEach(id => {
          if (!validIds.includes(id)) {
            removeFavorite(id);
          }
        });
      } catch (error) {
        console.error('Error fetching favorites:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  const handleFavoriteChange = (characterId, isFavorite) => {
    if (!isFavorite) {
      setCharacters(prev => prev.filter(c => c.id !== characterId));
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8" data-testid="favorites-page">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-[#7f1d1d]/10 border-2 border-[#7f1d1d]/30 flex items-center justify-center">
              <Heart className="w-8 h-8 text-[#7f1d1d]" />
            </div>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl text-gold mb-2">
            {t('favoritesTitle')}
          </h1>
          <p className="text-[#78716c] font-lato max-w-md mx-auto">
            {t('favoritesSubtitle')}
          </p>
        </motion.div>

        {/* Characters Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 text-gold animate-spin" />
          </div>
        ) : characters.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {characters.map((character, index) => (
              <motion.div
                key={character.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <CharacterCard 
                  character={character} 
                  onFavoriteChange={handleFavoriteChange}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-[#1c1917] border border-[#44403c] flex items-center justify-center mx-auto mb-4">
              <Heart className="w-10 h-10 text-[#57534e]" />
            </div>
            <p className="text-[#78716c] font-lato mb-6">{t('noFavorites')}</p>
            <Link
              to="/create"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              {t('startCreating')}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favorites;
