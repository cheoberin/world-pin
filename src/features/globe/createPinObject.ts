import {
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshPhongMaterial,
  SphereGeometry,
} from 'three'

export type GlobePin = {
  id: number
  lat: number
  lng: number
  color: string
}

// Sizes are in globe units (the globe has a radius of 100).
const tipLength = 1.2
const shaftLength = 5
const shaftRadius = 0.25
const headRadius = 1.8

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

export function createPinObject(pin: object) {
  const { color } = pin as GlobePin
  const plastic = new MeshPhongMaterial({
    color,
    specular: '#888888',
    shininess: 70,
  })

  return new Group().add(
    new Mesh(tip, metal),
    new Mesh(shaft, metal),
    new Mesh(head, plastic),
  )
}
