import { create } from 'zustand'
import { randomPinColor } from './colors.ts'

type Pin = {
  lat: number
  lng: number
  color: string
}

type PinsState = {
  pins: Pin[]
  addPin: (position: { lat: number; lng: number }) => void
}

export const usePinsStore = create<PinsState>()((set) => ({
  pins: [],
  addPin: ({ lat, lng }) =>
    set(({ pins }) => ({
      pins: [...pins, { lat, lng, color: randomPinColor() }],
    })),
}))
