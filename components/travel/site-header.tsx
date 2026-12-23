import { Plane, Ticket } from 'lucide-react'

const LINKS = [
  { href: '#search', label: 'Search' },
  { href: '#explore', label: 'Explore' },
  { href: '#categories', label: 'Classes' },
  { href: '#routes', label: 'Routes' },
  { href: '#bookings', label: 'My Bookings' },
  { href: '#about', label: 'About' },
]

export function SiteHeader({ bookingCount }: { bookingCount: number }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-3 py-2.5 shadow-lg shadow-background/40 md:px-4"
        aria-label="Main"
      >
        <a href="#" className="flex items-center gap-2.5 font-heading text-xl font-extrabold">
          <span className="brand-gradient flex size-9 items-center justify-center rounded-xl text-primary-foreground shadow-lg shadow-primary/30 animate-gradient">
            <Plane className="size-5 -rotate-12" aria-hidden="true" />
          </span>
          Travel<span className="text-gradient">Go</span>
        </a>
        <ul className="hidden items-center gap-1 text-sm font-medium md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="flex items-center rounded-lg px-3 py-2 text-foreground/80 transition-colors hover:bg-foreground/8 hover:text-foreground"
              >
                {l.label}
                {l.href === '#bookings' && bookingCount > 0 && (
                  <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-xs font-bold text-accent-foreground">
                    {bookingCount}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#bookings"
          className="brand-gradient flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg shadow-violet/30 animate-gradient transition-transform hover:scale-[1.03]"
        >
          <Ticket className="size-4" aria-hidden="true" />
          <span>Trips{bookingCount > 0 ? ` (${bookingCount})` : ''}</span>
        </a>
      </nav>
    </header>
  )
}
