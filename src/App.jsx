// ===============================
// App.jsx
// - This file controls ROUTES (pages) and the Home page layout + logic.
// - Home page: list, load more, search.
// - Details page: /pokemon/:id (handled by PokemonDetails.jsx)
// ===============================

import { useEffect, useState } from "react"
import { Routes, Route, useNavigate } from "react-router-dom"

// UI components
import PokemonCard from "./components/PokemonCard"
import SearchBar from "./components/SearchBar"

// Page component (details page)
import PokemonDetails from "./pages/PokemonDetails"

// ===============================
// HomePage component
// - This is the main screen ("/").
// - It contains the list of Pokémon, search bar, and load more button.
// ===============================
function HomePage() {
  const navigate = useNavigate()

  // -------------------------------
  // STATE (data stored in memory)
  // -------------------------------

  // Pokémon list shown on the home page
  const [pokemon, setPokemon] = useState([])

  // Current pagination offset (0, 10, 20, ...)
  const [offset, setOffset] = useState(0)

  // Loading + error for the Pokémon list (load + load more)
  const [loadingList, setLoadingList] = useState(false)
  const [errorList, setErrorList] = useState("")

  // Loading + error for searching Pokémon by name
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState("")

  // -------------------------------
  // DATA FETCHING (PokéAPI)
  // -------------------------------

  // Fetch 10 Pokémon using limit + offset
  // Then fetch each Pokémon's details to get an image (sprite).
  const fetchBatch = async (newOffset) => {
    try {
      setLoadingList(true)
      setErrorList("")

      // 1) Fetch list (name + url)
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=10&offset=${newOffset}`
      )
      if (!res.ok) throw new Error("Failed to fetch Pokémon list")
      const data = await res.json()

      // 2) Fetch details for each Pokémon to get image + id
      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const r = await fetch(p.url)
          if (!r.ok) throw new Error("Failed to fetch Pokémon details")
          const d = await r.json()

          return {
            id: d.id,
            name: d.name,
            image: d.sprites?.front_default,
          }
        })
      )

      // 3) React 18 StrictMode can run useEffect twice in dev.
      // If offset is 0, REPLACE the list instead of appending.
      setPokemon((prev) => (newOffset === 0 ? detailed : [...prev, ...detailed]))
      setOffset(newOffset)
    } catch (e) {
      setErrorList(e.message || "Something went wrong")
    } finally {
      setLoadingList(false)
    }
  }

  // Load the first batch when the Home page first appears.
  useEffect(() => {
    fetchBatch(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // When user clicks "Load more", fetch the next 10.
  const handleLoadMore = () => {
    fetchBatch(offset + 10)
  }

  // Search Pokémon by exact name and navigate to details page.
  // Example: "mew" -> goes to /pokemon/151
  const searchPokemon = async (name) => {
    try {
      setSearchLoading(true)
      setSearchError("")

      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      if (!res.ok) throw new Error("Pokémon not found")
      const d = await res.json()

      // Navigate to details page by id
      navigate(`/pokemon/${d.id}`)
    } catch (e) {
      setSearchError(e.message || "Search failed")
    } finally {
      setSearchLoading(false)
    }
  }

  // ===============================
  // UI (RETURN)
  // Think of it as:
  // TOP    = Header (title + load more button)
  // MIDDLE = Search bar + errors
  // BOTTOM = Pokémon grid
  // ===============================
  return (
    // PAGE WRAPPER (background + full height)
    <div className="min-h-screen bg-gray-50">
      {/* CENTERED CONTAINER (keeps content not too wide) */}
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        {/* ========== TOP: HEADER ========== */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Pokémon Explorer
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Browse Pokémon from PokéAPI
            </p>
          </div>

          <button
            type="button"
            onClick={handleLoadMore}
            disabled={loadingList}
            className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:opacity-50"
          >
            {loadingList ? "Loading..." : "Load more"}
          </button>
        </div>

        {/* ========== MIDDLE: SEARCH + ERRORS ========== */}
        <SearchBar onSearch={searchPokemon} loading={searchLoading} />

        {searchError && (
          <p className="mt-2 text-sm text-red-600">{searchError}</p>
        )}

        {errorList && <p className="mt-4 text-sm text-red-600">{errorList}</p>}

        {/* ========== BOTTOM: POKÉMON GRID ========== */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {pokemon.map((p) => (
            <PokemonCard key={p.id} pokemon={p} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ===============================
// App component (Routes)
// - This is the "router map" of the app.
// - "/" shows HomePage
// - "/pokemon/:id" shows PokemonDetails
// ===============================
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/pokemon/:id" element={<PokemonDetails />} />
    </Routes>
  )
}
