import type { GlobePin } from './createPinObject.ts'

// The globe renders this string as HTML, so the name is escaped to keep
// whatever the user typed as plain text.
export function createPinLabel(pin: object) {
  const element = document.createElement('span')
  element.textContent = (pin as GlobePin).name
  return element.innerHTML
}
