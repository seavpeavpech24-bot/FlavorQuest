import type { ImagePlaceholder } from './placeholder-images';

export interface Recipe {
  id: number;
  title: string;
  image: ImagePlaceholder;
  category: string;
  servings: number;
  prepTime: string;
  cookTime: string;
  ingredients: { name: string; amount: string }[];
  instructions: string[];
}
