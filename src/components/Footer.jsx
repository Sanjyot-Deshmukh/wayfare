import { Compass } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-semibold text-paper">
              <Compass size={20} className="text-ochre" />
              Wayfare
            </div>
            <p className="mt-3 text-sm leading-relaxed">
              Trip plans built around how you actually like to travel — not a generic itinerary.
            </p>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold text-paper">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Destinations</li>
              <li>Packages</li>
              <li>Hotels</li>
              <li>Trip Planner</li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold text-paper">Support</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>Help center</li>
              <li>Cancellation policy</li>
              <li>Travel insurance</li>
              <li>Contact us</li>
            </ul>
          </div>

          <div>
            <h4 className="font-body text-sm font-semibold text-paper">Newsletter</h4>
            <p className="mt-3 text-sm">Fare drops and new itineraries, twice a month at most.</p>
            <div className="mt-3 flex overflow-hidden rounded-full border border-paper/25">
              <input
                type="email"
                placeholder="you@email.com"
                className="w-full bg-transparent px-4 py-2 text-sm text-paper placeholder:text-paper/40 focus:outline-none"
              />
              <button className="bg-ochre px-4 py-2 text-sm font-semibold text-ink">Join</button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-paper/10 pt-6 text-xs sm:flex-row">
          <p>© 2026 Wayfare. Built as a student internship project.</p>
          <p className="font-mono">MADE WITH REACT + TAILWIND</p>
        </div>
      </div>
    </footer>
  )
}
