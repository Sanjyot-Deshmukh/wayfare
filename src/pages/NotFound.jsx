import { Link } from "react-router-dom"
import { Compass } from "lucide-react"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-5 py-24 text-center">
      <Compass size={40} className="text-teal" />
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink">Off the map</h1>
      <p className="mt-2 text-charcoal/60">This page doesn't exist — maybe the trip planner is where you meant to go.</p>
      <Link to="/" className="mt-6 rounded-full bg-teal px-6 py-3 font-semibold text-paper hover:bg-teal-dark">
        Back to home
      </Link>
    </div>
  )
}
