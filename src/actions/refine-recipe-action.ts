'use server';

import { refineRecipe as refineRecipeFlow, RecipeRefinementInput, RecipeRefinementOutput } from '@/ai/flows/ai-recipe-refinement';

interface ActionResult {
    success: boolean;
    data?: RecipeRefinementOutput;
    error?: string;
}

export async function refineRecipeAction(input: RecipeRefinementInput): Promise<ActionResult> {
    try {
        const result = await refineRecipeFlow(input);
        return { success: true, data: result };
    } catch (error) {
        console.error('Error during recipe refinement:', error);
        return { success: false, error: 'An unexpected error occurred while refining the recipe. Please try again.' };
    }
}
