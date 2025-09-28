import type { Recipe } from './types';

const API_KEY = process.env.SPOONACULAR_API_KEY;
const BASE_URL = 'https://api.spoonacular.com';

if (!API_KEY) {
  throw new Error('Spoonacular API key is missing. Please add it to your .env file.');
}

// Helper function to handle API requests
async function fetchSpoonacular<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  url.searchParams.append('apiKey', API_KEY);
  for (const key in params) {
    url.searchParams.append(key, params[key]);
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Spoonacular API error: ${errorData.message || response.statusText}`);
  }

  return response.json();
}

// Spoonacular types
interface SpoonacularRecipeSearchResult {
  id: number;
  title: string;
  image: string;
  imageType: string;
}

interface SpoonacularRecipeInfo extends SpoonacularRecipeSearchResult {
    servings: number;
    readyInMinutes: number;
    summary: string;
    dishTypes: string[];
    // There are many more fields, but we'll keep it simple
}

// Mapper function
function mapToRecipe(spoonacularRecipe: SpoonacularRecipeSearchResult | SpoonacularRecipeInfo): Recipe {
  return {
    id: spoonacularRecipe.id,
    title: spoonacularRecipe.title,
    image: spoonacularRecipe.image,
    imageType: spoonacularRecipe.imageType,
    category: 'dishTypes' in spoonacularRecipe && spoonacularRecipe.dishTypes.length > 0 ? spoonacularRecipe.dishTypes[0] : 'General',
    servings: 'servings' in spoonacularRecipe ? spoonacularRecipe.servings : undefined,
    readyInMinutes: 'readyInMinutes' in spoonacularRecipe ? spoonacularRecipe.readyInMinutes : undefined,
    summary: 'summary' in spoonacularRecipe ? spoonacularRecipe.summary : undefined,
  };
}


export async function searchRecipes(query: string, type?: string, number: number = 20): Promise<Recipe[]> {
    const params: Record<string, string> = {
        query,
        number: number.toString(),
    };
    if (type) {
        params.type = type;
    }
  
    const data = await fetchSpoonacular<{ results: SpoonacularRecipeSearchResult[] }>('/recipes/complexSearch', params);
    
    return data.results.map(mapToRecipe);
}

export async function getRandomRecipes(number: number = 20): Promise<Recipe[]> {
    const data = await fetchSpoonacular<{ recipes: SpoonacularRecipeInfo[] }>('/recipes/random', {
        number: number.toString(),
    });
    return data.recipes.map(mapToRecipe);
}

export async function getRecipeInformation(id: number): Promise<Recipe | null> {
    try {
        const data = await fetchSpoonacular<SpoonacularRecipeInfo>(`/recipes/${id}/information`);
        return mapToRecipe(data);
    } catch (error) {
        console.error(`Failed to fetch recipe info for id ${id}:`, error);
        return null;
    }
}
