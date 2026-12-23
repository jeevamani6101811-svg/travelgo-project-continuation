'use client'

import Image from 'next/image'
import { BadgeCheck, Bus, Hotel, Plane, Search, ShieldCheck, TrainFront, Undo2 } from 'lucide-react'
import { MODES, type ModeId } from '@/lib/travel-data'
import { cn } from '@/lib/utils'

export type SearchQuery = { from: string; to: string; date: string }

export const ICONS = { bus: Bus, train: TrainFront, flight: Plane, hotel: Hotel }

const PROMISES = [
  { icon: BadgeCheck, label: 'Instant confirmation' },
  { icon: Undo2, label: 'Free cancellation' },
  { icon: ShieldCheck, label: 'Secure checkout' },
]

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
    <section id="search" className="relative flex min-h-svh items-end overflow-hidden pb-12 pt-32 md:items-center md:pb-16">
      <Image src="/images/hero.png" alt="" fill priority className="scale-105 object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-linear-to-br from-background/90 via-primary/40 to-violet/50" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" aria-hidden="true" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 md:px-6">
        <div className="flex max-w-3xl flex-col gap-5 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <p className="glass flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            <span className="size-2 rounded-full bg-accent shadow-[0_0_12px] shadow-accent" aria-hidden="true" />
            Bus · Train · Flight · Hotel
          </p>
          <h1 className="text-balance font-heading text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
            Every journey, <span className="text-gradient">beautifully booked.</span>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-foreground/80">
            Compare classes from sleeper coaches to first-class suites, book in seconds and manage every trip in one place.
          </p>
        </div>

        <div className="glass rounded-3xl p-3 shadow-2xl shadow-primary/20 animate-in fade-in slide-in-from-bottom-8 fill-mode-both delay-150 duration-700 md:p-4">
          <div role="tablist" aria-label="Travel type" className="flex gap-1 overflow-x-auto rounded-2xl bg-background/40 p-1">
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
                    'flex shrink-0 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                    isActive
                      ? 'brand-gradient text-primary-foreground shadow-lg shadow-primary/30 animate-gradient'
                      : 'text-foreground/70 hover:bg-foreground/8 hover:text-foreground',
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
              className="flex items-center justify-center gap-2 rounded-2xl bg-accent px-7 py-4 font-bold text-accent-foreground shadow-lg shadow-accent/30 transition-all hover:scale-[1.02] hover:shadow-accent/50"
            >
              <Search className="size-4" aria-hidden="true" />
              Search {active.label}
            </button>
          </form>
        </div>

        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground/80">
          {PROMISES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="size-4 text-accent" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="flex flex-col gap-1 rounded-2xl border border-foreground/10 bg-background/50 px-4 py-2.5 transition-colors focus-within:border-accent focus-within:bg-background/70">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
      <input
        name={name}
        required
        className="bg-transparent text-base font-semibold outline-none placeholder:font-normal placeholder:text-foreground/40"
        {...rest}
      />
    </label>
  )
}
