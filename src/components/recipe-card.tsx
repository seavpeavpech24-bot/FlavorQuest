import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Recipe } from '@/lib/types';
import FavoriteButton from './favorite-button';

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Card className="h-full flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 relative">
        <Link href={`/recipe/${recipe.id}`} className="block">
          <Image
            src={recipe.image.imageUrl}
            alt={recipe.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={recipe.image.imageHint}
          />
        </Link>
        <div className="absolute top-3 right-3">
            <FavoriteButton recipeId={recipe.id} />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex flex-col flex-grow">
        <Badge variant="secondary" className="w-fit mb-2">{recipe.category}</Badge>
        <Link href={`/recipe/${recipe.id}`} className="block">
          <CardTitle className="text-lg font-headline font-semibold leading-tight hover:text-primary transition-colors">
            {recipe.title}
          </CardTitle>
        </Link>
        <div className="flex-grow" />
        <div className="mt-4 flex justify-between items-center text-sm text-muted-foreground">
            <span>{recipe.prepTime} Prep</span>
            <span>{recipe.cookTime} Cook</span>
        </div>
      </CardContent>
    </Card>
  );
}
