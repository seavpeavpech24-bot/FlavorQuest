import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Recipe } from '@/lib/types';
import FavoriteButton from './favorite-button';
import { Clock } from 'lucide-react';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const imageSrc = typeof recipe.image === 'string' ? recipe.image : recipe.image.imageUrl;
  const imageHint = typeof recipe.image === 'string' ? recipe.title : recipe.image.imageHint;
  const readyIn = recipe.readyInMinutes || (recipe.prepTime && recipe.cookTime ? parseInt(recipe.prepTime) + parseInt(recipe.cookTime) : null);
  
  return (
    <Card className="h-full flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/recipe/${recipe.id}`} className="block">
          <Image
            src={imageSrc}
            alt={recipe.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={imageHint}
          />
        </Link>
        <div className="absolute top-3 right-3">
            <FavoriteButton recipeId={recipe.id} />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex flex-col flex-grow">
        {recipe.category && <Badge variant="secondary" className="w-fit mb-2">{recipe.category}</Badge>}
        <Link href={`/recipe/${recipe.id}`} className="block">
          <CardTitle className="text-lg font-headline font-semibold leading-tight hover:text-primary transition-colors">
            {recipe.title}
          </CardTitle>
        </Link>
        <div className="flex-grow" />
        <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
            {readyIn && (
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{readyIn} mins</span>
              </div>
            )}
            {recipe.servings && <span>{recipe.servings} servings</span>}
        </div>
      </CardContent>
    </Card>
  );
}
