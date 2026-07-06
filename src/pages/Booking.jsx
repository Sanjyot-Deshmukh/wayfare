import { useState } from "react"
import { Navigate, useNavigate } from "react-router-dom"
import { useBooking } from "../context/BookingContext"

export default function Booking() {
  const { tripPlan, confirmBooking } = useBooking()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: "", email: "", phone: "", travelers: 1, date: "", notes: "" })
  const [errors, setErrors] = useState({})

  const total = tripPlan.reduce((sum, item) => sum + item.price, 0) * (Number(form.travelers) || 1)

  if (tripPlan.length === 0) return <Navigate to="/trip-planner" replace />

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = "Full name is required."
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Enter a valid email address."
    if (!/^\d{10}$/.test(form.phone)) errs.phone = "Enter a 10-digit phone number."
    if (!form.date) errs.date = "Choose a travel date."
    if (!form.travelers || form.travelers < 1) errs.travelers = "At least 1 traveler is required."
    return errs
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    confirmBooking({
      ...form,
      items: tripPlan,
      total,
      bookingId: `WF-${Date.now().toString().slice(-8)}`,
    })
    navigate("/confirmation")
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <span className="font-mono text-xs uppercase tracking-widest text-teal">Booking</span>
      <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">Finish your booking</h1>
      <p className="mt-2 text-sm text-charcoal/60">This is a demo checkout — no real payment is processed.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
        <div>
          <label className="block text-sm font-medium text-ink">Full name</label>
          <input
            name="name" value={form.name} onChange={handleChange}
            className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${errors.name ? "border-coral" : "border-ink/10 focus:border-teal"}`}
            placeholder="As per ID"
          />
          {errors.name && <p className="mt-1 text-xs text-coral">{errors.name}</p>}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">Email</label>
            <input
              name="email" value={form.email} onChange={handleChange} type="email"
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${errors.email ? "border-coral" : "border-ink/10 focus:border-teal"}`}
              placeholder="you@email.com"
            />
            {errors.email && <p className="mt-1 text-xs text-coral">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">Phone</label>
            <input
              name="phone" value={form.phone} onChange={handleChange}
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${errors.phone ? "border-coral" : "border-ink/10 focus:border-teal"}`}
              placeholder="10-digit number"
            />
            {errors.phone && <p className="mt-1 text-xs text-coral">{errors.phone}</p>}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-ink">Travel date</label>
            <input
              name="date" value={form.date} onChange={handleChange} type="date"
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${errors.date ? "border-coral" : "border-ink/10 focus:border-teal"}`}
            />
            {errors.date && <p className="mt-1 text-xs text-coral">{errors.date}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-ink">Number of travelers</label>
            <input
              name="travelers" value={form.travelers} onChange={handleChange} type="number" min="1"
              className={`mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none ${errors.travelers ? "border-coral" : "border-ink/10 focus:border-teal"}`}
            />
            {errors.travelers && <p className="mt-1 text-xs text-coral">{errors.travelers}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink">Special requests (optional)</label>
          <textarea
            name="notes" value={form.notes} onChange={handleChange} rows={3}
            className="mt-1 w-full rounded-lg border border-ink/10 px-3 py-2 text-sm focus:border-teal focus:outline-none"
            placeholder="Dietary needs, accessibility, anything else we should know"
          />
        </div>

        <div className="flex items-center justify-between border-t border-dashed border-ink/10 pt-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-charcoal/50">Total</p>
            <p className="font-display text-2xl font-semibold text-teal">₹{total.toLocaleString("en-IN")}</p>
          </div>
          <button type="submit" className="rounded-full bg-teal px-8 py-3 font-semibold text-paper hover:bg-teal-dark">
            Confirm booking
          </button>
        </div>
      </form>
    </div>
  )
}
