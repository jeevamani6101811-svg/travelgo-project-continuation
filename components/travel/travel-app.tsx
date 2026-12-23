'use client'

import { useState } from 'react'
import { RouteMap } from './route-map'
import { MODES, type Booking, type Category, type ModeId } from '@/lib/travel-data'
import { SiteHeader } from './site-header'
import { HeroSearch, type SearchQuery } from './hero-search'
import { CategoryGrid } from './category-grid'
import { ModeShowcase } from './mode-showcase'
import { BookingDialog } from './booking-dialog'
import { MyBookings } from './my-bookings'
import { SiteFooter } from './site-footer'

export function TravelApp() {
  const [mode, setMode] = useState<ModeId>('bus')
  const [query, setQuery] = useState<SearchQuery>({ from: '', to: '', date: '' })
  const [selected, setSelected] = useState<Category | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [notice, setNotice] = useState('')

  const activeMode = MODES.find((m) => m.id === mode)!

  function handleSearch(nextMode: ModeId, q: SearchQuery) {
    setMode(nextMode)
    setQuery(q)
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })
  }

  function pickMode(nextMode: ModeId) {
    setMode(nextMode)
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })
  }

  function confirmBooking(booking: Booking) {
    setBookings((prev) => [booking, ...prev])
    setSelected(null)
    setNotice(`Booking ${booking.id} confirmed. A confirmation has been sent to ${booking.email}.`)
  }

  function cancelBooking(id: string) {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)))
    setNotice(`Booking ${id} cancelled. A cancellation notice has been sent.`)
  }

  return (
    <>
      <SiteHeader bookingCount={bookings.filter((b) => b.status === 'confirmed').length} />
      <main>
        <HeroSearch mode={mode} onModeChange={setMode} onSearch={handleSearch} />
        <ModeShowcase onPick={pickMode} />
        <CategoryGrid mode={activeMode} onModeChange={setMode} onSelect={setSelected} />
        <RouteMap />
        <MyBookings bookings={bookings} onCancel={cancelBooking} />
      </main>
      <SiteFooter />

      <BookingDialog
        mode={activeMode}
        category={selected}
        query={query}
        bookings={bookings}
        onClose={() => setSelected(null)}
        onConfirm={confirmBooking}
      />

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-4">
        {notice && (
          <div className="pointer-events-auto flex max-w-md items-start gap-4 glass rounded-2xl px-5 py-4 text-sm leading-relaxed shadow-2xl shadow-primary/30 animate-in fade-in slide-in-from-bottom-4">
            <p>{notice}</p>
            <button onClick={() => setNotice('')} className="font-semibold text-accent" aria-label="Dismiss notification">
              Close
            </button>
          </div>
        )}
      </div>
    </>
  )
}
