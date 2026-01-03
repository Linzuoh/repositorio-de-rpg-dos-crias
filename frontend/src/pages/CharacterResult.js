import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getCharacter, regenerateStory, isFavorite, addFavorite, removeFavorite } from '../services/api';
import StoryViewer from '../components/StoryViewer';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, RefreshCw, Download, Heart, Plus, 
  Loader2, Shield, Sword, Wand2, Eye, Calendar
} from 'lucide-react';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CharacterResult = () => {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [regenerating, setRegenerating] = useState(false);
  const [favorite, setFavorite] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const characterSheetRef = useRef(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const data = await getCharacter(id);
        setCharacter(data);
        setFavorite(isFavorite(id));
      } catch (error) {
        console.error('Error fetching character:', error);
        toast.error(t('errorOccurred'));
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [id, navigate, t]);

  const handleRegenerate = async () => {
    if (regenerating) return;
    
    setRegenerating(true);
    try {
      const updated = await regenerateStory(id, language);
      setCharacter(updated);
      toast.success(t('storyRegenerated'));
    } catch (error) {
      console.error('Error regenerating story:', error);
      toast.error(t('errorOccurred'));
    } finally {
      setRegenerating(false);
    }
  };

  const handleFavoriteToggle = () => {
    if (favorite) {
      removeFavorite(id);
      setFavorite(false);
      toast.success(t('removedFromFavorites'));
    } else {
      addFavorite(id);
      setFavorite(true);
      toast.success(t('addedToFavorites'));
    }
  };

  const handleDownloadPDF = async () => {
    if (downloading || !characterSheetRef.current) return;
    
    setDownloading(true);
    try {
      const element = characterSheetRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#0c0a09',
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`${character.name}-character-sheet.pdf`);
      
      toast.success(language === 'pt' ? 'PDF baixado!' : 'PDF downloaded!');
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error(t('errorOccurred'));
    } finally {
      setDownloading(false);
    }
  };

  const getRaceIcon = (race) => {
    const raceIcons = {
      'Humano': Shield, 'Human': Shield,
      'Elfo': Wand2, 'Elf': Wand2,
      'Anão': Shield, 'Dwarf': Shield,
      'Orc': Sword,
      'Guerreiro': Sword, 'Warrior': Sword,
    };
    return raceIcons[race] || Sword;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-gold animate-spin" />
      </div>
    );
  }

  if (!character) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#78716c] mb-4">{t('noCharacters')}</p>
          <Link to="/" className="btn-primary">
            {t('backToHome')}
          </Link>
        </div>
      </div>
    );
  }

  const RaceIcon = getRaceIcon(character.race);

  return (
    <div className="min-h-screen py-8 px-4" data-testid="character-result-page">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#a8a29e] hover:text-gold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-lato uppercase tracking-wider text-sm">{t('backToHome')}</span>
          </Link>
        </motion.div>

        {/* Character Sheet */}
        <div ref={characterSheetRef} className="space-y-8">
          {/* Character Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-paper border border-[#44403c] rounded overflow-hidden"
          >
            {/* Header Banner */}
            <div className="relative h-40 bg-gradient-to-br from-[#292524] to-[#1c1917]">
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end gap-4">
                <div className="w-20 h-20 rounded bg-[#1c1917] border-2 border-gold flex items-center justify-center gold-glow">
                  <RaceIcon className="w-10 h-10 text-gold" />
                </div>
                <div>
                  <h1 className="font-cinzel text-3xl sm:text-4xl text-gold mb-1">
                    {character.name}
                  </h1>
                  <div className="flex items-center gap-3 text-[#a8a29e]">
                    <span>{character.race}</span>
                    {character.character_class && (
                      <>
                        <span className="text-[#44403c]">•</span>
                        <span>{character.character_class}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Character Details */}
            <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {character.age && (
                <div>
                  <span className="text-[#57534e] text-xs uppercase tracking-wider block mb-1">
                    {t('age')}
                  </span>
                  <span className="text-[#e7e5e4] font-lato">{character.age}</span>
                </div>
              )}
              {character.gender && (
                <div>
                  <span className="text-[#57534e] text-xs uppercase tracking-wider block mb-1">
                    {t('gender')}
                  </span>
                  <span className="text-[#e7e5e4] font-lato">{character.gender}</span>
                </div>
              )}
              <div>
                <span className="text-[#57534e] text-xs uppercase tracking-wider block mb-1">
                  {language === 'pt' ? 'Estilo' : 'Style'}
                </span>
                <span className="text-[#e7e5e4] font-lato">{character.narrative_style}</span>
              </div>
              <div className="flex items-center gap-4 text-[#57534e] text-sm">
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  <span>{character.view_count || 0}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(character.created_at).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US')}</span>
                </div>
              </div>
            </div>

            {/* Personality Section */}
            {character.personality && (
              <div className="px-6 pb-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {['traits', 'fears', 'goals', 'flaws'].map((key) => (
                  character.personality[key]?.length > 0 && (
                    <div key={key}>
                      <span className="text-[#57534e] text-xs uppercase tracking-wider block mb-2">
                        {t(key)}
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {character.personality[key].map((item, i) => (
                          <span
                            key={i}
                            className="text-xs px-2 py-1 bg-[#292524] border border-[#44403c] rounded text-[#a8a29e]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                ))}
              </div>
            )}
          </motion.div>

          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <StoryViewer story={character.generated_story} characterName={character.name} />
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            onClick={handleRegenerate}
            disabled={regenerating}
            data-testid="regenerate-btn"
            className="btn-secondary flex items-center gap-2"
          >
            {regenerating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <RefreshCw className="w-5 h-5" />
            )}
            {regenerating ? t('generating') : t('regenerate')}
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            data-testid="download-pdf-btn"
            className="btn-secondary flex items-center gap-2"
          >
            {downloading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Download className="w-5 h-5" />
            )}
            {t('downloadPdf')}
          </button>

          <button
            onClick={handleFavoriteToggle}
            data-testid="favorite-toggle-btn"
            className={`flex items-center gap-2 px-6 py-3 border-2 rounded font-lato uppercase tracking-wider transition-all ${
              favorite 
                ? 'border-[#7f1d1d] bg-[#7f1d1d]/20 text-[#7f1d1d]' 
                : 'border-[#44403c] text-[#a8a29e] hover:border-gold hover:text-gold'
            }`}
          >
            <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
            {favorite ? t('removeFromFavorites') : t('addToFavorites')}
          </button>

          <Link
            to="/create"
            data-testid="create-another-btn"
            className="btn-primary flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            {t('createAnother')}
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default CharacterResult;
