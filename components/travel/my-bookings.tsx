import { formatINR, MODES, type Booking } from '@/lib/travel-data'
import { cn } from '@/lib/utils'

export function MyBookings({ bookings, onCancel }: { bookings: Booking[]; onCancel: (id: string) => void }) {
  return (
    <section id="bookings" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">Your trips</p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-5xl">
          My <span className="text-gradient">Bookings</span>
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">View confirmed trips and cancel anytime before departure.</p>

        {bookings.length === 0 ? (
          <p className="glass mt-8 rounded-3xl border-dashed px-6 py-12 text-center text-muted-foreground">
            No bookings yet. Pick a class above to make your first booking.
          </p>
        ) : (
          <ul className="mt-8 flex flex-col gap-3">
            {bookings.map((b) => {
              const mode = MODES.find((m) => m.id === b.mode)!
              const cancelled = b.status === 'cancelled'
              return (
                <li key={b.id} className={cn('glass flex flex-col gap-4 rounded-3xl p-5 animate-in fade-in slide-in-from-bottom-4 md:flex-row md:items-center md:justify-between', cancelled && 'opacity-60')}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-muted-foreground">{b.id}</span>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          cancelled ? 'bg-destructive/10 text-destructive' : 'bg-accent text-accent-foreground',
                        )}
                      >
                        {cancelled ? 'Cancelled' : 'Confirmed'}
                      </span>
                    </div>
                    <p className="font-heading text-lg font-bold">
                      {mode.label} · {b.category}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {b.from} → {b.to} · {b.date} · {b.quantity} {mode.unit}(s) · {b.name}
                    </p>
                    {b.seats && b.seats.length > 0 && <p className="text-sm text-muted-foreground">Seats: {b.seats.join(', ')}</p>}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-heading text-xl font-extrabold">{formatINR(b.total)}</span>
                    {!cancelled && (
                      <button
                        onClick={() => onCancel(b.id)}
                        className="rounded-xl border border-destructive px-4 py-2 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/10"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
