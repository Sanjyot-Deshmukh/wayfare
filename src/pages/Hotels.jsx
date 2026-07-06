import { useMemo, useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import HotelCard from "../components/HotelCard"
import { hotels } from "../data/hotels"

export default function Hotels() {
  const [minStars, setMinStars] = useState(0)
  const [maxPrice, setMaxPrice] = useState(22000)
  const [sortBy, setSortBy] = useState("recommended")

  const filtered = useMemo(() => {
    let list = hotels.filter((h) => h.stars >= minStars && h.pricePerNight <= maxPrice)
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.pricePerNight - b.pricePerNight)
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.pricePerNight - a.pricePerNight)
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [minStars, maxPrice, sortBy])

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-teal">Hotels</span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">Places worth waking up in</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
          <div className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
            <SlidersHorizontal size={16} className="text-teal" /> Filters
          </div>

          <div className="mt-5">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-charcoal/50">Minimum rating</label>
            <div className="mt-2 flex gap-2">
              {[0, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  onClick={() => setMinStars(s)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    minStars === s ? "border-teal bg-teal text-paper" : "border-ink/15 text-charcoal/70 hover:border-teal"
                  }`}
                >
                  {s === 0 ? "Any" : `${s}★+`}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <label className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-charcoal/50">
              <span>Max price / night</span>
              <span>₹{maxPrice.toLocaleString("en-IN")}</span>
            </label>
            <input
              type="range"
              min="3000"
              max="22000"
              step="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-2 w-full accent-teal"
            />
          </div>
        </aside>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-charcoal/60">{filtered.length} hotels found</p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm focus:border-teal focus:outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center text-charcoal/60 shadow-sm ring-1 ring-ink/5">
              No hotels match those filters yet.
            </div>
          ) : (
            <div className="grid gap-6">
              {filtered.map((h) => (
                <HotelCard key={h.id} hotel={h} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
