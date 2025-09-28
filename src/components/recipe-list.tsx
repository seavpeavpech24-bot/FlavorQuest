import RecipeCard from './recipe-card';
import type { Recipe } from '@/lib/types';
import { Utensils } from 'lucide-react';

export default function RecipeList({ recipes }: { recipes: Recipe[] }) {
  if (recipes.length === 0) {
    return (
      <div className="text-center py-16 flex flex-col items-center gap-4">
        <Utensils className="h-16 w-16 text-muted-foreground/50" />
        <h3 className="text-xl font-semibold">No Recipes Found</h3>
        <p className="text-muted-foreground">
          Try adjusting your search or category filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
