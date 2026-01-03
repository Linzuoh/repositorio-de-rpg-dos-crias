import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Eye, Heart, Sword, Shield, Wand2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { isFavorite, addFavorite, removeFavorite } from '../services/api';

const raceIcons = {
  human: Shield,
  elf: Wand2,
  dwarf: Shield,
  orc: Sword,
  halfling: Shield,
  dragonborn: Sword,
  tiefling: Wand2,
  gnome: Wand2,
  halfElf: Wand2,
  halfOrc: Sword,
  custom: Sword,
};

const CharacterCard = ({ character, onFavoriteChange }) => {
  const { t, language } = useLanguage();
  const [favorite, setFavorite] = React.useState(isFavorite(character.id));

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (favorite) {
      removeFavorite(character.id);
      setFavorite(false);
    } else {
      addFavorite(character.id);
      setFavorite(true);
    }
    
    if (onFavoriteChange) {
      onFavoriteChange(character.id, !favorite);
    }
  };

  const getRaceKey = (race) => {
    const raceMap = {
      'Humano': 'human', 'Human': 'human',
      'Elfo': 'elf', 'Elf': 'elf',
      'Anão': 'dwarf', 'Dwarf': 'dwarf',
      'Orc': 'orc',
      'Halfling': 'halfling',
      'Draconato': 'dragonborn', 'Dragonborn': 'dragonborn',
      'Tiefling': 'tiefling',
      'Gnomo': 'gnome', 'Gnome': 'gnome',
      'Meio-Elfo': 'halfElf', 'Half-Elf': 'halfElf',
      'Meio-Orc': 'halfOrc', 'Half-Orc': 'halfOrc',
      'Customizado': 'custom', 'Custom': 'custom',
    };
    return raceMap[race] || 'custom';
  };

  const RaceIcon = raceIcons[getRaceKey(character.race)] || Sword;
  const storyPreview = character.generated_story 
    ? character.generated_story.substring(0, 150) + '...'
    : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="card-character group"
      data-testid={`character-card-${character.id}`}
    >
      <Link to={`/character/${character.id}`}>
        {/* Card Header */}
        <div className="relative h-32 bg-gradient-to-br from-[#292524] to-[#1c1917] overflow-hidden">
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }} />
          </div>
          
          {/* Race Icon */}
          <div className="absolute top-4 left-4 w-12 h-12 rounded bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center group-hover:border-[#d4af37] group-hover:bg-[#d4af37]/20 transition-all">
            <RaceIcon className="w-6 h-6 text-gold" />
          </div>

          {/* Favorite Button */}
          <button
            onClick={handleFavoriteClick}
            data-testid={`favorite-btn-${character.id}`}
            className="absolute top-4 right-4 w-10 h-10 rounded bg-[#1c1917]/80 border border-[#44403c] flex items-center justify-center hover:border-[#d4af37] transition-all"
          >
            <Heart className={`w-5 h-5 transition-colors ${favorite ? 'text-[#7f1d1d] fill-current' : 'text-[#a8a29e]'}`} />
          </button>

          {/* View Count */}
          <div className="absolute bottom-4 right-4 flex items-center gap-1 text-[#57534e] text-xs">
            <Eye className="w-3 h-3" />
            <span>{character.view_count || 0}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5">
          <h3 className="font-cinzel text-xl text-gold mb-1 group-hover:text-[#f5d760] transition-colors">
            {character.name}
          </h3>
          
          <div className="flex items-center gap-2 text-sm text-[#a8a29e] mb-3">
            <span>{character.race}</span>
            {character.character_class && (
              <>
                <span className="text-[#44403c]">•</span>
                <span>{character.character_class}</span>
              </>
            )}
          </div>

          {/* Story Preview */}
          <p className="font-crimson text-sm text-[#78716c] leading-relaxed line-clamp-3">
            {storyPreview}
          </p>

          {/* Narrative Style Badge */}
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs uppercase tracking-wider text-[#57534e] px-2 py-1 bg-[#292524] rounded">
              {character.narrative_style}
            </span>
            <span className="text-xs text-[#57534e]">
              {new Date(character.created_at).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US')}
            </span>
          </div>
        </div>

        {/* Hover Glow Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute inset-0 border-2 border-[#d4af37]/30 rounded" />
        </div>
      </Link>
    </motion.div>
  );
};

export default CharacterCard;
