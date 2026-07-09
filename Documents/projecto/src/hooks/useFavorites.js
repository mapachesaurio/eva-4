import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'pokemon-favorites';

/**
 * Hook personalizado para gestionar favoritos en LocalStorage
 * Proporciona operaciones CRUD completas
 */
export const useFavorites = () => {
  // Inicializa los favoritos desde localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persiste los cambios en localStorage automáticamente
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  /**
   * Agrega un Pokémon a favoritos
   * @param {Object} pokemon - Datos del Pokémon
   */
  const addFavorite = useCallback((pokemon) => {
    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === pokemon.id)) return prev;
      return [...prev, { ...pokemon, note: '' }];
    });
  }, []);

  /**
   * Elimina un Pokémon de favoritos por su ID
   * @param {number} id - ID del Pokémon
   */
  const removeFavorite = useCallback((id) => {
    setFavorites((prev) => prev.filter((fav) => fav.id !== id));
  }, []);

  /**
   * Verifica si un Pokémon está en favoritos
   * @param {number} id - ID del Pokémon
   * @returns {boolean}
   */
  const isFavorite = useCallback((id) => {
    return favorites.some((fav) => fav.id === id);
  }, [favorites]);

  /**
   * Actualiza la nota personal de un favorito
   * @param {number} id - ID del Pokémon
   * @param {string} note - Nueva nota
   */
  const updateNote = useCallback((id, note) => {
    setFavorites((prev) =>
      prev.map((fav) => (fav.id === id ? { ...fav, note } : fav))
    );
  }, []);

  return { favorites, addFavorite, removeFavorite, isFavorite, updateNote };
};
