import { NavLink } from "react-router-dom"
import { Compass, Briefcase } from "lucide-react"
import { useBooking } from "../context/BookingContext"

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/hotels", label: "Hotels" },
  { to: "/trip-planner", label: "Trip Planner" },
]

export default function Navbar() {
  const { tripPlan } = useBooking()

  return (
    <header className="sticky top-0 z-40 bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <NavLink to="/" className="flex items-center gap-2 font-display text-xl font-semibold tracking-tight">
          <Compass size={22} className="text-ochre" strokeWidth={2.2} />
          Wayfare
        </NavLink>

        <nav className="hidden items-center gap-7 font-body text-sm md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `transition-colors hover:text-ochre ${isActive ? "text-ochre font-semibold" : "text-paper/80"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/trip-planner"
          className="relative flex items-center gap-2 rounded-full border border-paper/25 px-4 py-2 text-sm font-medium transition-colors hover:border-ochre hover:text-ochre"
        >
          <Briefcase size={16} />
          <span className="hidden sm:inline">Trip Plan</span>
          {tripPlan.length > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ochre text-xs font-bold text-ink">
              {tripPlan.length}
            </span>
          )}
        </NavLink>
      </div>

      {/* mobile nav */}
      <nav className="flex items-center gap-4 overflow-x-auto border-t border-paper/10 px-5 py-2 font-body text-xs md:hidden">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `whitespace-nowrap pb-1 ${isActive ? "border-b-2 border-ochre text-ochre font-semibold" : "text-paper/70"}`
            }
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
