'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { MAX_SEATS, occupiedSeats, SEAT_LAYOUTS } from '@/lib/seats'
import { SeatPicker } from './seat-picker'
import Image from 'next/image'
import { X } from 'lucide-react'
import { categoryImage, formatINR, type Booking, type Category, type Mode } from '@/lib/travel-data'
import type { SearchQuery } from './hero-search'

type Props = {
  mode: Mode
  category: Category | null
  query: SearchQuery
  bookings: Booking[]
  onClose: () => void
  onConfirm: (b: Booking) => void
}

export function BookingDialog({ mode, category, query, bookings, onClose, onConfirm }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [quantityInput, setQuantity] = useState(1)
  const [date, setDate] = useState(query.date)
  const [seats, setSeats] = useState<string[]>([])
  const [error, setError] = useState('')
  const isHotel = mode.id === 'hotel'
  const layout = SEAT_LAYOUTS[mode.id]
  const quantity = layout ? seats.length : quantityInput

  const booked = useMemo(() => {
    if (!layout || !category || !date) return new Set<string>()
    const taken = occupiedSeats(mode.id, category.id, date)
    for (const b of bookings) {
      if (b.status === 'confirmed' && b.mode === mode.id && b.category === category.name && b.date === date) {
        b.seats?.forEach((s) => taken.add(s))
      }
    }
    return taken
  }, [layout, category, date, mode.id, bookings])

  function toggleSeat(id: string) {
    setSeats((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : prev.length < MAX_SEATS ? [...prev, id] : prev))
  }

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (category && !dialog.open) {
      setQuantity(1)
      setSeats([])
      setDate(query.date)
      setError('')
      dialog.showModal()
    } else if (!category && dialog.open) {
      dialog.close()
    }
  }, [category])

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!category) return
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const from = String(data.get('from') ?? '').trim()
    const to = String(data.get('to') ?? '').trim()

    if (name.length < 2) return setError('Please enter your full name.')
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Please enter a valid email address.')
    if (!isHotel && from.toLowerCase() === to.toLowerCase()) return setError('Origin and destination must be different.')
    if (layout && seats.length === 0) return setError('Please select at least one seat.')
    if (layout && seats.some((s) => booked.has(s))) return setError('One of your seats was just booked. Please pick another.')

    onConfirm({
      id: `TG${Date.now().toString(36).toUpperCase()}`,
      mode: mode.id,
      category: category.name,
      from,
      to: isHotel ? `${to} guest(s)` : to,
      date,
      name,
      email,
      quantity,
      total: category.price * quantity,
      ...(layout && { seats: [...seats].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })) }),
      status: 'confirmed',
    })
  }

  const today = new Date().toISOString().slice(0, 10)
  const qtyLabel = isHotel ? 'Nights' : 'Passengers'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby="booking-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-foreground/12 bg-popover/90 p-0 text-card-foreground shadow-2xl shadow-primary/30 backdrop-blur-xl backdrop:bg-background/70 backdrop:backdrop-blur-sm"
    >
      {category && (
        <form key={category.id} onSubmit={submit} className="flex flex-col gap-5 p-6">
          <div className="relative -mx-6 -mt-6 flex h-32 items-end justify-between gap-4 overflow-hidden px-6 pb-4">
            <Image src={categoryImage(mode.id, category.id)} alt="" fill className="object-cover" sizes="512px" />
            <span className="absolute inset-0 bg-linear-to-t from-popover via-popover/50 to-transparent" aria-hidden="true" />
            <div className="relative">
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">{mode.label}</p>
              <h2 id="booking-title" className="font-heading text-2xl font-extrabold">{category.name}</h2>
            </div>
            <button type="button" onClick={onClose} aria-label="Close booking" className="glass relative self-start mt-4 rounded-full p-2 hover:bg-foreground/15">
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Input label="Full name" name="name" autoComplete="name" />
            <Input label="Email" name="email" type="email" autoComplete="email" />
            <Input label={mode.fromLabel} name="from" defaultValue={query.from} />
            <Input label={mode.toLabel} name="to" defaultValue={query.to} type={isHotel ? 'number' : 'text'} min={1} max={10} />
            <Input
              label={isHotel ? 'Check-in' : 'Travel date'}
              name="date"
              type="date"
              min={today}
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
                setSeats([])
              }}
            />
            <label className="flex flex-col gap-1 text-sm font-medium">
              {qtyLabel}
              <input
                type="number"
                min={1}
                max={9}
                value={quantity}
                readOnly={!!layout}
                aria-describedby={layout ? 'qty-hint' : undefined}
                onChange={(e) => setQuantity(Math.min(9, Math.max(1, Number(e.target.value) || 1)))}
                className="rounded-xl border border-input bg-background/60 px-3 py-2.5 text-base outline-none transition-colors focus:border-accent read-only:opacity-70"
              />
              {layout && (
                <span id="qty-hint" className="text-xs font-normal text-muted-foreground">
                  Set by seats selected
                </span>
              )}
            </label>
          </div>

          {layout &&
            (date ? (
              <SeatPicker layout={layout} booked={booked} selected={seats} onToggle={toggleSeat} />
            ) : (
              <p className="glass rounded-2xl px-4 py-3 text-sm text-muted-foreground">Choose a travel date to see seat availability.</p>
            ))}

          {error && (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}

          <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
            <p>
              <span className="block text-xs text-muted-foreground">
                {formatINR(category.price)} × {quantity} {qtyLabel.toLowerCase()}
              </span>
              <span className="font-heading text-2xl font-extrabold">{formatINR(category.price * quantity)}</span>
            </p>
            <button type="submit" className="rounded-2xl bg-accent px-6 py-3 font-bold text-accent-foreground shadow-lg shadow-accent/30 transition-transform hover:scale-[1.03]">
              Confirm booking
            </button>
          </div>
        </form>
      )}
    </dialog>
  )
}

function Input({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input required className="rounded-xl border border-input bg-background/60 px-3 py-2.5 text-base outline-none transition-colors focus:border-accent" {...rest} />
    </label>
  )
}
