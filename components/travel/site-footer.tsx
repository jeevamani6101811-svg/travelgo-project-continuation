export function SiteFooter() {
  return (
    <footer id="about" className="bg-foreground text-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-2xl font-extrabold">TravelGo</p>
          <p className="leading-relaxed text-background/70">
            An all-in-one platform to book buses, trains, flights and hotels — built for scale on AWS.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Book</p>
          {['Buses', 'Trains', 'Flights', 'Hotels'].map((l) => (
            <a key={l} href="#search" className="text-background/70 hover:text-accent">{l}</a>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Contact</p>
          <a href="mailto:support@travelgo.example" className="text-background/70 hover:text-accent">support@travelgo.example</a>
          <p className="text-background/70">24×7 helpline: 1800-000-0000</p>
        </div>
      </div>
      <p className="border-t border-background/10 py-6 text-center text-sm text-background/60">© 2026 TravelGo. All rights reserved.</p>
    </footer>
  )
}
