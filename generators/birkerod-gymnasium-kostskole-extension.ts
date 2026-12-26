/**
 * Birkerød Gymnasium, new residence beside the football pitch.
 * bun generators/birkerod-gymnasium-kostskole-extension.ts
 *
 * https://www.openstreetmap.org/way/664376448 (OSM contributors, ODbL):
 * mean corner position, 43 m long at 43° clockwise from north. Local +y
 * points to the NE entrance, +x to the courtyard, z up, in metres.
 * Klimadatastyrelsen, CC BY 4.0, construction site and pitch orientation:
 * https://api.dataforsyningen.dk/rest/skraafoto_api/v2/collections/skraafotos2025/items/2025_84_40_2_0041_00004303_100mm
 * https://jytas.dk/project/birkeroed-gymnasium-og-kostskole
 * JYTAS publishes two identical 284.9 m² floors (hence 6.63 m width),
 * 22 rooms, grey Rockpanel, anthracite bands, pale yellow brick and lift.
 *
 * Publication review needed: JYTAS A/S gallery images 2–6 have no verified
 * open licence. Used at the creator's request for the PV layout, window
 * rhythm, stairs and lift arrangement. No photos embedded in the meshes.
 * Heights estimated from two typical 3.2 m modular storeys and a roof edge.
 * Bay spacing, PV breaks, landings and stair sizes are visual estimates.
 * Ramp and retaining walls omitted. Mapterhorn rises along the pitch side,
 * so the base extends downhill from the level courtyard to map ground.
 */
import { box, railing, writeBuilding, type Parts } from './birkerod-gymnasium-kit'
import { finish } from './palette'

const end = 21.5
const halfWidth = 3.315
const floor = 3.2
const height = 6.7

function facade(P: Parts, detail: boolean) {
  for (const z of [0, floor]) {
    const x = halfWidth + 0.02
    const sill = z + 0.78, head = z + 2.35
    P.dark.quad([x, -21.35, sill], [x, 21.35, sill], [x, 21.35, head], [x, -21.35, head])
    // Paired windows flanking the more sparsely glazed service area.
    for (const centre of [-19.65, -16.65, -13.65, -10.65, -7.65, -4.65, 1.25, 10, 13, 16, 19]) {
      const a = centre - 1.06, b = centre + 1.06
      P.window.quad([x + 0.03, a, sill], [x + 0.03, b, sill], [x + 0.03, b, head], [x + 0.03, a, head])
      if (detail) box(P.dark, x + 0.02, centre - 0.055, sill, x + 0.08, centre + 0.055, head)
    }
    for (const y of [-2.7, 6.1]) box(P.window, x, y, sill, x + 0.05, y + 0.9, head)
  }
  if (detail) for (const y of [-15.5, -3.2, 5.6, 16.4])
    box(P.trim, halfWidth, y, 0, halfWidth + 0.16, y + 0.14, height - 0.12)
}

function solar(P: Parts, detail: boolean) {
  // Banks separated by a maintenance strip and two clearances near the hatch.
  for (const [a, b, edge] of [[-20.9, -10.9, 2.9], [-10.65, -2, 2.9], [-0.5, 1.2, 0.6],
    [1.2, 4.6, 2.9], [4.6, 6.3, 1.8], [6.3, 10, 2.9], [10.25, 21, 2.9]]) {
    const rows = detail ? Math.round((b - a) / 0.87) : 1
    const cols = detail ? Math.round((edge + 2.9) / 1.16) : 1
    const dx = (edge + 2.9) / cols, dy = (b - a) / rows
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = -2.9 + dx * i, y = a + dy * j
      box(P.roof, x, y, height, x + dx - 0.055, y + dy - 0.055, height + 0.1, P.glass)
    }
  }
  box(P.trim, 1.15, 0.15, height, 1.8, 0.95, height + 0.25)
}

function access(P: Parts, side: number, detail: boolean) {
  const y = side * end
  const near = Math.min(y, y + side * 1.45), far = near + 1.45
  for (const z of [0, floor]) box(P.window, -2.85, y - 0.06, z, -1.65, y + 0.06, z + 2.25)
  box(P.trim, -3.22, near, floor - 0.18, -1.42, far, floor)
  if (side > 0) {
    box(P.trim, -3.22, far, 0, -1.42, far + 1.7, 6.28)
    box(P.trim, -3.32, near, 6.25, -1.32, far + 1.8, 6.43)
    if (detail) for (let i = 1; i < 6; i++)
      box(P.roof, -3.25, far, i, -1.39, far + 1.73, i + 0.09)
  } else railing(P.trim, [-3.16, near], [-1.47, near], floor, 1)
  railing(P.trim, [-3.16, near], [-3.16, far], floor, 1)
  const steps = detail ? 18 : 9
  const run = 4.86 / steps
  for (let i = 0; i < steps; i++) {
    const x = -1.42 + i * run, z = floor * (1 - i / steps)
    box(P.trim, x, near, i === steps - 1 ? 0 : z - floor / steps, x + run, far, z)
  }
  for (const v of [near, far]) {
    box(P.trim, -1.46, v - 0.04, floor - 0.16, -1.38, v + 0.04, floor + 1)
    for (const h of [0.14, 1]) {
      const z = floor + h, a = v - 0.045, b = v + 0.045
      P.trim.quad([-1.42, a, z - 0.14], [3.44, a, h - 0.14], [3.44, a, h], [-1.42, a, z])
      P.trim.quad([3.44, b, h - 0.14], [-1.42, b, z - 0.14], [-1.42, b, z], [3.44, b, h])
      P.trim.quad([-1.42, a, z], [3.44, a, h], [3.44, b, h], [-1.42, b, z])
    }
    for (let i = 1; i <= 5; i++) {
      const x = -1.42 + i * 4.86 / 5, z = floor * (1 - i / 5)
      box(P.trim, x - 0.04, v - 0.04, z, x + 0.04, v + 0.04, z + 1)
    }
  }
}

await writeBuilding({
  id: 'birkerod-gymnasium-kostskole-extension',
  name: 'Birkerød Gymnasium, Kostskole extension',
  anchor: [12.4377725, 55.8377151], bearing: 43, lift: 0.55,
  materials: {
    trim: finish('galvanised-steel', 0xbbc2c7),
    roof: finish('grey-rockpanel', 0x85898a),
    glass: finish('solar-panels', 0x364358),
  },
  masses: [{
    name: 'residence', r: [-halfWidth, -end, halfWidth, end], h: height, wall: 'dark',
    bands: [0, floor].map(z => ({ kind: 'punched', sides: ['w'], z: [z + 1.8, z + 2.4], width: 1.8, pitch: 5.65 })),
  }],
  extras(P, detail) {
    for (const side of [-1, 1]) {
      const y = end * side
      box(P.brick, -halfWidth - 0.02, y - 0.04, 0, halfWidth + 0.02, y + 0.04, height - 0.18)
      const x = (halfWidth + 0.01) * side
      P.roof.quad([x, -y, 0], [x, y, 0], [x, y, height - 0.25], [x, -y, height - 0.25])
      access(P, side, detail)
    }
    facade(P, detail)
    solar(P, detail)
  },
})
