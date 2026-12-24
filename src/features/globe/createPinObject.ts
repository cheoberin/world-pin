import {
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshPhongMaterial,
  SphereGeometry,
  Vector3,
} from 'three'

export type GlobePin = {
  id: number
  lat: number
  lng: number
  color: string
  name: string
}

// Sizes are in globe units (the globe has a radius of 100).
const tipLength = 1.2
const shaftLength = 6
const shaftRadius = 0.25
const headRadius = 1.8
// How much of the needle is stuck inside the globe.
const depth = 2
const minTilt = 10
const maxTilt = 25
// Shrinks the whole pin, so that many of them can be told apart.
const pinScale = 1 / 3

// three.js builds these along the y axis. Rotating them lays the pin along z,
// which the globe points away from the surface.
const tip = new ConeGeometry(shaftRadius, tipLength, 12)
  .rotateX(-Math.PI / 2)
  .translate(0, 0, tipLength / 2)

const shaft = new CylinderGeometry(shaftRadius, shaftRadius, shaftLength, 12)
  .rotateX(Math.PI / 2)
  .translate(0, 0, tipLength + shaftLength / 2)

const head = new SphereGeometry(headRadius, 32, 16).translate(
  0,
  0,
  tipLength + shaftLength + headRadius * 0.8,
)

const metal = new MeshPhongMaterial({
  color: '#c9ced6',
  specular: '#ffffff',
  shininess: 90,
})

// Leans the pin like one pushed in by hand. Deriving the lean from the id keeps
// it the same when the pin is redrawn, for example after being renamed.
function tiltPin(pin: Group, id: number) {
  const random = (seed: number) => Math.abs(Math.sin(seed) * 10000) % 1
  const direction = random(id) * Math.PI * 2
  const degrees = minTilt + random(id + 1) * (maxTilt - minTilt)

  pin.rotateOnAxis(
    new Vector3(Math.cos(direction), Math.sin(direction), 0),
    (degrees * Math.PI) / 180,
  )
}

export function createPinObject(pin: object) {
  const { id, color } = pin as GlobePin
  const plastic = new MeshPhongMaterial({
    color,
    specular: '#888888',
    shininess: 70,
  })

  const needlePin = new Group().add(
    new Mesh(tip, metal),
    new Mesh(shaft, metal),
    new Mesh(head, plastic),
  )
  // Sinks the pin along its own axis, so it leans from where it enters.
  needlePin.children.forEach((part) => part.translateZ(-depth))
  tiltPin(needlePin, id)
  needlePin.scale.setScalar(pinScale)

  // The globe sets the rotation of the returned object, so the lean is inside it.
  return new Group().add(needlePin)
}
