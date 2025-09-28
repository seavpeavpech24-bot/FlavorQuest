import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getRecipeInformation } from '@/lib/spoonacular';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, Users, Utensils, CheckSquare } from 'lucide-react';
import FavoriteButton from '@/components/favorite-button';
import RecipeRefiner from '@/components/recipe-refiner';

export default async function RecipePage({ params }: { params: { id: string } }) {
  const recipeId = parseInt(params.id, 10);
  if (isNaN(recipeId)) {
    notFound();
  }

  const recipe = await getRecipeInformation(recipeId);

  if (!recipe) {
    notFound();
  }

  // A simple way to format the summary for the AI refiner
  const ingredientsText = recipe.ingredients ? recipe.ingredients.map(i => `- ${i.amount} ${i.name}`).join('\n') : 'No ingredients listed.';
  const instructionsText = recipe.instructions ? recipe.instructions.map((step, i) => `${i + 1}. ${step}`).join('\n') : 'No instructions provided.';
  const recipeDetailsAsText = `Title: ${recipe.title}\n\nSummary:\n${recipe.summary || 'No summary available.'}\n\nIngredients:\n${ingredientsText}\n\nInstructions:\n${instructionsText}`;

  return (
    <div className="container mx-auto px-4 py-8">
      <article>
        <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-2xl mb-8 shadow-lg">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute bottom-6 left-6 text-white">
            {recipe.category && (
                 <Badge variant="secondary" className="mb-2">{recipe.category}</Badge>
            )}
            <h1 className="text-3xl md:text-5xl font-bold font-headline drop-shadow-md">
              {recipe.title}
            </h1>
          </div>
          <div className="absolute top-6 right-6">
            <FavoriteButton recipeId={recipe.id} />
          </div>
        </div>

        <Card className="mb-8 p-4 sm:p-6 flex flex-wrap justify-around text-center rounded-2xl shadow-sm">
            {recipe.servings && (
                <div className="flex items-center gap-2 m-2">
                    <Users className="h-6 w-6 text-primary" />
                    <div>
                        <p className="font-semibold">{recipe.servings}</p>
                        <p className="text-sm text-muted-foreground">Servings</p>
                    </div>
                </div>
            )}
            {recipe.readyInMinutes && (
                <div className="flex items-center gap-2 m-2">
                    <Clock className="h-6 w-6 text-primary" />
                    <div>
                        <p className="font-semibold">{recipe.readyInMinutes} mins</p>
                        <p className="text-sm text-muted-foreground">Total time</p>
                    </div>
                </div>
            )}
            {recipe.category && (
                <div className="flex items-center gap-2 m-2">
                    <Utensils className="h-6 w-6 text-primary" />
                    <div>
                        <p className="font-semibold capitalize">{recipe.category}</p>
                        <p className="text-sm text-muted-foreground">Category</p>
                    </div>
                </div>
            )}
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                 <Card className="rounded-2xl">
                    <CardHeader>
                        <CardTitle className="text-2xl font-headline">Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {recipe.summary ? (
                           <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: recipe.summary }} />
                        ) : (
                            <p>No summary available for this recipe.</p>
                        )}
                    </CardContent>
                </Card>

                 {recipe.ingredients && recipe.ingredients.length > 0 && (
                    <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle className="text-2xl font-headline">Ingredients</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {recipe.ingredients.map((ingredient, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckSquare className="h-5 w-5 text-primary mt-1 shrink-0"/>
                                        <span><strong>{ingredient.amount}</strong> {ingredient.name}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                )}

                {recipe.instructions && recipe.instructions.length > 0 && (
                     <Card className="rounded-2xl">
                        <CardHeader>
                            <CardTitle className="text-2xl font-headline">Instructions</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ol className="space-y-4">
                                {recipe.instructions.map((instruction, index) => (
                                    <li key={index} className="flex gap-4">
                                        <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                                            {index + 1}
                                        </div>
                                        <p className="pt-1">{instruction}</p>
                                    </li>
                                ))}
                            </ol>
                        </CardContent>
                    </Card>
                )}
            </div>
            <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-8">
                    <RecipeRefiner originalRecipe={recipeDetailsAsText} />
                </div>
            </div>
        </div>
      </article>
    </div>
  );
}
