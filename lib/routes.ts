import type { ModeId } from './travel-data'

export type City = { id: string; name: string; lat: number; lng: number }

export const CITIES: City[] = [
  { id: 'chennai', name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { id: 'bengaluru', name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  { id: 'hyderabad', name: 'Hyderabad', lat: 17.385, lng: 78.4867 },
  { id: 'mumbai', name: 'Mumbai', lat: 19.076, lng: 72.8777 },
  { id: 'delhi', name: 'New Delhi', lat: 28.6139, lng: 77.209 },
  { id: 'kolkata', name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  { id: 'goa', name: 'Goa', lat: 15.2993, lng: 74.124 },
  { id: 'kochi', name: 'Kochi', lat: 9.9312, lng: 76.2673 },
  { id: 'jaipur', name: 'Jaipur', lat: 26.9124, lng: 75.7873 },
  { id: 'madurai', name: 'Madurai', lat: 9.9252, lng: 78.1198 },
]

export function distanceKm(a: City, b: City) {
  const rad = (d: number) => (d * Math.PI) / 180
  const dLat = rad(b.lat - a.lat)
  const dLng = rad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2
  return Math.round(6371 * 2 * Math.asin(Math.sqrt(h)))
}

const ROAD_FACTOR: Record<Exclude<ModeId, 'hotel'>, number> = { bus: 1.25, train: 1.2, flight: 1 }
const SPEED_KMH: Record<Exclude<ModeId, 'hotel'>, number> = { bus: 55, train: 65, flight: 700 }

export function estimateTrip(mode: Exclude<ModeId, 'hotel'>, km: number) {
  const travelKm = Math.round(km * ROAD_FACTOR[mode])
  const hours = travelKm / SPEED_KMH[mode] + (mode === 'flight' ? 0.75 : 0)
  const h = Math.floor(hours)
  const m = Math.round((hours - h) * 60)
  return { travelKm, duration: `${h}h ${m.toString().padStart(2, '0')}m` }
}
