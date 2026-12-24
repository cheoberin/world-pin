const pinColors = [
  '#1e5bff', // blue
  '#7ec8ff', // light blue
  '#e53935', // red
  '#ff6fb5', // pink
  '#ffd600', // yellow
  '#ff8c00', // orange
  '#178a3a', // green
  '#a5f3a0', // light green
  '#ffffff', // white
  '#000000', // black
  '#8e8e93', // gray
  '#8e44ec', // purple
  '#32cd32', // lime green
]

export function isPinColor(value: unknown) {
  return pinColors.includes(value as string)
}

export function randomPinColor() {
  return pinColors[Math.floor(Math.random() * pinColors.length)]
}
