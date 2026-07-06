import { useState } from "react"
import { useParams, Link, Navigate } from "react-router-dom"
import { Star, MapPin, Calendar, Plus, Check } from "lucide-react"
import { destinations } from "../data/destinations"
import { packages } from "../data/packages"
import { hotels } from "../data/hotels"
import { reviews } from "../data/reviews"
import { useBooking } from "../context/BookingContext"

export default function DestinationDetail() {
  const { id } = useParams()
  const destination = destinations.find((d) => d.id === id)
  const { tripPlan, addToTrip } = useBooking()
  const [activeImage, setActiveImage] = useState(0)

  if (!destination) return <Navigate to="/destinations" replace />

  const relatedPackages = packages.filter((p) => p.destinationId === id)
  const relatedHotels = hotels.filter((h) => h.destinationId === id)
  const relatedReviews = reviews.filter((r) => r.destinationId === id)
  const inTrip = tripPlan.some((t) => t.id === destination.id && t.type === "destination")

  return (
    <div>
      {/* Gallery */}
      <section className="mx-auto max-w-6xl px-5 pt-8">
        <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
          <div className="h-80 overflow-hidden rounded-2xl md:h-[26rem]">
            <img src={destination.gallery[activeImage]} alt={destination.name} className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-1">
            {destination.gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`h-24 overflow-hidden rounded-xl ring-2 md:h-[8.1rem] ${
                  activeImage === i ? "ring-teal" : "ring-transparent"
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{destination.name}</h1>
                <p className="mt-1 flex items-center gap-1 text-sm text-charcoal/60">
                  <MapPin size={14} /> {destination.country} · {destination.region}
                </p>
              </div>
              <div className="flex items-center gap-1 rounded-full bg-ochre/15 px-3 py-1.5 text-sm font-semibold text-ochre">
                <Star size={14} className="fill-ochre text-ochre" /> {destination.rating}
                <span className="font-normal text-ochre/70">({destination.reviews})</span>
              </div>
            </div>

            <p className="mt-5 leading-relaxed text-charcoal/80">{destination.description}</p>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-teal/8 px-4 py-3 text-sm text-teal-dark">
              <Calendar size={16} /> Best time to visit: <strong>{destination.bestMonths}</strong>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {destination.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-ink/10 px-3 py-1 text-xs text-charcoal/70">{tag}</span>
              ))}
            </div>

            {/* Packages for this destination */}
            {relatedPackages.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-xl font-semibold text-ink">Packages here</h2>
                <div className="mt-4 space-y-3">
                  {relatedPackages.map((p) => (
                    <Link
                      key={p.id}
                      to={`/packages/${p.id}`}
                      className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-ink/5 transition-colors hover:ring-teal"
                    >
                      <div>
                        <p className="font-display font-semibold text-ink">{p.title}</p>
                        <p className="text-xs text-charcoal/60">{p.duration}</p>
                      </div>
                      <span className="font-display font-semibold text-teal">₹{p.price.toLocaleString("en-IN")}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Hotels for this destination */}
            {relatedHotels.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-xl font-semibold text-ink">Where to stay</h2>
                <div className="mt-4 space-y-3">
                  {relatedHotels.map((h) => (
                    <Link
                      key={h.id}
                      to={`/hotels/${h.id}`}
                      className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-ink/5 transition-colors hover:ring-teal"
                    >
                      <div>
                        <p className="font-display font-semibold text-ink">{h.name}</p>
                        <p className="text-xs text-charcoal/60">{"★".repeat(h.stars)}</p>
                      </div>
                      <span className="font-display font-semibold text-teal">₹{h.pricePerNight.toLocaleString("en-IN")}/night</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            {relatedReviews.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-xl font-semibold text-ink">Traveler reviews</h2>
                <div className="mt-4 space-y-4">
                  {relatedReviews.map((r) => (
                    <div key={r.id} className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-ink">{r.name}</p>
                        <div className="flex gap-0.5 text-ochre">
                          {Array.from({ length: r.rating }).map((_, i) => (
                            <Star key={i} size={13} className="fill-ochre text-ochre" />
                          ))}
                        </div>
                      </div>
                      <p className="mt-2 text-sm text-charcoal/75">"{r.text}"</p>
                      <p className="mt-2 font-mono text-xs text-charcoal/45">{r.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sticky booking card */}
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5 lg:sticky lg:top-24">
            <p className="font-mono text-xs uppercase tracking-widest text-charcoal/50">Starting from</p>
            <p className="font-display text-3xl font-semibold text-teal">₹{destination.price.toLocaleString("en-IN")}</p>
            <p className="text-xs text-charcoal/50">per person</p>

            <button
              onClick={() => addToTrip({ type: "destination", id: destination.id, title: destination.name, price: destination.price })}
              disabled={inTrip}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3 font-semibold text-paper transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:bg-charcoal/20"
            >
              {inTrip ? <><Check size={16} /> Added to trip plan</> : <><Plus size={16} /> Add to trip plan</>}
            </button>

            <Link
              to="/trip-planner"
              className="mt-3 block w-full rounded-full border border-ink/15 py-3 text-center font-semibold text-ink transition-colors hover:border-teal hover:text-teal"
            >
              Go to trip planner
            </Link>
          </aside>
        </div>
      </section>
    </div>
  )
}
