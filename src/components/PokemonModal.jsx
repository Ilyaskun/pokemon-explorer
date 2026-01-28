export default function PokemonModal({
  selected,
  loading,
  error,
  onClose,
}) {
  if (!selected) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl bg-white p-5 shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold capitalize">{selected.name}</h2>
            <p className="text-sm text-gray-600">#{selected.id}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-sm font-semibold hover:bg-gray-100"
          >
            Close
          </button>
        </div>

        {loading && <p className="mt-4">Loading details...</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}

        {!loading && !error && (
          <div className="mt-4">
            <div className="flex items-center justify-center">
              {selected.image ? (
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="h-28 w-28"
                />
              ) : (
                <div className="h-28 w-28 rounded bg-gray-100" />
              )}
            </div>

            <div className="mt-4">
              <p className="font-semibold">Types</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {selected.types.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-gray-100 px-2 py-1 text-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="font-semibold">Abilities</p>
              <ul className="mt-2 list-disc pl-5 text-sm text-gray-700">
                {selected.abilities.map((a) => (
                  <li key={a} className="capitalize">
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <p className="font-semibold">Stats</p>
              <div className="mt-2 space-y-2">
                {selected.stats.map((s) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <span className="w-24 text-sm capitalize text-gray-700">
                      {s.name}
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
        )}
      </div>
    </div>
  )
}
