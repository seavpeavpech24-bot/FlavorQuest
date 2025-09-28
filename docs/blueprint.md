# **App Name**: FlavorQuest

## Core Features:

- Recipe Search: Search recipes based on ingredients or keywords using the Spoonacular API or a local data source.
- Category Browsing: Browse recipes by predefined categories (e.g., Breakfast, Lunch, Dessert).
- Recipe Details: Display detailed information for each recipe, including ingredients, instructions, and images.
- Favorite Recipes: Save favorite recipes to local storage for easy access.
- Loading and Error Handling: Display skeleton loaders while fetching data and handle API errors gracefully, informing the user of issues.
- AI-Powered Recipe Refinement: Allow users to enter free form requests for how to alter a recipe. Use an AI tool to incorporate the requested edits into the recipe details.

## Style Guidelines:

- Primary color: Vibrant orange (#FF5722) for buttons and key UI elements, providing a modern and energetic feel.
- Background color: Light gray (#F5F5F5) to maintain a clean and modern look.
- Accent color: Complementary light-orange (#FFB347) to highlight interactive elements.
- Body and headline font: 'PT Sans', a humanist sans-serif that provides a modern and friendly feel. Note: currently only Google Fonts are supported.
- Code Font: 'Source Code Pro' monospace, when displaying changes made by the tool
- Use consistent and modern icons throughout the app, particularly for categories and favorite actions.
- Employ a mobile-first, responsive design using TailwindCSS to ensure optimal viewing experience across devices. Grid-based layouts for recipe listings.
- Subtle hover animations and transitions to enhance user interaction and provide visual feedback.