import Image from 'next/image'
import { Check } from 'lucide-react'
import { formatINR, type Category, type Mode } from '@/lib/travel-data'

export function CategoryGrid({ mode, onSelect }: { mode: Mode; onSelect: (c: Category) => void }) {
  return (
    <section id="categories" className="mx-auto max-w-6xl scroll-mt-6 px-4 py-20 md:px-6">
      <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-end">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image key={mode.id} src={mode.image} alt={`${mode.label} on TravelGo`} fill className="object-cover animate-in fade-in duration-500" sizes="(min-width: 768px) 40vw, 100vw" />
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">{mode.label}</p>
          <h2 className="text-balance font-heading text-3xl font-extrabold md:text-4xl">Choose your class</h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{mode.tagline} Prices are starting fares per {mode.unit}.</p>
        </div>
      </div>

      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mode.categories.map((c, i) => (
          <li
            key={`${mode.id}-${c.id}`}
            style={{ animationDelay: `${i * 60}ms` }}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 animate-in fade-in slide-in-from-bottom-4 fill-mode-both transition-shadow hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-heading text-xl font-bold">{c.name}</h3>
              <p className="text-right">
                <span className="block font-heading text-xl font-extrabold text-primary">{formatINR(c.price)}</span>
                <span className="text-xs text-muted-foreground">per {mode.unit}</span>
              </p>
            </div>
            <p className="leading-relaxed text-muted-foreground">{c.description}</p>
            <ul className="flex flex-wrap gap-2">
              {c.features.map((f) => (
                <li key={f} className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                  <Check className="size-3" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => onSelect(c)}
              className="mt-auto rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Book {c.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
