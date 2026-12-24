import { useEffect, useState } from 'react'

export type Border = {
  kind: 'country' | 'state'
  points: [lng: number, lat: number][]
}

const files = {
  country: '/borders/countries.json',
  state: '/borders/states.json',
}

const none: Border[] = []
const requests = new Map<Border['kind'], Promise<Border[]>>()

// Each file is requested once, the first time it is needed.
function loadBorders(kind: Border['kind']) {
  let request = requests.get(kind)
  if (!request) {
    request = fetch(files[kind])
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json() as Promise<Border['points'][]>
      })
      .then((lines) => lines.map((points) => ({ kind, points })))
    // A failed request is forgotten, so it can be tried again.
    request.catch(() => requests.delete(kind))
    requests.set(kind, request)
  }
  return request
}

function useBorderFile(kind: Border['kind'], enabled: boolean) {
  const [borders, setBorders] = useState(none)

  useEffect(() => {
    if (!enabled) return
    let active = true

    loadBorders(kind).then(
      (loaded) => active && setBorders(loaded),
      // The globe still works without borders.
      (error) => console.warn(`Could not load ${kind} borders`, error),
    )

    return () => {
      active = false
    }
  }, [kind, enabled])

  return enabled ? borders : none
}

export function useBorders(showStates: boolean) {
  const countries = useBorderFile('country', true)
  const states = useBorderFile('state', showStates)

  return [...countries, ...states]
}
