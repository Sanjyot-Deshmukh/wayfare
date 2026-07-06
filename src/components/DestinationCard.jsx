import { Link } from "react-router-dom"
import { Star, MapPin } from "lucide-react"

export default function DestinationCard({ destination }) {
  return (
    <Link
      to={`/destinations/${destination.id}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* stamp corner */}
        <div className="absolute right-3 top-3 rotate-6 rounded-md border-2 border-paper/80 bg-ink/70 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-paper backdrop-blur-sm">
          {destination.region}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-semibold text-ink">{destination.name}</h3>
            <p className="flex items-center gap-1 text-xs text-charcoal/60">
              <MapPin size={12} /> {destination.country}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-ochre/15 px-2 py-1 text-xs font-semibold text-ochre">
            <Star size={12} className="fill-ochre text-ochre" />
            {destination.rating}
          </div>
        </div>
        <p className="mt-2 text-sm text-charcoal/70">{destination.tagline}</p>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/10 pt-3">
          <span className="font-mono text-xs text-charcoal/50">From</span>
          <span className="font-display text-lg font-semibold text-teal">
            ₹{destination.price.toLocaleString("en-IN")}
          </span>
        </div>
      </div>
    </Link>
  )
}
