import { Suspense } from 'react';
import RecipeList from '@/components/recipe-list';
import SearchBar from '@/components/search-bar';
import CategoryFilter from '@/components/category-filter';
import { RecipeCardSkeleton } from '@/components/skeletons';
import { recipes as localRecipes } from '@/lib/recipes-data';
import { searchRecipes, getRandomRecipes } from '@/lib/spoonacular';
import type { Recipe } from '@/lib/types';

const SPOONACULAR_CATEGORIES = [
  'All', 'main course', 'side dish', 'dessert', 'appetizer', 'salad', 
  'bread', 'breakfast', 'soup', 'beverage', 'sauce', 'marinade', 
  'fingerfood', 'snack', 'drink'
];


export default function HomePage({
  searchParams,
}: {
  searchParams?: {
    query?: string;
    category?: string;
  };
}) {
  const query = searchParams?.query || '';
  const category = searchParams?.category || '';

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4 text-gray-800 dark:text-gray-100">
          Find Your Next Favorite Meal
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Search thousands of recipes, browse categories, and save your favorites to cook later.
        </p>
      </header>

      <div className="mb-8 flex justify-center">
        <SearchBar placeholder="Search by ingredient or recipe name..." />
      </div>
      <div className="mb-12">
        <CategoryFilter categories={SPOONACULAR_CATEGORIES} />
      </div>
      
      <Suspense key={query + category} fallback={<RecipeGridSkeleton />}>
        <FilteredRecipeList query={query} category={category} />
      </Suspense>
    </div>
  );
}

async function FilteredRecipeList({ query, category }: { query: string, category: string }) {
  let recipes: Recipe[] = [];

  try {
    if (query) {
      recipes = await searchRecipes(query, category !== 'All' ? category : undefined);
    } else if (category && category !== 'All') {
       recipes = await searchRecipes('', category);
    } 
    else {
      recipes = await getRandomRecipes();
    }
  } catch (error) {
    console.error("Failed to fetch recipes from Spoonacular:", error);
    // Optionally render an error message to the user
  }

  return <RecipeList recipes={recipes} />;
}


function RecipeGridSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
                <RecipeCardSkeleton key={i} />
            ))}
        </div>
    );
}
