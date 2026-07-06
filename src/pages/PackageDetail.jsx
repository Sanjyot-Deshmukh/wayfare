import { Navigate, useParams } from "react-router-dom"
import { Check, Plus, Clock, Users } from "lucide-react"
import { packages } from "../data/packages"
import { destinations } from "../data/destinations"
import { useBooking } from "../context/BookingContext"

export default function PackageDetail() {
  const { id } = useParams()
  const pkg = packages.find((p) => p.id === id)
  const { tripPlan, addToTrip } = useBooking()

  if (!pkg) return <Navigate to="/packages" replace />

  const destination = destinations.find((d) => d.id === pkg.destinationId)
  const inTrip = tripPlan.some((t) => t.id === pkg.id && t.type === "package")

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="h-72 overflow-hidden rounded-2xl sm:h-96">
        <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-teal">{pkg.category} Package</span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">{pkg.title}</h1>
          <div className="mt-3 flex flex-wrap gap-5 text-sm text-charcoal/60">
            <span className="flex items-center gap-1"><Clock size={15} /> {pkg.duration}</span>
            <span className="flex items-center gap-1"><Users size={15} /> {pkg.groupSize}</span>
            {destination && <span>📍 {destination.name}, {destination.country}</span>}
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-semibold text-ink">Trip highlights</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 rounded-lg bg-teal/8 px-3 py-2 text-sm text-teal-dark">
                  <Check size={14} /> {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-semibold text-ink">Day-by-day itinerary</h2>
            <div className="mt-4 space-y-3 border-l-2 border-dashed border-teal/40 pl-5">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-teal" />
                  <p className="font-mono text-xs uppercase tracking-widest text-charcoal/50">Day {day.day}</p>
                  <p className="font-semibold text-ink">{day.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-display text-xl font-semibold text-ink">What's included</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {pkg.includes.map((inc) => (
                <li key={inc} className="flex items-center gap-2 text-sm text-charcoal/75">
                  <Check size={14} className="text-teal" /> {inc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5 lg:sticky lg:top-24">
          <p className="font-mono text-xs uppercase tracking-widest text-charcoal/50">Package price</p>
          <p className="font-display text-3xl font-semibold text-teal">₹{pkg.price.toLocaleString("en-IN")}</p>
          <p className="text-xs text-charcoal/50">per person</p>

          <button
            onClick={() => addToTrip({ type: "package", id: pkg.id, title: pkg.title, price: pkg.price })}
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
