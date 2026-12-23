import { formatINR, MODES, type Booking } from '@/lib/travel-data'
import { cn } from '@/lib/utils'

export function MyBookings({ bookings, onCancel }: { bookings: Booking[]; onCancel: (id: string) => void }) {
  return (
    <section id="bookings" className="scroll-mt-6 bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <h2 className="font-heading text-3xl font-extrabold md:text-4xl">My Bookings</h2>
        <p className="mt-2 leading-relaxed text-muted-foreground">View confirmed trips and cancel anytime before departure.</p>

        {bookings.length === 0 ? (
          <p className="mt-8 rounded-2xl border border-dashed border-border bg-card px-6 py-10 text-center text-muted-foreground">
            No bookings yet. Pick a class above to make your first booking.
          </p>
        ) : (
          <ul className="mt-8 flex flex-col gap-3">
            {bookings.map((b) => {
              const mode = MODES.find((m) => m.id === b.mode)!
              const cancelled = b.status === 'cancelled'
              return (
                <li key={b.id} className={cn('flex flex-col gap-4 rounded-2xl bg-card p-5 md:flex-row md:items-center md:justify-between', cancelled && 'opacity-60')}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-muted-foreground">{b.id}</span>
                      <span
                        className={cn(
                          'rounded-full px-2.5 py-0.5 text-xs font-semibold',
                          cancelled ? 'bg-destructive/10 text-destructive' : 'bg-primary text-primary-foreground',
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
