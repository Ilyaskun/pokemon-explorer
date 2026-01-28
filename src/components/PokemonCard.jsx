import { useNavigate } from "react-router-dom"

export default function PokemonCard({ pokemon }) {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate(`/pokemon/${pokemon.id}`)}
      className="group w-full rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-200"
    >
      <div className="flex items-center justify-center rounded-xl bg-gray-50 p-3">
        {pokemon.image ? (
          <img
            src={pokemon.image}
            alt={pokemon.name}
            className="h-20 w-20 object-contain"
            loading="lazy"
          />
        ) : (
          <div className="h-20 w-20 rounded-lg bg-gray-200" />
        )}
      </div>

      <div className="mt-3">
        <p className="text-center text-sm font-semibold capitalize text-gray-900">
          {pokemon.name}
        </p>
        <p className="mt-1 text-center text-xs text-gray-500 group-hover:text-gray-700">
          View details →
        </p>
      </div>
    </button>
  )
}
