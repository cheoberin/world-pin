import { create } from 'zustand'
import { randomPinColor } from './colors.ts'

type Pin = {
  id: number
  lat: number
  lng: number
  color: string
  name: string
}

type PinsState = {
  pins: Pin[]
  editingPinId: number | null
  addPin: (position: { lat: number; lng: number }) => void
  editPin: (id: number) => void
  renamePin: (id: number, name: string) => void
  stopEditing: () => void
}

export const usePinsStore = create<PinsState>()((set) => ({
  pins: [],
  editingPinId: null,
  addPin: ({ lat, lng }) =>
    set(({ pins }) => ({
      pins: [
        ...pins,
        { id: Date.now(), lat, lng, color: randomPinColor(), name: '' },
      ],
    })),
  editPin: (editingPinId) => set({ editingPinId }),
  renamePin: (id, name) =>
    set(({ pins }) => ({
      pins: pins.map((pin) => (pin.id === id ? { ...pin, name } : pin)),
    })),
  stopEditing: () => set({ editingPinId: null }),
}))
