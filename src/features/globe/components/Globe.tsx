import ReactGlobe from 'react-globe.gl'

type Props = {
  width: number
  height: number
}

export function Globe({ width, height }: Props) {
  return (
    <ReactGlobe
      width={width}
      height={height}
      globeImageUrl="/textures/earth-blue-marble.jpg"
      backgroundImageUrl="/textures/night-sky.png"
      // Shown while the sky texture loads.
      backgroundColor="#000"
    />
  )
}
