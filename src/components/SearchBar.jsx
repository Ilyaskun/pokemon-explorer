import { useState } from "react"

export default function SearchBar({ onSearch, loading }) {
  const [value, setValue] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = value.trim().toLowerCase()
    if (!name) return
    onSearch(name)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search Pokémon by name (e.g. pikachu)"
        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-200"
      />

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Searching..." : "Search"}
      </button>
    </form>
  )
}
