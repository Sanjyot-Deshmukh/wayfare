import { useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { SlidersHorizontal } from "lucide-react"
import DestinationCard from "../components/DestinationCard"
import { destinations } from "../data/destinations"

const regions = ["All", ...new Set(destinations.map((d) => d.region))]
const allTags = [...new Set(destinations.flatMap((d) => d.tags))]

export default function Destinations() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get("q") || "")
  const [region, setRegion] = useState("All")
  const [maxPrice, setMaxPrice] = useState(130000)
  const [activeTags, setActiveTags] = useState([])
  const [sortBy, setSortBy] = useState("recommended")

  const toggleTag = (tag) => {
    setActiveTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  const filtered = useMemo(() => {
    let list = destinations.filter((d) => {
      const matchesQuery =
        !query ||
        d.name.toLowerCase().includes(query.toLowerCase()) ||
        d.country.toLowerCase().includes(query.toLowerCase())
      const matchesRegion = region === "All" || d.region === region
      const matchesPrice = d.price <= maxPrice
      const matchesTags = activeTags.length === 0 || activeTags.every((t) => d.tags.includes(t))
      return matchesQuery && matchesRegion && matchesPrice && matchesTags
    })

    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price)
    if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating)

    return list
  }, [query, region, maxPrice, activeTags, sortBy])

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-teal">Destinations</span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Find where you're going next
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters sidebar */}
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
          <div className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
            <SlidersHorizontal size={16} className="text-teal" /> Filters
          </div>

          <div className="mt-5">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-charcoal/50">Search</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Destination or country"
              className="mt-1 w-full rounded-lg border border-ink/10 bg-paper px-3 py-2 text-sm focus:border-teal focus:outline-none"
            />
          </div>

          <div className="mt-5">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-charcoal/50">Region</label>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="mt-1 w-full rounded-lg border border-ink/10 bg-paper px-3 py-2 text-sm focus:border-teal focus:outline-none"
            >
              {regions.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="mt-5">
            <label className="flex justify-between font-mono text-[10px] uppercase tracking-widest text-charcoal/50">
              <span>Max price</span>
              <span>₹{maxPrice.toLocaleString("en-IN")}</span>
            </label>
            <input
              type="range"
              min="20000"
              max="130000"
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-2 w-full accent-teal"
            />
          </div>

          <div className="mt-5">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-charcoal/50">Interests</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    activeTags.includes(tag)
                      ? "border-teal bg-teal text-paper"
                      : "border-ink/15 text-charcoal/70 hover:border-teal"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-charcoal/60">{filtered.length} destinations found</p>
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
              No destinations match those filters yet. Try widening your search.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((d) => (
                <DestinationCard key={d.id} destination={d} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
