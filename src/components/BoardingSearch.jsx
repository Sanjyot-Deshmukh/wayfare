import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Search, MapPin, Calendar, Users } from "lucide-react"

export default function BoardingSearch({ compact = false }) {
  const navigate = useNavigate()
  const [destination, setDestination] = useState("")
  const [month, setMonth] = useState("")
  const [travelers, setTravelers] = useState("2")

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (destination) params.set("q", destination)
    if (month) params.set("month", month)
    if (travelers) params.set("travelers", travelers)
    navigate(`/destinations?${params.toString()}`)
  }

  return (
    <form
      onSubmit={handleSearch}
      className={`ticket-notch mx-auto flex w-full flex-col overflow-hidden rounded-2xl bg-paper shadow-2xl shadow-ink/30 sm:flex-row ${
        compact ? "max-w-3xl" : "max-w-4xl"
      }`}
    >
      <div className="flex flex-1 flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-0">
        <div className="flex flex-1 items-center gap-3 sm:border-r sm:border-dashed sm:border-ink/20 sm:pr-4">
          <MapPin size={18} className="shrink-0 text-teal" />
          <div className="w-full">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-ink/50">Destination</label>
            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Where to?"
              className="w-full bg-transparent font-body text-sm font-medium text-ink placeholder:text-ink/40 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-1 items-center gap-3 sm:border-r sm:border-dashed sm:border-ink/20 sm:px-4">
          <Calendar size={18} className="shrink-0 text-teal" />
          <div className="w-full">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-ink/50">Travel month</label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full bg-transparent font-body text-sm font-medium text-ink focus:outline-none"
            >
              <option value="">Anytime</option>
              {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-1 items-center gap-3 sm:pl-4">
          <Users size={18} className="shrink-0 text-teal" />
          <div className="w-full">
            <label className="block font-mono text-[10px] uppercase tracking-widest text-ink/50">Travelers</label>
            <select
              value={travelers}
              onChange={(e) => setTravelers(e.target.value)}
              className="w-full bg-transparent font-body text-sm font-medium text-ink focus:outline-none"
            >
              {[1,2,3,4,5,6].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "traveler" : "travelers"}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 bg-teal px-8 py-5 font-body text-sm font-semibold text-paper transition-colors hover:bg-teal-dark sm:w-48"
      >
        <Search size={16} />
        Search
      </button>
    </form>
  )
}
