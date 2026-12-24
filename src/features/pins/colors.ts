// The id is the translation key of the color's name.
export const pinColors = [
  { id: 'blue', value: '#1e5bff' },
  { id: 'lightBlue', value: '#7ec8ff' },
  { id: 'red', value: '#e53935' },
  { id: 'pink', value: '#ff6fb5' },
  { id: 'yellow', value: '#ffd600' },
  { id: 'orange', value: '#ff8c00' },
  { id: 'green', value: '#178a3a' },
  { id: 'lightGreen', value: '#a5f3a0' },
  { id: 'white', value: '#ffffff' },
  { id: 'black', value: '#000000' },
  { id: 'gray', value: '#8e8e93' },
  { id: 'purple', value: '#8e44ec' },
  { id: 'limeGreen', value: '#32cd32' },
] as const

export function isPinColor(value: unknown) {
  return pinColors.some((color) => color.value === value)
}

export function randomPinColor(): string {
  return pinColors[Math.floor(Math.random() * pinColors.length)].value
}
