import { useRef } from 'react'
import type { MouseEvent } from 'react'
import ReactGlobe from 'react-globe.gl'
import type { GlobeMethods } from 'react-globe.gl'
import { createPinLabel } from '../createPinLabel.ts'
import { createPinObject } from '../createPinObject.ts'
import type { GlobePin } from '../createPinObject.ts'

type Props = {
  width: number
  height: number
  pins: GlobePin[]
  onPositionDoubleClick: (position: { lat: number; lng: number }) => void
  onPinClick: (id: number) => void
}

export function Globe({
  width,
  height,
  pins,
  onPositionDoubleClick,
  onPinClick,
}: Props) {
  const globeRef = useRef<GlobeMethods>(undefined)

  // react-globe.gl has no double-click event, so the position is computed here.
  function handleDoubleClick(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect()
    const position = globeRef.current?.toGlobeCoords(
      event.clientX - bounds.left,
      event.clientY - bounds.top,
    )
    // There is no position when the click lands on the sky.
    if (position) onPositionDoubleClick(position)
  }

  return (
    <div onDoubleClick={handleDoubleClick}>
      <ReactGlobe
        ref={globeRef}
        width={width}
        height={height}
        globeImageUrl="/textures/earth-blue-marble.jpg"
        backgroundImageUrl="/textures/night-sky.png"
        // Shown while the sky texture loads.
        backgroundColor="#000"
        objectsData={pins}
        objectThreeObject={createPinObject}
        objectLabel={createPinLabel}
        // The pin model itself handles how deep the needle goes.
        objectAltitude={0}
        onObjectClick={(pin) => onPinClick((pin as GlobePin).id)}
      />
    </div>
  )
}
