'use client';

import { useEffect, useState } from 'react';
import { useFavorites } from '@/hooks/use-favorites';
import { recipes as allRecipes } from '@/lib/recipes-data';
import type { Recipe } from '@/lib/types';
import RecipeList from '@/components/recipe-list';
import { RecipeCardSkeleton } from '@/components/skeletons';
import { Heart } from 'lucide-react';

export default function FavoritesPage() {
  const { favorites, isLoaded } = useFavorites();
  const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);

  useEffect(() => {
    if (isLoaded) {
      const favs = allRecipes.filter((r) => favorites.includes(r.id));
      setFavoriteRecipes(favs);
    }
  }, [favorites, isLoaded]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl md:text-4xl font-bold font-headline mb-8">
        Your Favorite Recipes
      </h1>
      {!isLoaded ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {Array.from({ length: 4 }).map((_, i) => (
            <RecipeCardSkeleton key={i} />
          ))}
        </div>
      ) : favoriteRecipes.length === 0 ? (
        <div className="text-center py-16 flex flex-col items-center gap-4 border-2 border-dashed rounded-2xl bg-card">
          <Heart className="h-16 w-16 text-muted-foreground/50" />
          <h3 className="text-xl font-semibold">No Favorites Yet</h3>
          <p className="text-muted-foreground max-w-sm">
            Click the heart icon on any recipe to save it here for later.
          </p>
        </div>
      ) : (
        <RecipeList recipes={favoriteRecipes} />
      )}
    </div>
  );
}
