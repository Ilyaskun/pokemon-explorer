


# Pokémon Explorer

A simple web application built with React and Tailwind CSS that allows users to explore Pokémon using the public PokéAPI.

## Features
- Display a list of Pokémon with name and image
- Load more Pokémon using pagination
- Search Pokémon by name
- View detailed Pokémon information (types, abilities, stats)
- Responsive layout for mobile and desktop

## Tech Stack
- React (Vite)
- JavaScript
- Tailwind CSS
- PokéAPI
- React Router

## How to Run the Project
1. Install dependencies:
   ```bash
   npm install
   
2. Start the development server:
    ```bash
    npm run dev

3. Open the app in your browser at:
    ```bash
    http://localhost:5173/

## Design & Technical Decisions

- Used the PokéAPI list endpoint with limit and offset to support loading more Pokémon.

- Pokémon details are fetched separately to retrieve images and additional information.

- React Router is used to navigate between the Pokémon list and the Pokémon details page.

- Tailwind CSS utility classes are used to create a clean and responsive layout without custom CSS.

- The UI is designed to be simple and readable, focusing on functionality rather than heavy styling.

## Project Structure (File Explanations)

This project is kept simple and component-based for readability.

### `src/main.jsx`
- Entry point of the React app.
- Wraps the app with `BrowserRouter` so React Router navigation works.
- Imports global styles from `index.css`.

### `src/App.jsx`
- Main routing file using React Router (`Routes`, `Route`).
- Contains the Home page UI (Pokémon list, search bar, load more).
- Fetches Pokémon list data from PokéAPI using `limit` + `offset`.
- Search is implemented as an exact name search and navigates directly to the Pokémon details route.

### `src/components/SearchBar.jsx`
- Reusable search input component.
- Handles user input and calls `onSearch(name)` when submitted.
- Keeps UI logic (input + button) separate from API logic (which stays in `App.jsx`).

### `src/components/PokemonCard.jsx`
- Displays a single Pokémon card (image + name).
- On click, navigates to `/pokemon/:id` using React Router.
- Keeps card UI consistent and reusable.

### `src/pages/PokemonDetails.jsx`
- Details page for a single Pokémon.
- Uses `useParams()` to read the `id` from the URL.
- Fetches Pokémon details from PokéAPI and displays:
  - types
  - abilities
  - stats
- Styled in a centered “card” layout for readability.

### `src/index.css`
- Tailwind CSS entry file.
- Contains Tailwind directives:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`

### `tailwind.config.js`
- Tailwind configuration.
- Defines which files Tailwind should scan for class names (e.g., `src/**/*.jsx`).

### `postcss.config.js`
- PostCSS configuration used by Tailwind during build/dev.

### `index.html`
- Vite entry HTML file.
- Contains the root `<div id="root"></div>` where React mounts the app.
