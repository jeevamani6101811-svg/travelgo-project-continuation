import Image from 'next/image'
import { Check } from 'lucide-react'
import { categoryImage, formatINR, MODES, type Category, type Mode, type ModeId } from '@/lib/travel-data'
import { cn } from '@/lib/utils'
import { ICONS } from './hero-search'

type Props = {
  mode: Mode
  onModeChange: (m: ModeId) => void
  onSelect: (c: Category) => void
}

export function CategoryGrid({ mode, onModeChange, onSelect }: Props) {
  return (
    <section id="categories" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex max-w-xl flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent">{mode.label}</p>
          <h2 className="text-balance font-heading text-3xl font-extrabold md:text-5xl">
            Choose your <span className="text-gradient">class</span>
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {mode.tagline} Prices are starting fares per {mode.unit}.
          </p>
        </div>
        <div role="tablist" aria-label="Browse classes by travel type" className="glass flex gap-1 overflow-x-auto rounded-2xl p-1">
          {MODES.map((m) => {
            const Icon = ICONS[m.id]
            const isActive = m.id === mode.id
            return (
              <button
                key={m.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => onModeChange(m.id)}
                className={cn(
                  'flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all',
                  isActive ? 'bg-foreground text-background' : 'text-foreground/70 hover:bg-foreground/8 hover:text-foreground',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {m.label}
              </button>
            )
          })}
        </div>
      </div>

      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {mode.categories.map((c, i) => (
          <li
            key={`${mode.id}-${c.id}`}
            style={{ animationDelay: `${i * 70}ms` }}
            className="group glass flex flex-col overflow-hidden rounded-3xl animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-500 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-2xl hover:shadow-primary/20"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={categoryImage(mode.id, c.id)}
                alt={`${c.name} ${mode.label.toLowerCase()} class`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
              <span className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent" aria-hidden="true" />
              <p className="glass absolute right-3 top-3 rounded-xl px-3 py-1.5 text-right">
                <span className="block font-heading text-lg font-extrabold leading-tight">{formatINR(c.price)}</span>
                <span className="text-xs text-foreground/70">per {mode.unit}</span>
              </p>
            </div>
            <div className="flex flex-1 flex-col gap-4 p-5 pt-2">
              <h3 className="font-heading text-xl font-bold">{c.name}</h3>
              <p className="leading-relaxed text-muted-foreground">{c.description}</p>
              <ul className="flex flex-wrap gap-2">
                {c.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-1 rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                  >
                    <Check className="size-3" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onSelect(c)}
                className="brand-gradient mt-auto rounded-2xl px-4 py-3 font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all animate-gradient hover:shadow-violet/40"
              >
                Book {c.name}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
