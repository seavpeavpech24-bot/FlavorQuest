// src/ai/flows/ai-recipe-refinement.ts
'use server';

/**
 * @fileOverview An AI agent for refining recipes based on user requests.
 *
 * - refineRecipe - A function that refines a recipe according to user specifications.
 * - RecipeRefinementInput - The input type for the refineRecipe function, including the original recipe and the refinement request.
 * - RecipeRefinementOutput - The return type for the refineRecipe function, containing the refined recipe.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecipeRefinementInputSchema = z.object({
  originalRecipe: z
    .string()
    .describe('The original recipe that the user wants to refine.'),
  refinementRequest: z
    .string()
    .describe('The user\u0027s request for refining the recipe.'),
});

export type RecipeRefinementInput = z.infer<typeof RecipeRefinementInputSchema>;

const RecipeRefinementOutputSchema = z.object({
  refinedRecipe: z
    .string()
    .describe('The refined recipe, incorporating the user\u0027s request.'),
});

export type RecipeRefinementOutput = z.infer<typeof RecipeRefinementOutputSchema>;

export async function refineRecipe(
  input: RecipeRefinementInput
): Promise<RecipeRefinementOutput> {
  return recipeRefinementFlow(input);
}

const refineRecipePrompt = ai.definePrompt({
  name: 'refineRecipePrompt',
  input: {schema: RecipeRefinementInputSchema},
  output: {schema: RecipeRefinementOutputSchema},
  prompt: `You are a recipe refinement expert. A user will provide you with an original recipe and a request for how to refine it. Your job is to incorporate the request into the recipe, and return the refined recipe.

Original Recipe: {{{originalRecipe}}}

Refinement Request: {{{refinementRequest}}}

Refined Recipe: `,
});

const recipeRefinementFlow = ai.defineFlow(
  {
    name: 'recipeRefinementFlow',
    inputSchema: RecipeRefinementInputSchema,
    outputSchema: RecipeRefinementOutputSchema,
  },
  async input => {
    const {output} = await refineRecipePrompt(input);
    return output!;
  }
);
