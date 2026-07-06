import { useMemo, useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import PackageCard from "../components/PackageCard"
import { packages } from "../data/packages"

const categories = ["All", ...new Set(packages.map((p) => p.category))]

export default function Packages() {
  const [category, setCategory] = useState("All")
  const [maxPrice, setMaxPrice] = useState(130000)
  const [sortBy, setSortBy] = useState("recommended")

  const filtered = useMemo(() => {
    let list = packages.filter(
      (p) => (category === "All" || p.category === category) && p.price <= maxPrice
    )
    if (sortBy === "price-asc") list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === "price-desc") list = [...list].sort((a, b) => b.price - a.price)
    return list
  }, [category, maxPrice, sortBy])

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-teal">Packages</span>
        <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Ready-made trips, built to book
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
          <div className="flex items-center gap-2 font-display text-sm font-semibold text-ink">
            <SlidersHorizontal size={16} className="text-teal" /> Filters
          </div>

          <div className="mt-5">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-charcoal/50">Category</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    category === c ? "border-teal bg-teal text-paper" : "border-ink/15 text-charcoal/70 hover:border-teal"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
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
        </aside>

        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-charcoal/60">{filtered.length} packages found</p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-sm focus:border-teal focus:outline-none"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-white p-10 text-center text-charcoal/60 shadow-sm ring-1 ring-ink/5">
              No packages match those filters yet.
            </div>
          ) : (
            <div className="grid gap-6">
              {filtered.map((p) => (
                <PackageCard key={p.id} pkg={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
