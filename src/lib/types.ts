import type { ImagePlaceholder } from './placeholder-images';

export interface Recipe {
  id: number;
  title: string;
  image: string; // Now a URL string
  imageType?: string;
  category?: string;
  servings?: number;
  prepTime?: string;
  cookTime?: string;
  readyInMinutes?: number;
  ingredients?: { name: string; amount: string }[];
  instructions?: string[];
  summary?: string;
}
