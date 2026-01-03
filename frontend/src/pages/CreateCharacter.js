import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { createCharacter } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ChevronRight, Sparkles, Check, 
  Sword, Shield, Wand2, Skull, Heart, Target, AlertCircle,
  Plus, X, Loader2
} from 'lucide-react';
import { toast } from 'sonner';

const STEPS = ['race', 'basicInfo', 'personality', 'narrativeStyle', 'baseStory'];

const CreateCharacter = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    race: '',
    custom_race_description: '',
    age: '',
    gender: '',
    character_class: '',
    personality: {
      traits: [],
      fears: [],
      goals: [],
      flaws: [],
    },
    narrative_style: '',
    base_story: '',
    language: language,
  });

  // Temp inputs for array fields
  const [tempInputs, setTempInputs] = useState({
    trait: '',
    fear: '',
    goal: '',
    flaw: '',
  });

  const races = [
    { key: 'human', icon: Shield },
    { key: 'elf', icon: Wand2 },
    { key: 'dwarf', icon: Shield },
    { key: 'orc', icon: Sword },
    { key: 'halfling', icon: Shield },
    { key: 'dragonborn', icon: Sword },
    { key: 'tiefling', icon: Wand2 },
    { key: 'gnome', icon: Wand2 },
    { key: 'halfElf', icon: Wand2 },
    { key: 'halfOrc', icon: Sword },
    { key: 'custom', icon: Sparkles },
  ];

  const genders = ['male', 'female', 'nonBinary', 'other'];
  
  const classes = [
    'warrior', 'mage', 'rogue', 'cleric', 'ranger', 'paladin',
    'barbarian', 'bard', 'druid', 'monk', 'sorcerer', 'warlock'
  ];

  const narrativeStyles = ['epic', 'dark', 'heroic', 'tragic', 'mysterious', 'comedic'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePersonalityAdd = (type, value) => {
    if (!value.trim()) return;
    setFormData(prev => ({
      ...prev,
      personality: {
        ...prev.personality,
        [type]: [...prev.personality[type], value.trim()],
      },
    }));
    setTempInputs(prev => ({ ...prev, [type.slice(0, -1)]: '' }));
  };

  const handlePersonalityRemove = (type, index) => {
    setFormData(prev => ({
      ...prev,
      personality: {
        ...prev.personality,
        [type]: prev.personality[type].filter((_, i) => i !== index),
      },
    }));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: // Race
        return formData.race && (formData.race !== 'custom' || formData.custom_race_description);
      case 1: // Basic Info
        return formData.name.trim().length >= 2;
      case 2: // Personality
        return formData.personality.traits.length > 0 || 
               formData.personality.fears.length > 0 || 
               formData.personality.goals.length > 0;
      case 3: // Narrative Style
        return formData.narrative_style;
      case 4: // Base Story
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    try {
      const characterData = {
        name: formData.name,
        race: formData.race === 'custom' ? t('custom') : t(formData.race),
        custom_race_description: formData.race === 'custom' ? formData.custom_race_description : null,
        age: formData.age ? parseInt(formData.age) : null,
        gender: formData.gender ? t(formData.gender) : null,
        character_class: formData.character_class ? t(formData.character_class) : null,
        personality: formData.personality,
        narrative_style: t(formData.narrative_style),
        base_story: formData.base_story || null,
        language: language,
      };

      const result = await createCharacter(characterData);
      toast.success(t('characterCreated'));
      navigate(`/character/${result.id}`);
    } catch (error) {
      console.error('Error creating character:', error);
      toast.error(t('errorOccurred'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const stepLabels = [
    t('stepRace'),
    t('stepBasicInfo'),
    t('stepPersonality'),
    t('stepNarrativeStyle'),
    t('stepBaseStory'),
  ];

  return (
    <div className="min-h-screen py-8 px-4" data-testid="create-character-page">
      <div className="max-w-4xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {stepLabels.map((label, index) => (
              <div key={index} className="flex items-center">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all
                  ${index < currentStep 
                    ? 'bg-gold border-gold text-black' 
                    : index === currentStep 
                      ? 'border-gold text-gold' 
                      : 'border-[#44403c] text-[#57534e]'
                  }
                `}>
                  {index < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="font-cinzel font-bold">{index + 1}</span>
                  )}
                </div>
                {index < stepLabels.length - 1 && (
                  <div className={`h-0.5 w-12 sm:w-20 mx-2 transition-colors ${
                    index < currentStep ? 'bg-gold' : 'bg-[#44403c]'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <p className="text-center font-cinzel text-gold text-lg">
            {t('step')} {currentStep + 1}: {stepLabels[currentStep]}
          </p>
        </div>

        {/* Form Content */}
        <div className="bg-paper border border-[#44403c] rounded p-6 sm:p-8 min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Step 0: Race Selection */}
              {currentStep === 0 && (
                <div>
                  <h2 className="font-cinzel text-2xl text-gold mb-6">{t('selectRace')}</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {races.map(({ key, icon: Icon }) => (
                      <button
                        key={key}
                        data-testid={`race-${key}`}
                        onClick={() => handleInputChange('race', key)}
                        className={`
                          p-4 border-2 rounded transition-all duration-200 flex flex-col items-center gap-2
                          ${formData.race === key 
                            ? 'border-gold bg-gold/10 text-gold' 
                            : 'border-[#44403c] text-[#a8a29e] hover:border-[#d4af37]/50 hover:text-gold'
                          }
                        `}
                      >
                        <Icon className="w-8 h-8" />
                        <span className="font-lato text-sm uppercase tracking-wider">{t(key)}</span>
                      </button>
                    ))}
                  </div>

                  {/* Custom Race Description */}
                  {formData.race === 'custom' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="mt-6"
                    >
                      <label className="block text-[#a8a29e] text-sm uppercase tracking-wider mb-2">
                        {t('customRaceDescription')}
                      </label>
                      <textarea
                        data-testid="custom-race-input"
                        value={formData.custom_race_description}
                        onChange={(e) => handleInputChange('custom_race_description', e.target.value)}
                        className="input-fantasy w-full h-24 border-[#44403c] border rounded p-3 bg-transparent resize-none"
                        placeholder={t('customRaceDescription')}
                      />
                    </motion.div>
                  )}
                </div>
              )}

              {/* Step 1: Basic Info */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="font-cinzel text-2xl text-gold mb-6">{t('stepBasicInfo')}</h2>
                  
                  <div>
                    <label className="block text-[#a8a29e] text-sm uppercase tracking-wider mb-2">
                      {t('characterName')} *
                    </label>
                    <input
                      type="text"
                      data-testid="character-name-input"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="input-fantasy text-xl"
                      placeholder="Aragorn, Gandalf, Lyra..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[#a8a29e] text-sm uppercase tracking-wider mb-2">
                        {t('age')}
                      </label>
                      <input
                        type="number"
                        data-testid="age-input"
                        value={formData.age}
                        onChange={(e) => handleInputChange('age', e.target.value)}
                        className="input-fantasy"
                        placeholder="25"
                        min="1"
                        max="10000"
                      />
                    </div>

                    <div>
                      <label className="block text-[#a8a29e] text-sm uppercase tracking-wider mb-2">
                        {t('gender')}
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {genders.map((g) => (
                          <button
                            key={g}
                            data-testid={`gender-${g}`}
                            onClick={() => handleInputChange('gender', g)}
                            className={`
                              px-4 py-2 border rounded text-sm transition-all
                              ${formData.gender === g 
                                ? 'border-gold bg-gold/10 text-gold' 
                                : 'border-[#44403c] text-[#a8a29e] hover:border-[#d4af37]/50'
                              }
                            `}
                          >
                            {t(g)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#a8a29e] text-sm uppercase tracking-wider mb-2">
                      {t('characterClass')}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {classes.map((c) => (
                        <button
                          key={c}
                          data-testid={`class-${c}`}
                          onClick={() => handleInputChange('character_class', c)}
                          className={`
                            px-3 py-1.5 border rounded text-sm transition-all
                            ${formData.character_class === c 
                              ? 'border-gold bg-gold/10 text-gold' 
                              : 'border-[#44403c] text-[#a8a29e] hover:border-[#d4af37]/50'
                            }
                          `}
                        >
                          {t(c)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Personality */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="font-cinzel text-2xl text-gold mb-6">{t('stepPersonality')}</h2>
                  
                  {[
                    { key: 'traits', icon: Heart, color: 'text-green-500' },
                    { key: 'fears', icon: Skull, color: 'text-red-500' },
                    { key: 'goals', icon: Target, color: 'text-blue-500' },
                    { key: 'flaws', icon: AlertCircle, color: 'text-orange-500' },
                  ].map(({ key, icon: Icon, color }) => (
                    <div key={key}>
                      <label className="flex items-center gap-2 text-[#a8a29e] text-sm uppercase tracking-wider mb-2">
                        <Icon className={`w-4 h-4 ${color}`} />
                        {t(key)}
                      </label>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-2">
                        {formData.personality[key].map((item, index) => (
                          <span
                            key={index}
                            className="flex items-center gap-1 px-3 py-1 bg-[#292524] border border-[#44403c] rounded text-sm text-[#e7e5e4]"
                          >
                            {item}
                            <button
                              onClick={() => handlePersonalityRemove(key, index)}
                              className="text-[#57534e] hover:text-[#7f1d1d] transition-colors"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>

                      {/* Input */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          data-testid={`${key}-input`}
                          value={tempInputs[key.slice(0, -1)]}
                          onChange={(e) => setTempInputs(prev => ({ ...prev, [key.slice(0, -1)]: e.target.value }))}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handlePersonalityAdd(key, tempInputs[key.slice(0, -1)]);
                            }
                          }}
                          className="input-fantasy flex-1"
                          placeholder={t(`add${key.charAt(0).toUpperCase() + key.slice(1, -1)}`)}
                        />
                        <button
                          onClick={() => handlePersonalityAdd(key, tempInputs[key.slice(0, -1)])}
                          className="px-3 py-2 border border-[#44403c] rounded hover:border-gold hover:text-gold transition-colors"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 3: Narrative Style */}
              {currentStep === 3 && (
                <div>
                  <h2 className="font-cinzel text-2xl text-gold mb-6">{t('stepNarrativeStyle')}</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {narrativeStyles.map((style) => (
                      <button
                        key={style}
                        data-testid={`style-${style}`}
                        onClick={() => handleInputChange('narrative_style', style)}
                        className={`
                          p-6 border-2 rounded transition-all duration-200 text-center
                          ${formData.narrative_style === style 
                            ? 'border-gold bg-gold/10 text-gold' 
                            : 'border-[#44403c] text-[#a8a29e] hover:border-[#d4af37]/50 hover:text-gold'
                          }
                        `}
                      >
                        <span className="font-cinzel text-lg uppercase tracking-wider">{t(style)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Base Story */}
              {currentStep === 4 && (
                <div>
                  <h2 className="font-cinzel text-2xl text-gold mb-6">{t('stepBaseStory')}</h2>
                  <textarea
                    data-testid="base-story-input"
                    value={formData.base_story}
                    onChange={(e) => handleInputChange('base_story', e.target.value)}
                    className="w-full h-48 bg-transparent border border-[#44403c] rounded p-4 text-[#e7e5e4] placeholder:text-[#57534e] font-crimson text-lg focus:border-gold focus:outline-none resize-none"
                    placeholder={t('baseStoryPlaceholder')}
                  />
                  <p className="mt-2 text-sm text-[#57534e]">
                    {language === 'pt' 
                      ? 'Este campo é opcional. A IA usará essas informações para criar uma história mais personalizada.'
                      : 'This field is optional. The AI will use this information to create a more personalized story.'
                    }
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className={`
              flex items-center gap-2 px-6 py-3 border-2 border-[#44403c] rounded font-lato uppercase tracking-wider transition-all
              ${currentStep === 0 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:border-gold hover:text-gold'
              }
            `}
          >
            <ChevronLeft className="w-5 h-5" />
            {t('previous')}
          </button>

          {currentStep < STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              data-testid="next-step-btn"
              className={`
                flex items-center gap-2 px-6 py-3 border-2 rounded font-lato uppercase tracking-wider transition-all
                ${canProceed()
                  ? 'border-gold bg-gold text-black hover:bg-gold-hover'
                  : 'border-[#44403c] text-[#57534e] cursor-not-allowed'
                }
              `}
            >
              {t('next')}
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceed() || isSubmitting}
              data-testid="generate-story-btn"
              className={`
                flex items-center gap-2 px-8 py-3 border-2 rounded font-cinzel uppercase tracking-wider transition-all
                ${canProceed() && !isSubmitting
                  ? 'border-gold bg-gold text-black hover:bg-gold-hover animate-glowPulse'
                  : 'border-[#44403c] text-[#57534e] cursor-not-allowed'
                }
              `}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t('generating')}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {t('generate')}
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateCharacter;
