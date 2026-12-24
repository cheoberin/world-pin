import { usePinsStore } from '../store.ts'

export function usePins() {
  const pins = usePinsStore((state) => state.pins)
  const addPin = usePinsStore((state) => state.addPin)

  return { pins, addPin }
}
