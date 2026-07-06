import { Link } from "react-router-dom"
import { Clock, Users, Tag } from "lucide-react"

export default function PackageCard({ pkg }) {
  return (
    <div className="ticket-notch flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink/5 sm:flex-row">
      <div className="h-48 sm:h-auto sm:w-64 shrink-0">
        <img src={pkg.image} alt={pkg.title} loading="lazy" className="h-full w-full object-cover" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-teal">
            <Tag size={12} /> {pkg.category}
          </div>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink">{pkg.title}</h3>
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-charcoal/60">
            <span className="flex items-center gap-1"><Clock size={13} /> {pkg.duration}</span>
            <span className="flex items-center gap-1"><Users size={13} /> {pkg.groupSize}</span>
          </div>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pkg.highlights.slice(0, 3).map((h) => (
              <li key={h} className="rounded-full bg-teal/8 px-3 py-1 text-xs text-teal-dark">{h}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/10 pt-3 sm:border-t-0 sm:border-l sm:pl-4 sm:pt-0">
          <div>
            <span className="block font-mono text-[10px] text-charcoal/50">Per person</span>
            <span className="font-display text-lg font-semibold text-teal">₹{pkg.price.toLocaleString("en-IN")}</span>
          </div>
          <Link
            to={`/packages/${pkg.id}`}
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-teal"
          >
            View details
          </Link>
        </div>
      </div>
    </div>
  )
}
