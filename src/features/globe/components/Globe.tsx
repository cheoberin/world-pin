import { useRef } from 'react'
import type { MouseEvent } from 'react'
import ReactGlobe from 'react-globe.gl'
import type { GlobeMethods } from 'react-globe.gl'
import { createPinLabel } from '../createPinLabel.ts'
import { createPinObject } from '../createPinObject.ts'
import type { GlobePin } from '../createPinObject.ts'
import type { Border } from '../hooks/useBorders.ts'

type Props = {
  width: number
  height: number
  pins: GlobePin[]
  borders: Border[]
  onAltitudeChange: (altitude: number) => void
  onPositionDoubleClick: (position: { lat: number; lng: number }) => void
  onPinClick: (id: number) => void
}

export function Globe({
  width,
  height,
  pins,
  borders,
  onAltitudeChange,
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
        onZoom={({ altitude }) => onAltitudeChange(altitude)}
        pathsData={borders}
        pathPoints="points"
        pathPointLat={(point: Border['points'][number]) => point[1]}
        pathPointLng={(point: Border['points'][number]) => point[0]}
        // Slightly above the surface, so the lines don't flicker into it.
        pathPointAlt={0.002}
        pathColor={(border: object) =>
          (border as Border).kind === 'country'
            ? 'rgba(255, 255, 255, 0.7)'
            : 'rgba(255, 255, 255, 0.35)'
        }
        pathTransitionDuration={0}
        // Borders are only drawn: they never take hovers or clicks from pins.
        pointerEventsFilter={(_, data) => !data || !('points' in data)}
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
