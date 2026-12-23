'use client'

import Image from 'next/image'
import { Bus, Hotel, Plane, Search, TrainFront } from 'lucide-react'
import { MODES, type ModeId } from '@/lib/travel-data'
import { cn } from '@/lib/utils'

export type SearchQuery = { from: string; to: string; date: string }

const ICONS = { bus: Bus, train: TrainFront, flight: Plane, hotel: Hotel }

type Props = {
  mode: ModeId
  onModeChange: (m: ModeId) => void
  onSearch: (m: ModeId, q: SearchQuery) => void
}

export function HeroSearch({ mode, onModeChange, onSearch }: Props) {
  const active = MODES.find((m) => m.id === mode)!
  const today = new Date().toISOString().slice(0, 10)

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    onSearch(mode, {
      from: String(data.get('from') ?? '').trim(),
      to: String(data.get('to') ?? '').trim(),
      date: String(data.get('date') ?? ''),
    })
  }

  return (
    <section id="search" className="relative flex min-h-[88svh] items-end pb-12 pt-32 md:items-center md:pb-0">
      <Image src="/images/hero.png" alt="" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-foreground/55" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="flex max-w-2xl flex-col gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">Bus · Train · Flight · Hotel</p>
          <h1 className="text-balance font-heading text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
            One ticket counter for every journey.
          </h1>
          <p className="text-pretty text-lg leading-relaxed text-primary-foreground/85">
            Compare classes, book in seconds and manage or cancel trips from one place.
          </p>
        </div>

        <div className="rounded-2xl bg-card p-3 shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-700 md:p-4">
          <div role="tablist" aria-label="Travel type" className="flex gap-1 overflow-x-auto">
            {MODES.map((m) => {
              const Icon = ICONS[m.id]
              const isActive = m.id === mode
              return (
                <button
                  key={m.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onModeChange(m.id)}
                  className={cn(
                    'flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors',
                    isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted',
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {m.label}
                </button>
              )
            })}
          </div>

          <form key={mode} onSubmit={submit} className="mt-3 grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
            <Field label={active.fromLabel} name="from" placeholder={mode === 'hotel' ? 'Goa' : 'Chennai'} />
            {mode === 'hotel' ? (
              <Field label={active.toLabel} name="to" type="number" placeholder="2" min={1} max={10} />
            ) : (
              <Field label={active.toLabel} name="to" placeholder="Bengaluru" />
            )}
            <Field label={mode === 'hotel' ? 'Check-in' : 'Travel date'} name="date" type="date" min={today} />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-accent-foreground transition-transform hover:scale-[1.02] md:self-end"
            >
              <Search className="size-4" aria-hidden="true" />
              Search {active.label}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1 rounded-xl border border-border px-4 py-2 focus-within:border-primary">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <input name={name} required className="bg-transparent text-base font-semibold outline-none placeholder:font-normal" {...rest} />
    </label>
  )
}
