'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { refineRecipeAction } from '@/actions/refine-recipe-action';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, BrainCircuit } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

const formSchema = z.object({
  refinementRequest: z.string().min(10, {
    message: 'Please describe the change you want to make.',
  }),
});

export default function RecipeRefiner({ originalRecipe }: { originalRecipe: string }) {
  const [refinedRecipe, setRefinedRecipe] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      refinementRequest: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setRefinedRecipe(null);

    const result = await refineRecipeAction({
      originalRecipe,
      refinementRequest: values.refinementRequest,
    });

    if (result.success && result.data) {
      setRefinedRecipe(result.data.refinedRecipe);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }
    setIsLoading(false);
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
            <Wand2 className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl font-headline">Refine with AI</CardTitle>
        </div>
        <CardDescription>
          Want to make this recipe vegan, gluten-free, or just different? Let our AI chef help!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="refinementRequest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>How would you like to change it?</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Make this vegetarian' or 'How can I make this in an air fryer?'"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? 'Refining...' : 'Refine Recipe'}
            </Button>
          </form>
        </Form>

        {isLoading && (
            <div className="mt-6 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>
        )}

        {error && (
            <div className="mt-6 text-sm text-destructive bg-destructive/10 p-3 rounded-md">
                {error}
            </div>
        )}

        {refinedRecipe && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
                <BrainCircuit className="h-5 w-5 text-primary" />
                AI-Refined Version
            </h3>
            <pre className="text-sm bg-muted/50 p-4 rounded-md whitespace-pre-wrap font-code text-foreground">
              {refinedRecipe}
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
