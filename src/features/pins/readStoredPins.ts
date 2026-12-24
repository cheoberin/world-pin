import { isPinColor } from './colors.ts'
import type { Pin } from './store.ts'

// The globe attaches its 3D model to each pin object, so only the pin's own
// fields are copied to and from storage.
export function toStoredPin({ id, lat, lng, color, name }: Pin): Pin {
  return { id, lat, lng, color, name }
}

function isWithin(value: unknown, limit: number) {
  return typeof value === 'number' && Math.abs(value) <= limit
}

function isPin(value: unknown): value is Pin {
  if (typeof value !== 'object' || value === null) return false
  const { id, lat, lng, color, name } = value as Record<string, unknown>

  return (
    typeof id === 'number' &&
    isWithin(lat, 90) &&
    isWithin(lng, 180) &&
    isPinColor(color) &&
    typeof name === 'string'
  )
}

// Browser storage can be edited or left over from an older version, so only
// well-formed pins are loaded.
export function readStoredPins(stored: unknown): Pin[] {
  const pins = (stored as { pins?: unknown } | null | undefined)?.pins
  return Array.isArray(pins) ? pins.filter(isPin).map(toStoredPin) : []
}
