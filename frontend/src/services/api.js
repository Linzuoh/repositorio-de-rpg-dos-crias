import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const api = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Character API
export const createCharacter = async (characterData) => {
  const response = await api.post('/characters/create', characterData);
  return response.data;
};

export const getCharacters = async (limit = 50, skip = 0) => {
  const response = await api.get(`/characters?limit=${limit}&skip=${skip}`);
  return response.data;
};

export const getCharacter = async (characterId) => {
  const response = await api.get(`/characters/${characterId}`);
  return response.data;
};

export const deleteCharacter = async (characterId) => {
  const response = await api.delete(`/characters/${characterId}`);
  return response.data;
};

export const getPublicGallery = async (limit = 20, skip = 0) => {
  const response = await api.get(`/characters/gallery/public?limit=${limit}&skip=${skip}`);
  return response.data;
};

// AI API
export const regenerateStory = async (characterId, language = 'pt') => {
  const response = await api.post('/ai/regenerate', {
    character_id: characterId,
    language: language,
  });
  return response.data;
};

// Favorites (localStorage)
export const getFavorites = () => {
  const favorites = localStorage.getItem('rpg-creator-favorites');
  return favorites ? JSON.parse(favorites) : [];
};

export const addFavorite = (characterId) => {
  const favorites = getFavorites();
  if (!favorites.includes(characterId)) {
    favorites.push(characterId);
    localStorage.setItem('rpg-creator-favorites', JSON.stringify(favorites));
  }
  return favorites;
};

export const removeFavorite = (characterId) => {
  const favorites = getFavorites();
  const updated = favorites.filter(id => id !== characterId);
  localStorage.setItem('rpg-creator-favorites', JSON.stringify(updated));
  return updated;
};

export const isFavorite = (characterId) => {
  const favorites = getFavorites();
  return favorites.includes(characterId);
};

export default api;
