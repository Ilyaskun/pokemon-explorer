import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

export default function PokemonDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true)
        setError("")

        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        if (!res.ok) throw new Error("Failed to load Pokémon details")
        const d = await res.json()

        setPokemon({
          id: d.id,
          name: d.name,
          image: d.sprites?.front_default,
          types: d.types.map((t) => t.type.name),
          abilities: d.abilities.map((a) => a.ability.name),
          stats: d.stats.map((s) => ({
            name: s.stat.name,
            value: s.base_stat,
          })),
        })
      } catch (e) {
        setError(e.message || "Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-xl">
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mx-auto max-w-xl">
          <p className="text-red-600">{error}</p>
          <button
            className="mt-4 rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-sm font-semibold text-blue-600 hover:underline"
        >
          ← Back
        </button>

        <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-gray-200">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold capitalize">{pokemon.name}</h1>
              <p className="text-sm text-gray-500">#{pokemon.id}</p>
            </div>
          </div>

          <div className="mt-4 flex justify-center">
            {pokemon.image ? (
              <img
                src={pokemon.image}
                alt={pokemon.name}
                className="h-32 w-32"
              />
            ) : (
              <div className="h-32 w-32 rounded bg-gray-100" />
            )}
          </div>

          <div className="mt-6">
            <p className="font-semibold">Types</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {pokemon.types.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs capitalize text-gray-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="font-semibold">Abilities</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-gray-700">
              {pokemon.abilities.map((a) => (
                <li key={a} className="capitalize">
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <p className="font-semibold">Stats</p>
            <div className="mt-3 space-y-2">
              {pokemon.stats.map((s) => (
                <div key={s.name} className="flex items-center gap-3">
                  <span className="w-28 text-sm capitalize text-gray-700">
                    {s.name.replace("-", " ")}
                  </span>

                  <div className="h-2 flex-1 rounded bg-gray-100">
                    <div
                      className="h-2 rounded bg-gray-300"
                      style={{ width: `${Math.min(s.value, 100)}%` }}
                    />
                  </div>

                  <span className="w-10 text-right text-sm text-gray-700">
                    {s.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
