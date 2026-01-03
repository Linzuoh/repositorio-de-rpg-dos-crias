import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  pt: {
    // Navigation
    home: "Início",
    createCharacter: "Criar Personagem",
    gallery: "Galeria",
    favorites: "Favoritos",
    
    // Home page
    heroTitle: "Forje Sua Lenda",
    heroSubtitle: "Crie personagens épicos de RPG com histórias geradas por inteligência artificial",
    startCreating: "Começar a Criar",
    exploreGallery: "Explorar Galeria",
    featuredCharacters: "Personagens em Destaque",
    viewAll: "Ver Todos",
    
    // Wizard steps
    step: "Passo",
    stepRace: "Raça",
    stepBasicInfo: "Informações Básicas",
    stepPersonality: "Personalidade",
    stepNarrativeStyle: "Estilo Narrativo",
    stepBaseStory: "História Base",
    
    // Form labels
    characterName: "Nome do Personagem",
    selectRace: "Selecione a Raça",
    customRace: "Raça Customizada",
    customRaceDescription: "Descreva sua raça customizada",
    age: "Idade",
    gender: "Gênero",
    characterClass: "Classe",
    
    // Personality
    traits: "Traços de Personalidade",
    fears: "Medos",
    goals: "Objetivos",
    flaws: "Falhas",
    addTrait: "Adicionar traço...",
    addFear: "Adicionar medo...",
    addGoal: "Adicionar objetivo...",
    addFlaw: "Adicionar falha...",
    
    // Narrative styles
    epic: "Épico",
    dark: "Sombrio",
    heroic: "Heroico",
    tragic: "Trágico",
    mysterious: "Misterioso",
    comedic: "Cômico",
    
    // Base story
    baseStoryPlaceholder: "Conte um pouco sobre a história de fundo do seu personagem (opcional)...",
    
    // Actions
    next: "Próximo",
    previous: "Anterior",
    generate: "Gerar História",
    generating: "Gerando...",
    regenerate: "Regenerar História",
    downloadPdf: "Baixar PDF",
    addToFavorites: "Adicionar aos Favoritos",
    removeFromFavorites: "Remover dos Favoritos",
    backToHome: "Voltar ao Início",
    createAnother: "Criar Outro Personagem",
    
    // Character card
    viewCharacter: "Ver Personagem",
    views: "visualizações",
    createdAt: "Criado em",
    
    // Gallery
    galleryTitle: "Galeria de Heróis",
    gallerySubtitle: "Explore os personagens criados pela comunidade",
    noCharacters: "Nenhum personagem encontrado",
    loadMore: "Carregar Mais",
    
    // Favorites
    favoritesTitle: "Seus Favoritos",
    favoritesSubtitle: "Personagens que você salvou",
    noFavorites: "Você ainda não tem favoritos",
    
    // Races
    human: "Humano",
    elf: "Elfo",
    dwarf: "Anão",
    orc: "Orc",
    halfling: "Halfling",
    dragonborn: "Draconato",
    tiefling: "Tiefling",
    gnome: "Gnomo",
    halfElf: "Meio-Elfo",
    halfOrc: "Meio-Orc",
    custom: "Customizado",
    
    // Genders
    male: "Masculino",
    female: "Feminino",
    nonBinary: "Não-Binário",
    other: "Outro",
    
    // Classes
    warrior: "Guerreiro",
    mage: "Mago",
    rogue: "Ladino",
    cleric: "Clérigo",
    ranger: "Patrulheiro",
    paladin: "Paladino",
    barbarian: "Bárbaro",
    bard: "Bardo",
    druid: "Druida",
    monk: "Monge",
    sorcerer: "Feiticeiro",
    warlock: "Bruxo",
    
    // Messages
    characterCreated: "Personagem criado com sucesso!",
    storyRegenerated: "História regenerada com sucesso!",
    addedToFavorites: "Adicionado aos favoritos!",
    removedFromFavorites: "Removido dos favoritos!",
    errorOccurred: "Ocorreu um erro. Tente novamente.",
    
    // Footer
    madeWith: "Feito com",
    and: "e",
    ai: "IA",
  },
  en: {
    // Navigation
    home: "Home",
    createCharacter: "Create Character",
    gallery: "Gallery",
    favorites: "Favorites",
    
    // Home page
    heroTitle: "Forge Your Legend",
    heroSubtitle: "Create epic RPG characters with AI-generated stories",
    startCreating: "Start Creating",
    exploreGallery: "Explore Gallery",
    featuredCharacters: "Featured Characters",
    viewAll: "View All",
    
    // Wizard steps
    step: "Step",
    stepRace: "Race",
    stepBasicInfo: "Basic Info",
    stepPersonality: "Personality",
    stepNarrativeStyle: "Narrative Style",
    stepBaseStory: "Base Story",
    
    // Form labels
    characterName: "Character Name",
    selectRace: "Select Race",
    customRace: "Custom Race",
    customRaceDescription: "Describe your custom race",
    age: "Age",
    gender: "Gender",
    characterClass: "Class",
    
    // Personality
    traits: "Personality Traits",
    fears: "Fears",
    goals: "Goals",
    flaws: "Flaws",
    addTrait: "Add trait...",
    addFear: "Add fear...",
    addGoal: "Add goal...",
    addFlaw: "Add flaw...",
    
    // Narrative styles
    epic: "Epic",
    dark: "Dark",
    heroic: "Heroic",
    tragic: "Tragic",
    mysterious: "Mysterious",
    comedic: "Comedic",
    
    // Base story
    baseStoryPlaceholder: "Tell a bit about your character's background story (optional)...",
    
    // Actions
    next: "Next",
    previous: "Previous",
    generate: "Generate Story",
    generating: "Generating...",
    regenerate: "Regenerate Story",
    downloadPdf: "Download PDF",
    addToFavorites: "Add to Favorites",
    removeFromFavorites: "Remove from Favorites",
    backToHome: "Back to Home",
    createAnother: "Create Another Character",
    
    // Character card
    viewCharacter: "View Character",
    views: "views",
    createdAt: "Created at",
    
    // Gallery
    galleryTitle: "Hall of Heroes",
    gallerySubtitle: "Explore characters created by the community",
    noCharacters: "No characters found",
    loadMore: "Load More",
    
    // Favorites
    favoritesTitle: "Your Favorites",
    favoritesSubtitle: "Characters you have saved",
    noFavorites: "You don't have any favorites yet",
    
    // Races
    human: "Human",
    elf: "Elf",
    dwarf: "Dwarf",
    orc: "Orc",
    halfling: "Halfling",
    dragonborn: "Dragonborn",
    tiefling: "Tiefling",
    gnome: "Gnome",
    halfElf: "Half-Elf",
    halfOrc: "Half-Orc",
    custom: "Custom",
    
    // Genders
    male: "Male",
    female: "Female",
    nonBinary: "Non-Binary",
    other: "Other",
    
    // Classes
    warrior: "Warrior",
    mage: "Mage",
    rogue: "Rogue",
    cleric: "Cleric",
    ranger: "Ranger",
    paladin: "Paladin",
    barbarian: "Barbarian",
    bard: "Bard",
    druid: "Druid",
    monk: "Monk",
    sorcerer: "Sorcerer",
    warlock: "Warlock",
    
    // Messages
    characterCreated: "Character created successfully!",
    storyRegenerated: "Story regenerated successfully!",
    addedToFavorites: "Added to favorites!",
    removedFromFavorites: "Removed from favorites!",
    errorOccurred: "An error occurred. Please try again.",
    
    // Footer
    madeWith: "Made with",
    and: "and",
    ai: "AI",
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('rpg-creator-language');
    return saved || 'pt';
  });

  useEffect(() => {
    localStorage.setItem('rpg-creator-language', language);
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'pt' ? 'en' : 'pt');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
