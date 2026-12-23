import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { formatINR, MODES, type ModeId } from '@/lib/travel-data'
import { cn } from '@/lib/utils'
import { ICONS } from './hero-search'

const LAYOUT: Record<ModeId, string> = {
  flight: 'md:col-span-2 md:row-span-2',
  bus: '',
  train: '',
  hotel: 'md:col-span-2',
}

export function ModeShowcase({ onPick }: { onPick: (m: ModeId) => void }) {
  const order: ModeId[] = ['flight', 'bus', 'train', 'hotel']
  return (
    <section id="explore" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 md:px-6">
      <div className="flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">Explore</p>
        <h2 className="text-balance font-heading text-3xl font-extrabold md:text-5xl">
          Four ways to go, <span className="text-gradient">one place to book.</span>
        </h2>
      </div>

      <ul className="mt-10 grid auto-rows-[15rem] gap-4 md:grid-cols-4">
        {order.map((id, i) => {
          const m = MODES.find((x) => x.id === id)!
          const Icon = ICONS[id]
          const from = Math.min(...m.categories.map((c) => c.price))
          return (
            <li
              key={id}
              style={{ animationDelay: `${i * 90}ms` }}
              className={cn('animate-in fade-in slide-in-from-bottom-6 fill-mode-both duration-700', LAYOUT[id])}
            >
              <button
                onClick={() => onPick(id)}
                className="group relative flex size-full flex-col justify-end overflow-hidden rounded-3xl p-5 text-left ring-1 ring-foreground/10 transition-shadow hover:shadow-2xl hover:shadow-primary/25"
              >
                <Image
                  src={m.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
                <span className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" aria-hidden="true" />
                <span className="glass absolute right-4 top-4 flex size-10 items-center justify-center rounded-full transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
                <span className="relative flex flex-col gap-1">
                  <span className="flex items-center gap-2 font-heading text-2xl font-extrabold">
                    <Icon className="size-5 text-accent" aria-hidden="true" />
                    {m.label}
                  </span>
                  <span className="text-pretty text-sm leading-relaxed text-foreground/80">{m.tagline}</span>
                  <span className="mt-1 text-sm font-semibold text-accent">
                    {m.categories.length} classes · from {formatINR(from)}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
