export type ModeId = 'bus' | 'train' | 'flight' | 'hotel'

export type Category = {
  id: string
  name: string
  description: string
  price: number
  features: string[]
}

export type Mode = {
  id: ModeId
  label: string
  image: string
  tagline: string
  unit: string
  fromLabel: string
  toLabel: string
  categories: Category[]
}

export type Booking = {
  id: string
  mode: ModeId
  category: string
  from: string
  to: string
  date: string
  name: string
  email: string
  quantity: number
  total: number
  seats?: string[]
  status: 'confirmed' | 'cancelled'
}

export const MODES: Mode[] = [
  {
    id: 'bus',
    label: 'Buses',
    image: '/images/bus.png',
    tagline: 'Intercity coaches from ordinary seaters to luxury sleepers.',
    unit: 'seat',
    fromLabel: 'From',
    toLabel: 'To',
    categories: [
      { id: 'ordinary', name: 'Ordinary', description: 'Affordable non-AC seater for short hops.', price: 250, features: ['Seater', 'Frequent stops'] },
      { id: 'express', name: 'Express', description: 'Fewer stops, faster arrival times.', price: 400, features: ['Limited stops', 'Push-back seats'] },
      { id: 'deluxe', name: 'Deluxe', description: 'Comfortable reclining seats with extra legroom.', price: 650, features: ['Recliner', 'Charging point'] },
      { id: 'ac-sleeper', name: 'AC Sleeper', description: 'Full-length berths for overnight journeys.', price: 1100, features: ['Berth', 'Blanket', 'AC'] },
      { id: 'volvo', name: 'Volvo', description: 'Multi-axle AC coach with smooth suspension.', price: 1400, features: ['Multi-axle', 'Wi-Fi', 'AC'] },
      { id: 'luxury', name: 'Luxury Coach', description: 'Premium cabins, onboard snacks and entertainment.', price: 2200, features: ['Personal screen', 'Snacks', 'Washroom'] },
    ],
  },
  {
    id: 'train',
    label: 'Trains',
    image: '/images/train.png',
    tagline: 'Every class from General to Vande Bharat.',
    unit: 'passenger',
    fromLabel: 'From station',
    toLabel: 'To station',
    categories: [
      { id: 'general', name: 'General', description: 'Unreserved seating at the lowest fare.', price: 120, features: ['Unreserved'] },
      { id: 'sleeper', name: 'Sleeper', description: 'Reserved non-AC berths for long routes.', price: 450, features: ['Berth', 'Reserved'] },
      { id: '3a', name: 'AC 3 Tier', description: 'Air-conditioned berths in six-berth bays.', price: 1150, features: ['AC', 'Bedding'] },
      { id: '2a', name: 'AC 2 Tier', description: 'Roomier AC berths with privacy curtains.', price: 1650, features: ['AC', 'Curtains', 'Bedding'] },
      { id: '1a', name: 'AC First Class', description: 'Lockable private cabins for two or four.', price: 2900, features: ['Private cabin', 'Meals'] },
      { id: 'vande-bharat', name: 'Vande Bharat', description: 'Semi high-speed chair car with onboard catering.', price: 1800, features: ['High speed', 'Meals', 'Wi-Fi'] },
    ],
  },
  {
    id: 'flight',
    label: 'Flights',
    image: '/images/flight.png',
    tagline: 'Domestic and international cabins for every budget.',
    unit: 'traveller',
    fromLabel: 'From city',
    toLabel: 'To city',
    categories: [
      { id: 'economy', name: 'Economy', description: 'Great value fares with cabin baggage.', price: 4500, features: ['7kg cabin', '15kg check-in'] },
      { id: 'premium', name: 'Premium Economy', description: 'Extra legroom and priority boarding.', price: 8200, features: ['Extra legroom', 'Priority boarding'] },
      { id: 'business', name: 'Business Class', description: 'Lie-flat seats, lounge access and fine dining.', price: 22000, features: ['Lounge', 'Lie-flat', 'Gourmet meals'] },
      { id: 'first', name: 'First Class', description: 'Private suites with chauffeur and concierge.', price: 54000, features: ['Private suite', 'Chauffeur', 'Concierge'] },
    ],
  },
  {
    id: 'hotel',
    label: 'Hotels',
    image: '/images/hotel.png',
    tagline: 'Stays from cosy budget rooms to beachfront resorts.',
    unit: 'night',
    fromLabel: 'City or area',
    toLabel: 'Guests',
    categories: [
      { id: 'budget', name: 'Budget Hotel', description: 'Clean, simple rooms near transit hubs.', price: 1200, features: ['Free Wi-Fi', 'AC'] },
      { id: 'standard', name: 'Standard Hotel', description: 'Comfortable rooms with breakfast included.', price: 2800, features: ['Breakfast', 'Room service'] },
      { id: 'premium', name: 'Premium Hotel', description: 'Upscale rooms, gym and rooftop dining.', price: 5600, features: ['Gym', 'Restaurant', 'Pool'] },
      { id: 'luxury', name: 'Luxury Hotel', description: 'Five-star suites with butler service.', price: 12500, features: ['Spa', 'Butler', 'Suite'] },
      { id: 'resort', name: 'Resort', description: 'All-inclusive getaways by the sea or hills.', price: 15000, features: ['All-inclusive', 'Private beach', 'Activities'] },
    ],
  },
]

export const categoryImage = (mode: ModeId, categoryId: string) => `/images/classes/${mode}-${categoryId}.png`

export const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
