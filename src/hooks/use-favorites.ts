'use client';

import { useState, useEffect, useCallback } from 'react';

const FAVORITES_KEY = 'flavorQuestFavorites';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error('Failed to load favorites from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const saveFavorites = useCallback((newFavorites: number[]) => {
    try {
      setFavorites(newFavorites);
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Failed to save favorites to localStorage', error);
    }
  }, []);

  const addFavorite = useCallback(
    (recipeId: number) => {
      if (!favorites.includes(recipeId)) {
        saveFavorites([...favorites, recipeId]);
      }
    },
    [favorites, saveFavorites]
  );

  const removeFavorite = useCallback(
    (recipeId: number) => {
      saveFavorites(favorites.filter((id) => id !== recipeId));
    },
    [favorites, saveFavorites]
  );

  const isFavorite = useCallback(
    (recipeId: number) => {
      return favorites.includes(recipeId);
    },
    [favorites]
  );

  return { favorites, addFavorite, removeFavorite, isFavorite, isLoaded };
};
