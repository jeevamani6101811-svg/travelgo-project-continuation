'use client'

import { Fragment } from 'react'
import { MAX_SEATS, seatId, type SeatLayout } from '@/lib/seats'
import { cn } from '@/lib/utils'

type Props = {
  layout: SeatLayout
  booked: Set<string>
  selected: string[]
  onToggle: (id: string) => void
}

export function SeatPicker({ layout, booked, selected, onToggle }: Props) {
  const cols = layout.left + layout.right
  const atLimit = selected.length >= MAX_SEATS

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="text-sm font-medium">Select seats</legend>
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <Legend className="border-foreground/25 bg-background/60" label="Available" />
        <Legend className="border-accent bg-accent" label="Selected" />
        <Legend className="border-transparent bg-foreground/15" label="Booked" />
      </div>
      <div className="glass max-h-56 overflow-y-auto rounded-2xl p-3">
        <div
          className="mx-auto grid w-fit gap-1.5"
          style={{ gridTemplateColumns: `repeat(${layout.left}, 2.25rem) 1.25rem repeat(${layout.right}, 2.25rem)` }}
        >
          {Array.from({ length: layout.rows }, (_, r) =>
            Array.from({ length: cols }, (_, c) => {
              const id = seatId(r, c)
              const isBooked = booked.has(id)
              const isSelected = selected.includes(id)
              return (
                <Fragment key={id}>
                  {c === layout.left && <span aria-hidden="true" />}
                  <button
                    type="button"
                    disabled={isBooked || (atLimit && !isSelected)}
                    onClick={() => onToggle(id)}
                    aria-pressed={isSelected}
                    aria-label={`Seat ${id}${isBooked ? ', booked' : ''}`}
                    className={cn(
                      'h-9 rounded-lg border text-xs font-semibold transition-colors',
                      isBooked && 'cursor-not-allowed border-transparent bg-foreground/15 text-muted-foreground/60 line-through',
                      isSelected && 'border-accent bg-accent text-accent-foreground',
                      !isBooked && !isSelected && 'border-foreground/25 bg-background/60 hover:border-accent disabled:opacity-40',
                    )}
                  >
                    {id}
                  </button>
                </Fragment>
              )
            }),
          )}
        </div>
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        {selected.length ? `Selected: ${selected.join(', ')}` : 'Tap a seat to select it.'} You can book up to {MAX_SEATS} seats.
      </p>
    </fieldset>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={cn('size-3.5 rounded border', className)} aria-hidden="true" />
      {label}
    </span>
  )
}
