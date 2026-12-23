export function SiteFooter() {
  return (
    <footer id="about" className="relative mt-10 border-t border-foreground/10 bg-card/40 backdrop-blur-xl">
      <div className="brand-gradient absolute inset-x-0 top-0 h-px animate-gradient" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-3 md:px-6">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-2xl font-extrabold">
            Travel<span className="text-gradient">Go</span>
          </p>
          <p className="leading-relaxed text-muted-foreground">
            An all-in-one platform to book buses, trains, flights and hotels — built for scale on AWS.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Book</p>
          {['Buses', 'Trains', 'Flights', 'Hotels'].map((l) => (
            <a key={l} href="#explore" className="w-fit text-muted-foreground transition-colors hover:text-accent">{l}</a>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold">Contact</p>
          <a href="mailto:support@travelgo.example" className="w-fit text-muted-foreground transition-colors hover:text-accent">support@travelgo.example</a>
          <p className="text-muted-foreground">24×7 helpline: 1800-000-0000</p>
        </div>
      </div>
      <p className="border-t border-foreground/10 py-6 text-center text-sm text-muted-foreground">© 2026 TravelGo. All rights reserved.</p>
    </footer>
  )
}
