export type GlobePin = {
  lat: number
  lng: number
  color: string
}

// The globe centers each element on its coordinates, so the pin fills only the
// top half of the box to put its tip on the exact spot.
export function createPinElement(pin: object) {
  const { color } = pin as GlobePin
  const outline = color === '#000000' ? '#ffffff' : '#000000'
  const element = document.createElement('div')
  element.className = 'globe-pin'
  element.innerHTML = `
    <svg viewBox="0 0 24 32" width="21" height="28">
      <path d="M12 31C12 31 1 18 1 11a11 11 0 0 1 22 0c0 7-11 20-11 20Z"
        fill="${color}" stroke="${outline}" stroke-width="1.5" />
      <circle cx="12" cy="11" r="4" fill="${outline}" />
    </svg>`
  return element
}
