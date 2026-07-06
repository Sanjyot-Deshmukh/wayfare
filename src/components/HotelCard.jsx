import { Link } from "react-router-dom"
import { Star, Wifi } from "lucide-react"

export default function HotelCard({ hotel }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 sm:flex-row">
      <div className="h-48 sm:h-auto sm:w-56 shrink-0">
        <img src={hotel.image} alt={hotel.name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-ink">{hotel.name}</h3>
            <div className="flex items-center gap-1 rounded-full bg-ochre/15 px-2 py-1 text-xs font-semibold text-ochre">
              <Star size={12} className="fill-ochre text-ochre" /> {hotel.rating}
            </div>
          </div>
          <div className="mt-1 font-mono text-xs text-charcoal/50">
            {"★".repeat(hotel.stars)} · {hotel.reviews} reviews
          </div>
          <p className="mt-2 text-sm text-charcoal/70">{hotel.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {hotel.amenities.slice(0, 3).map((a) => (
              <span key={a} className="flex items-center gap-1 rounded-full bg-teal/8 px-3 py-1 text-xs text-teal-dark">
                <Wifi size={11} /> {a}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/10 pt-3">
          <div>
            <span className="block font-mono text-[10px] text-charcoal/50">Per night</span>
            <span className="font-display text-lg font-semibold text-teal">₹{hotel.pricePerNight.toLocaleString("en-IN")}</span>
          </div>
          <Link
            to={`/hotels/${hotel.id}`}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-teal"
          >
            View hotel
          </Link>
        </div>
      </div>
    </div>
  )
}
