import { Suspense } from 'react';
import RecipeList from '@/components/recipe-list';
import SearchBar from '@/components/search-bar';
import CategoryFilter from '@/components/category-filter';
import { RecipeCardSkeleton } from '@/components/skeletons';
import { recipes } from '@/lib/recipes-data';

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

  const categories = ['All', ...new Set(recipes.map((recipe) => recipe.category))];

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
        <CategoryFilter categories={categories} />
      </div>
      
      <Suspense key={query + category} fallback={<RecipeGridSkeleton />}>
        <FilteredRecipeList query={query} category={category} />
      </Suspense>
    </div>
  );
}

async function FilteredRecipeList({ query, category }: { query: string, category: string }) {
  // In a real app, filtering would happen in an API call.
  // We simulate network delay.
  await new Promise(resolve => setTimeout(resolve, 300));
  
  const lowercasedQuery = query.toLowerCase();
  
  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = !category || category === 'All' || recipe.category === category;
    const matchesQuery = !query || 
      recipe.title.toLowerCase().includes(lowercasedQuery) ||
      recipe.ingredients.some(ing => ing.name.toLowerCase().includes(lowercasedQuery));
    
    return matchesCategory && matchesQuery;
  });

  return <RecipeList recipes={filteredRecipes} />;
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
