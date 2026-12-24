// Builds public/borders/ from Natural Earth (public domain).
// Run: node scripts/build-borders.mjs
import { createHash } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'

const source =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson'

// The checksums stop a changed or tampered download from being used.
async function download(name, sha256) {
  const response = await fetch(`${source}/${name}.geojson`)
  if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`)

  const bytes = Buffer.from(await response.arrayBuffer())
  const actual = createHash('sha256').update(bytes).digest('hex')
  if (actual !== sha256) throw new Error(`${name}: unexpected checksum ${actual}`)

  return JSON.parse(bytes.toString('utf8')).features
}

function distanceToSegment([x, y], [ax, ay], [bx, by]) {
  const dx = bx - ax
  const dy = by - ay
  const length = dx * dx + dy * dy
  const t = length ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / length)) : 0
  return Math.hypot(x - ax - t * dx, y - ay - t * dy)
}

// Douglas-Peucker: drops points closer than the tolerance (in degrees) to the line.
function simplify(points, tolerance) {
  let farthest = 0
  let index = 0
  for (let i = 1; i < points.length - 1; i++) {
    const distance = distanceToSegment(points[i], points[0], points.at(-1))
    if (distance > farthest) [farthest, index] = [distance, i]
  }
  if (farthest <= tolerance) return [points[0], points.at(-1)]

  return [
    ...simplify(points.slice(0, index + 1), tolerance).slice(0, -1),
    ...simplify(points.slice(index), tolerance),
  ]
}

function toLines(features, tolerance) {
  return features
    .filter(({ geometry }) => geometry)
    .flatMap(({ geometry }) =>
      geometry.type === 'LineString' ? [geometry.coordinates] : geometry.coordinates,
    )
    .map((line) =>
      simplify(line, tolerance).map((point) => point.map((value) => Number(value.toFixed(2)))),
    )
}

const countries = await download(
  'ne_50m_admin_0_boundary_lines_land',
  '2faac4f6b34386f3d21b6e018cf151f241f00e5c936d44dd17d7d9bfb147fa48',
)
const states = await download(
  'ne_10m_admin_1_states_provinces_lines',
  '1a1f30ccaaf4cc9c4bde34266f0b8cbb955d3a4cf254b756912255f2ec7c75b6',
)

const output = new URL('../public/borders/', import.meta.url)
await mkdir(output, { recursive: true })
await writeFile(new URL('countries.json', output), JSON.stringify(toLines(countries, 0.01)))
await writeFile(
  new URL('states.json', output),
  JSON.stringify(
    toLines(
      states.filter(({ properties }) => ['ARG', 'BRA', 'USA'].includes(properties.ADM0_A3)),
      0.02,
    ),
  ),
)
