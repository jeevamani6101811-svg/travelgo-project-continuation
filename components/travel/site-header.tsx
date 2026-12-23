import { Plane } from 'lucide-react'

const LINKS = [
  { href: '#search', label: 'Search' },
  { href: '#categories', label: 'Categories' },
  { href: '#bookings', label: 'My Bookings' },
  { href: '#about', label: 'About' },
]

export function SiteHeader({ bookingCount }: { bookingCount: number }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 md:px-6" aria-label="Main">
        <a href="#" className="flex items-center gap-2 font-heading text-xl font-extrabold text-primary-foreground">
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Plane className="size-5" aria-hidden="true" />
          </span>
          TravelGo
        </a>
        <ul className="hidden items-center gap-8 text-sm font-medium text-primary-foreground/90 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-accent">
                {l.label}
                {l.href === '#bookings' && bookingCount > 0 && (
                  <span className="ml-1.5 rounded-full bg-accent px-1.5 py-0.5 text-xs text-accent-foreground">{bookingCount}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#bookings"
          className="rounded-full border border-primary-foreground/40 px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground hover:text-primary md:hidden"
        >
          Bookings{bookingCount > 0 ? ` (${bookingCount})` : ''}
        </a>
      </nav>
    </header>
  )
}
