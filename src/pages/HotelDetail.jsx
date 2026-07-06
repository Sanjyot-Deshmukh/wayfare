import { Navigate, useParams } from "react-router-dom"
import { Check, Plus, Star } from "lucide-react"
import { hotels } from "../data/hotels"
import { destinations } from "../data/destinations"
import { useBooking } from "../context/BookingContext"

export default function HotelDetail() {
  const { id } = useParams()
  const hotel = hotels.find((h) => h.id === id)
  const { tripPlan, addToTrip } = useBooking()

  if (!hotel) return <Navigate to="/hotels" replace />

  const destination = destinations.find((d) => d.id === hotel.destinationId)
  const inTrip = tripPlan.some((t) => t.id === hotel.id && t.type === "hotel")

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="h-72 overflow-hidden rounded-2xl sm:h-96">
        <img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover" />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          {destination && <span className="font-mono text-xs uppercase tracking-widest text-teal">{destination.name}, {destination.country}</span>}
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">{hotel.name}</h1>
          <div className="mt-2 flex items-center gap-3 text-sm text-charcoal/60">
            <span>{"★".repeat(hotel.stars)}</span>
            <span className="flex items-center gap-1"><Star size={14} className="fill-ochre text-ochre" /> {hotel.rating} ({hotel.reviews} reviews)</span>
          </div>
          <p className="mt-5 leading-relaxed text-charcoal/80">{hotel.description}</p>

          <div className="mt-8">
            <h2 className="font-display text-xl font-semibold text-ink">Amenities</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {hotel.amenities.map((a) => (
                <li key={a} className="flex items-center gap-2 text-sm text-charcoal/75">
                  <Check size={14} className="text-teal" /> {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5 lg:sticky lg:top-24">
          <p className="font-mono text-xs uppercase tracking-widest text-charcoal/50">Per night</p>
          <p className="font-display text-3xl font-semibold text-teal">₹{hotel.pricePerNight.toLocaleString("en-IN")}</p>

          <button
            onClick={() => addToTrip({ type: "hotel", id: hotel.id, title: hotel.name, price: hotel.pricePerNight })}
            disabled={inTrip}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3 font-semibold text-paper transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:bg-charcoal/20"
          >
            {inTrip ? <><Check size={16} /> Added to trip plan</> : <><Plus size={16} /> Add to trip plan</>}
          </button>
        </aside>
      </div>
    </div>
  )
}
