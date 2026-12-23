'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowLeftRight, Bus, Clock, Plane, Route, TrainFront } from 'lucide-react'
import { CITIES, distanceKm, estimateTrip } from '@/lib/routes'
import { cn } from '@/lib/utils'

const RouteMapCanvas = dynamic(() => import('./route-map-canvas'), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-foreground/5" />,
})

const TRAVEL_MODES = [
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'train', label: 'Train', icon: TrainFront },
  { id: 'flight', label: 'Flight', icon: Plane },
] as const

export function RouteMap() {
  const [fromId, setFromId] = useState('chennai')
  const [toId, setToId] = useState('bengaluru')
  const from = CITIES.find((c) => c.id === fromId)!
  const to = CITIES.find((c) => c.id === toId)!
  const km = distanceKm(from, to)

  function swap() {
    setFromId(toId)
    setToId(fromId)
  }

  return (
    <section id="routes" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">Route maps</p>
        <h2 className="mt-3 font-heading text-3xl font-extrabold md:text-5xl">
          Plan your <span className="text-gradient">route</span>
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">Pick two cities to see the route, distance and travel time for each mode.</p>

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_20rem]">
          <div className="glass relative h-80 overflow-hidden rounded-3xl md:h-[28rem]">
            <RouteMapCanvas from={from} to={to} />
          </div>

          <div className="glass flex flex-col gap-4 rounded-3xl p-5">
            <div className="flex items-end gap-2">
              <CitySelect label="From" value={fromId} exclude={toId} onChange={setFromId} />
              <button type="button" onClick={swap} aria-label="Swap cities" className="mb-1 rounded-full border border-foreground/15 p-2 hover:border-accent">
                <ArrowLeftRight className="size-4" aria-hidden="true" />
              </button>
              <CitySelect label="To" value={toId} exclude={fromId} onChange={setToId} />
            </div>

            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Route className="size-4 text-accent" aria-hidden="true" />
              Straight-line distance <span className="ml-auto font-heading text-lg font-bold text-foreground">{km} km</span>
            </p>

            <ul className="flex flex-col gap-2">
              {TRAVEL_MODES.map(({ id, label, icon: Icon }) => {
                const trip = estimateTrip(id, km)
                return (
                  <li key={id} className="flex items-center gap-3 rounded-2xl border border-foreground/10 bg-background/40 px-4 py-3">
                    <Icon className="size-5 text-accent" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-semibold">{label}</span>
                      <span className="text-xs text-muted-foreground">{trip.travelKm} km route</span>
                    </div>
                    <span className="ml-auto flex items-center gap-1 text-sm font-semibold">
                      <Clock className="size-3.5 text-muted-foreground" aria-hidden="true" />
                      {trip.duration}
                    </span>
                  </li>
                )
              })}
            </ul>
            <p className="text-xs text-muted-foreground">Times are estimates and exclude stops.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function CitySelect({ label, value, exclude, onChange }: { label: string; value: string; exclude: string; onChange: (v: string) => void }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm font-medium">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn('w-full rounded-xl border border-input bg-background/60 px-3 py-2.5 text-base outline-none focus:border-accent')}
      >
        {CITIES.filter((c) => c.id !== exclude).map((c) => (
          <option key={c.id} value={c.id} className="bg-popover">
            {c.name}
          </option>
        ))}
      </select>
    </label>
  )
}
