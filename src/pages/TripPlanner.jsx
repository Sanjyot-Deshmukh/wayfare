import { Link } from "react-router-dom"
import { Trash2, ArrowRight, MapPin } from "lucide-react"
import { useBooking } from "../context/BookingContext"

const typeLabel = { destination: "Destination", package: "Package", hotel: "Hotel" }

export default function TripPlanner() {
  const { tripPlan, removeFromTrip } = useBooking()
  const total = tripPlan.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <span className="font-mono text-xs uppercase tracking-widest text-teal">Trip Planner</span>
      <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">Your trip, assembled piece by piece</h1>

      {tripPlan.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-white p-12 text-center shadow-sm ring-1 ring-ink/5">
          <MapPin size={32} className="mx-auto text-teal" />
          <p className="mt-4 font-display text-lg font-semibold text-ink">Your trip plan is empty</p>
          <p className="mt-1 text-sm text-charcoal/60">Add a destination, package, or hotel to start building your trip.</p>
          <Link
            to="/destinations"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 font-semibold text-paper hover:bg-teal-dark"
          >
            Browse destinations <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-3">
            {tripPlan.map((item) => (
              <div key={`${item.type}-${item.id}`} className="ticket-notch flex items-center justify-between rounded-xl bg-white p-4 shadow-sm ring-1 ring-ink/5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-teal">{typeLabel[item.type]}</span>
                  <p className="font-display font-semibold text-ink">{item.title}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-display font-semibold text-teal">₹{item.price.toLocaleString("en-IN")}</span>
                  <button
                    onClick={() => removeFromTrip(item.id, item.type)}
                    className="rounded-full p-2 text-charcoal/40 hover:bg-coral/10 hover:text-coral"
                    aria-label="Remove from trip"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
            <h2 className="font-display text-lg font-semibold text-ink">Summary</h2>
            <div className="mt-4 space-y-2 border-b border-dashed border-ink/10 pb-4 text-sm">
              {tripPlan.map((item) => (
                <div key={`${item.type}-${item.id}-sum`} className="flex justify-between text-charcoal/70">
                  <span>{item.title}</span>
                  <span>₹{item.price.toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between font-display text-lg font-semibold text-ink">
              <span>Total</span>
              <span className="text-teal">₹{total.toLocaleString("en-IN")}</span>
            </div>
            <Link
              to="/booking"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3 font-semibold text-paper hover:bg-teal-dark"
            >
              Proceed to booking <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      )}
    </div>
  )
}
