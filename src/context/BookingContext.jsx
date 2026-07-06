import { createContext, useContext, useState } from "react"

const BookingContext = createContext(null)

export function BookingProvider({ children }) {
  const [tripPlan, setTripPlan] = useState([]) // array of { type, id, title, price }
  const [confirmations, setConfirmations] = useState([])

  const addToTrip = (item) => {
    setTripPlan((prev) => {
      if (prev.some((p) => p.id === item.id && p.type === item.type)) return prev
      return [...prev, item]
    })
  }

  const removeFromTrip = (id, type) => {
    setTripPlan((prev) => prev.filter((p) => !(p.id === id && p.type === type)))
  }

  const clearTrip = () => setTripPlan([])

  const confirmBooking = (booking) => {
    setConfirmations((prev) => [...prev, booking])
    clearTrip()
  }

  return (
    <BookingContext.Provider
      value={{ tripPlan, addToTrip, removeFromTrip, clearTrip, confirmations, confirmBooking }}
    >
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error("useBooking must be used within BookingProvider")
  return ctx
}
