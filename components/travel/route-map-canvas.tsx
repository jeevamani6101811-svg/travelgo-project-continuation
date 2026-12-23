'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip, useMap } from 'react-leaflet'
import type { City } from '@/lib/routes'

function FitBounds({ from, to }: { from: City; to: City }) {
  const map = useMap()
  useEffect(() => {
    map.flyToBounds(
      [
        [from.lat, from.lng],
        [to.lat, to.lng],
      ],
      { padding: [60, 60], duration: 0.8 },
    )
  }, [map, from, to])
  return null
}

export default function RouteMapCanvas({ from, to }: { from: City; to: City }) {
  return (
    <MapContainer center={[20.5, 78.9]} zoom={5} scrollWheelZoom={false} className="size-full bg-background [&_.leaflet-tile-pane]:[filter:invert(1)_hue-rotate(200deg)_brightness(0.85)_saturate(0.7)]" attributionControl>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline positions={[[from.lat, from.lng], [to.lat, to.lng]]} pathOptions={{ color: '#22d3ee', weight: 4, dashArray: '8 10' }} />
      {[from, to].map((c, i) => (
        <CircleMarker
          key={c.id}
          center={[c.lat, c.lng]}
          radius={9}
          pathOptions={{ color: '#ffffff', weight: 2, fillColor: i === 0 ? '#3b82f6' : '#8b5cf6', fillOpacity: 1 }}
        >
          <Tooltip permanent direction="top" offset={[0, -10]}>
            {c.name}
          </Tooltip>
        </CircleMarker>
      ))}
      <FitBounds from={from} to={to} />
    </MapContainer>
  )
}
