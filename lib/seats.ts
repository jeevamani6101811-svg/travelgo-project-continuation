import type { ModeId } from './travel-data'

export type SeatLayout = { rows: number; left: number; right: number }

export const SEAT_LAYOUTS: Partial<Record<ModeId, SeatLayout>> = {
  bus: { rows: 10, left: 2, right: 2 },
  train: { rows: 9, left: 3, right: 3 },
}

export const MAX_SEATS = 9

export function seatId(row: number, col: number) {
  return `${row + 1}${String.fromCharCode(65 + col)}`
}

function hash(str: string) {
  let h = 2166136261
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619)
  return h >>> 0
}

export function occupiedSeats(mode: ModeId, categoryId: string, date: string) {
  const layout = SEAT_LAYOUTS[mode]
  const taken = new Set<string>()
  if (!layout) return taken
  const cols = layout.left + layout.right
  for (let r = 0; r < layout.rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = seatId(r, c)
      if (hash(`${mode}:${categoryId}:${date}:${id}`) % 100 < 35) taken.add(id)
    }
  }
  return taken
}
