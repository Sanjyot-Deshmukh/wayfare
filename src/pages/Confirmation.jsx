import { Link, Navigate } from "react-router-dom"
import { CheckCircle2, Compass } from "lucide-react"
import { useBooking } from "../context/BookingContext"

export default function Confirmation() {
  const { confirmations } = useBooking()
  const booking = confirmations[confirmations.length - 1]

  if (!booking) return <Navigate to="/" replace />

  return (
    <div className="mx-auto max-w-2xl px-5 py-16 text-center">
      <CheckCircle2 size={48} className="mx-auto text-teal" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Booking confirmed</h1>
      <p className="mt-2 text-charcoal/60">A confirmation has been sent to {booking.email}.</p>

      <div className="ticket-notch mt-10 overflow-hidden rounded-2xl bg-ink text-left text-paper shadow-xl">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-2 font-display text-lg font-semibold">
            <Compass size={20} className="text-ochre" /> Wayfare
          </div>
          <span className="font-mono text-xs text-paper/60">BOOKING ID</span>
        </div>
        <div className="flex items-center justify-between px-6 pb-4">
          <span className="font-mono text-sm text-paper/70">Traveler</span>
          <span className="font-mono text-sm font-bold">{booking.bookingId}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 px-6 pb-6 font-mono text-sm">
          <div>
            <p className="text-paper/50">NAME</p>
            <p className="font-semibold">{booking.name}</p>
          </div>
          <div>
            <p className="text-paper/50">DATE</p>
            <p className="font-semibold">{booking.date}</p>
          </div>
          <div>
            <p className="text-paper/50">TRAVELERS</p>
            <p className="font-semibold">{booking.travelers}</p>
          </div>
          <div>
            <p className="text-paper/50">TOTAL PAID</p>
            <p className="font-semibold text-ochre">₹{booking.total.toLocaleString("en-IN")}</p>
          </div>
        </div>
        <div className="bg-perforate h-3 w-full" />
        <div className="space-y-1 p-6">
          {booking.items.map((item) => (
            <div key={`${item.type}-${item.id}`} className="flex justify-between font-mono text-xs text-paper/70">
              <span>{item.title}</span>
              <span>₹{item.price.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      </div>

      <Link to="/" className="mt-8 inline-block font-semibold text-teal hover:underline">
        Back to home
      </Link>
    </div>
  )
}
