'use client';

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/hooks/use-favorites';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export default function FavoriteButton({ recipeId }: { recipeId: number }) {
  const { isFavorite, addFavorite, removeFavorite, isLoaded } = useFavorites();
  const [isFav, setIsFav] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isLoaded) {
      setIsFav(isFavorite(recipeId));
    }
  }, [isLoaded, isFavorite, recipeId]);

  const handleFavoriteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!isLoaded) return;

    if (isFav) {
      removeFavorite(recipeId);
      toast({
        description: 'Removed from favorites.',
      });
    } else {
      addFavorite(recipeId);
      toast({
        description: 'Added to favorites!',
      });
    }
    setIsFav(!isFav);
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="rounded-full bg-white/80 hover:bg-white backdrop-blur-sm transition-colors"
      onClick={handleFavoriteClick}
      aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart
        className={cn(
          'h-5 w-5 text-destructive transition-all',
          isFav ? 'fill-destructive' : 'fill-none'
        )}
      />
    </Button>
  );
}
