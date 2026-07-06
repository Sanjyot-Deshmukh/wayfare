import { Link } from "react-router-dom"
import { Star, ArrowRight } from "lucide-react"
import BoardingSearch from "../components/BoardingSearch"
import DestinationCard from "../components/DestinationCard"
import PackageCard from "../components/PackageCard"
import { destinations } from "../data/destinations"
import { packages } from "../data/packages"
import { reviews } from "../data/reviews"

export default function Home() {
  const featuredDestinations = destinations.slice(0, 3)
  const featuredPackages = packages.slice(0, 2)
  const featuredReviews = reviews.slice(0, 3)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pb-28 pt-20 text-paper">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(44,139,124,0.35), transparent 40%), radial-gradient(circle at 80% 60%, rgba(201,154,59,0.25), transparent 45%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-ochre">Boarding pass to anywhere</span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Trips that feel like <span className="italic text-teal-light">yours</span>, not a template.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-paper/70">
            Search real itineraries, compare hotels side by side, and build a trip plan you can actually
            book — no generic packages, no guesswork.
          </p>
        </div>

        <div className="relative mx-auto mt-10 px-5">
          <BoardingSearch />
        </div>
      </section>

      {/* Featured destinations */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-teal">Destinations</span>
            <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Where travelers are headed</h2>
          </div>
          <Link to="/destinations" className="hidden items-center gap-1 text-sm font-semibold text-teal hover:underline sm:flex">
            View all <ArrowRight size={15} />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDestinations.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>
      </section>

      {/* Featured packages */}
      <section className="bg-white/60 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-teal">Packages</span>
              <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Ready-to-book itineraries</h2>
            </div>
            <Link to="/packages" className="hidden items-center gap-1 text-sm font-semibold text-teal hover:underline sm:flex">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-8 grid gap-6">
            {featuredPackages.map((p) => (
              <PackageCard key={p.id} pkg={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <span className="font-mono text-xs uppercase tracking-widest text-teal">Reviews</span>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">What recent travelers said</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {featuredReviews.map((r) => (
            <div key={r.id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-ink/5">
              <div className="flex gap-0.5 text-ochre">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-ochre text-ochre" />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">"{r.text}"</p>
              <p className="mt-4 font-mono text-xs text-charcoal/50">{r.name} · {r.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-teal py-16 text-paper">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <h2 className="font-display text-3xl font-semibold">Not sure where to start?</h2>
          <p className="mt-3 text-paper/85">
            Build a trip plan piece by piece — pick a destination, add a package, choose your hotel — and
            check out when you're ready.
          </p>
          <Link
            to="/trip-planner"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 font-semibold text-ink transition-transform hover:scale-105"
          >
            Start your trip plan <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
