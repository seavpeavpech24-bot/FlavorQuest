# FlavorQuest

This is a Next.js application that helps you discover, save, and refine recipes using the Spoonacular API and Google's Gemini AI.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You will need to have the following software installed on your machine:
- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (which comes with Node.js)

### Installation

1. **Clone the repository:**
   If you haven't already, clone the project to your local machine.
   ```bash
   git clone <your-repository-url>
   cd <repository-folder>
   ```

2. **Install dependencies:**
   Run the following command to install all the necessary packages.
   ```bash
   npm install
   ```

### Configuration

The application requires API keys for Spoonacular and Google Gemini to function correctly.

1. **Create an environment file:**
   In the root directory of the project, create a new file named `.env`.

2. **Add API Keys:**
   Open the `.env` file and add your API keys as follows. Replace the placeholder text with your actual keys.

   ```
   SPOONACULAR_API_KEY="YOUR_SPOONACULAR_API_KEY"
   GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
   ```
   - You can get a Spoonacular API key from the [Spoonacular API website](https://spoonacular.com/food-api).
   - You can get a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).


## Available Scripts

In the project directory, you can run the following commands:

### `npm run dev`

Runs the app in development mode.
Open [http://localhost:9002](http://localhost:9002) to view it in the browser.

The page will reload if you make edits. You will also see any lint errors in the console.

### `npm run build`

Builds the app for production to the `.next` folder.
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run start`

Starts a Next.js production server. You must run `npm run build` before this.

### `npm run lint`

Runs the linter to check for code quality and style issues.
