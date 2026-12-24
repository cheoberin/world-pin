import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { randomPinColor } from './colors.ts'
import { readStoredPins, toStoredPin } from './readStoredPins.ts'

export type Pin = {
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
  updatePin: (id: number, changes: Pick<Pin, 'name' | 'color'>) => void
  removePin: (id: number) => void
  stopEditing: () => void
}

export const usePinsStore = create<PinsState>()(
  persist(
    (set) => ({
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
      updatePin: (id, changes) =>
        set(({ pins }) => ({
          // Dropping the 3D model the globe attached makes it draw a new one.
          pins: pins.map((pin) =>
            pin.id === id ? toStoredPin({ ...pin, ...changes }) : pin,
          ),
        })),
      removePin: (id) =>
        set(({ pins }) => ({ pins: pins.filter((pin) => pin.id !== id) })),
      stopEditing: () => set({ editingPinId: null }),
    }),
    {
      name: 'world-pin:pins',
      partialize: ({ pins }) => ({ pins: pins.map(toStoredPin) }),
      merge: (stored, state) => ({ ...state, pins: readStoredPins(stored) }),
    },
  ),
)
