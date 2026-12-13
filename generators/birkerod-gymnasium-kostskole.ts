/**
 * Birkerød Gymnasium, Kostskolen. Original procedural geometry, CC0-1.0.
 * bun generators/birkerod-gymnasium-kostskole.ts
 *
 * Plan in metres from 12.438439, 55.837108. Local +y follows the long
 * room wings towards the path (bearing 43°), +x runs downhill, z is up.
 * https://www.openstreetmap.org/relation/9231304 (ODbL), outer 448950580,
 * court 664375570. The main school and the detached slab have separate models.
 *
 * Klimadatastyrelsen, Skråfoto, CC BY 4.0 (full item URLs in catalog):
 * https://api.dataforsyningen.dk/rest/skraafoto_api/v2/collections/
 *  - skraafotos2025/items/2025_84_40_1_0041_00004311_100mm: roof joints,
 *    three L plans with diagonal valleys and the dark end extension.
 *    https://www.openstreetmap.org/way/448949991 shares nodes 6218385862
 *    and 6218385863 with the link. The photos also show a short return
 *    extending 3 m beyond the mapped rectangle.
 *  - skraafotos2023/items/2023_84_40_3_0130_00081613: flat side strips,
 *    stair glazing, six small windows per row beside each dark hall, pale
 *    fascia above the hall glass, flat court ranges and chimney.
 *  - skraafotos2025/items/2025_84_40_2_0041_00004303_100mm: two bands
 *    with pale infill on the room fronts, glazed garden returns, sloping
 *    court hall, glazed court and short stair projections.
 *
 * Matched roof corners in the two obliques using the STAC camera matrices.
 * Relative to 43.5 m DVR90, the three 6 m wide roofs read about 7.3/5.8,
 * 6.5/5.0 and 5.5/4.1 m. Flat strips read 6/5/4.1. Dark halls read
 * 6.8/5.2 and 6/4.3. Garden roofs read 4.7/3, 3.7/2.1 and 2.9/1.2.
 * Court hall 5.7/3, remainder about 3. Dark end 2.8/0.7. Allow ~0.3 m
 * for corners and ~0.5 m for obscured edges. Repeated bays regularised.
 * Ground offsets from https://mapterhorn.com/ z15 and the eave steps,
 * measured from the map base (minimum minus 0.3 m). Link heights, glazing
 * sizes, door positions, rooflights and trim estimated from those photos.
 * The room use and name are inferred from the layout and school description
 * (look-only): https://birke-gym.dk/da/uddannelser-og-tilbud/kostskolen
 */
import { box, writeBuilding, type Band, type Door, type Mass, type Parts, type Rect, type Side } from './birkerod-gymnasium-kit'

const masses: Mass[] = []
const doors: Door[] = []
const ribbon = (side: Side, bottom = 0.6, top = 2.55, pitch = 1.2): Band =>
  ({ sides: [side], kind: 'ribbon', z: [bottom, top], pitch, margin: 0.24, frame: 'dark' })
const small = (side: Side, z: number, pitch: number): Band =>
  ({ sides: [side], kind: 'punched', z: [z, z + 0.95], pitch, width: 0.92 })
const mono = (low: Side, drop: number) => ({ kind: 'mono' as const, low, drop })
function block(name: string, r: Rect, ground: number, height: number, options: Omit<Mass, 'name' | 'r' | 'ground' | 'h'> = {}) {
  masses.push({ name, r, ground, h: ground + height, roofMat: options.roof ? 'roof' : 'dark', ...options })
}

const levels = [2.3, 1.4, 0.5]
const wings = [
  { x: -18, y: -0.4, west: -20.9 },
  { x: 8.1, y: -2.7, west: 5.3 },
  { x: 34.3, y: -5.1, west: 31.5 },
]
for (const [i, { x, y, west }] of wings.entries()) {
  const g = levels[i]
  block(`rooms-${i}`, [x, y, x + 6, y + 31.9], g, 7.3, {
    roof: mono('e', 1.5), panelled: ['e'],
    bands: [ribbon('e', 0.35, 2.35), ribbon('e', 3.6, 5.45),
      small('w', 0.9, 2.65), small('w', 3.55, 2.65)],
  })
  block(`side-${i}`, [west, y, x, y + 28.7], g, 5.9, {
    bands: [
      ...[0.9, 3.55].map(z => ({ ...small('w', z, 2.65), margin: i ? 2.6 : 1 })),
      { ...ribbon('n', 0.1, 5.55), kind: 'curtain' },
    ],
  })
  block(`stair-${i}`, [west, y - 2.3, x + 2.6, y], g, 5.9, { bands: [{ ...ribbon('e', 0.2, 5.55), kind: 'curtain' }] })
  if (!i) continue
  block(`hall-${i}`, [west - 12.4, y, west - 2, y + 8.35], g, 7.75, {
    wall: 'dark', roofMat: 'dark', roof: mono('s', 1.65),
    bands: [{ ...ribbon('n', 0.2, 5.8, 1.24), kind: 'curtain' }, ribbon('w', 0.3, 2.55)],
  })
  block(`hall-link-${i}`, [west - 2, y, west, y + 8.35], g, 5.9, { wall: 'dark', bands: [ribbon('n', 0.2, 5.4)] })
}

// Each low garden wing wraps around its terrace. The two planes meet
// along the valley from the outside corner to the inside elbow.
const gardens = [
  { x: -20.9, y: -4.7, end: -6.6 },
  { x: -1.4, y: -7.1, end: 13 },
  { x: 18.1, y: -9.5, end: 32.4 },
]
for (const [i, { x, y, end }] of gardens.entries()) {
  const g = levels[i]
  block(`garden-${i}`, [x, y - 16.3, x + 5.6, y], g, 3, {
    roofMat: 'roof',
    bands: [small('w', 1.1, 3.8), ribbon('e', 0.55, 2.5)],
  })
  block(`return-${i}`, [x + 5.6, y - 5.6, end, y], g, 3, { roofMat: 'roof', bands: [ribbon('s')] })
  doors.push({ mass: `garden-${i}`, side: 'e', at: 8.5, width: 1.05, height: 2.35 })
}
block('link-1', [-20.9, -4.7, -7.1, -2.7], levels[0], 3)
block('link-2', [-7.1, -7.1, 5.3, -2.7], levels[1], 3)
block('link-2b', [5.3, -7.1, 10.7, -5], levels[1], 3)
block('link-2c', [10.7, -7.1, 19.1, -5.1], levels[1], 3)
block('link-3', [13, -9.5, 31.5, -7.1], levels[2], 3)
block('link-3b', [19.1, -7.1, 31.5, -5.1], levels[2], 3)
block('link-3c', [31.5, -9.5, 36.9, -7.4], levels[2], 3)
block('link-end', [32.4, -12.3, 36.4, -9.5], levels[2], 3)
block('end', [36.4, -14.9, 48.8, -9.5], levels[2], 4.55, {
  roof: mono('s', 1.35), roofMat: 'dark', bands: [ribbon('s'), small('n', 1.1, 2.8)],
})
block('end-return', [43.8, -17.9, 48.8, -14.9], levels[2], 3.2, {
  roof: mono('s', 0.75), roofMat: 'dark', bands: [ribbon('s')],
})

doors.push(
  { mass: 'court-n', side: 'n', at: 1.5, width: 1.05, height: 2.35 },
  { mass: 'link-2', side: 's', at: 1.1, width: 1, height: 2.35 },
  { mass: 'link-3', side: 's', at: 1.1, width: 1, height: 2.35 },
  { mass: 'court-hall', side: 's', at: 16.2, width: 1.15, height: 2.45 },
  { mass: 'court-n', side: 's', at: 10.3, width: 1.15, height: 2.45 },
  { mass: 'court-n', side: 's', at: 17.5, width: 1.15, height: 2.45 },
  { mass: 'court-n', side: 's', at: 24.7, width: 1.15, height: 2.45 },
  { mass: 'link-end', side: 's', at: 1.1, width: 1, height: 2.35 },
)

const court = levels[0]
block('court-hall', [-51.2, -11.1, -26.4, -2.4], court, 5.7, { roof: mono('s', 2.7), bands: [ribbon('s')] })
block('court-s', [-51.2, -2.4, -26.4, 2.8], court, 3, { bands: [ribbon('n', 1, 2.65)] })
block('court-sw', [-55.7, -8, -51.2, 2.8], court, 3, { bands: [small('w', 1.2, 3.6)] })
block('court-w', [-55.7, 2.8, -50.3, 28.2], court, 3, { bands: [ribbon('e'), small('w', 1.2, 3.6)] })
block('court-n', [-50.3, 21.3, -20.9, 28.2], court, 3, { bands: [ribbon('s'), small('n', 1.2, 3.6)] })
block('court-se', [-26.4, -4.7, -20.9, 2.8], court, 3, { bands: [ribbon('s')] })

function extras(P: Parts, detail: boolean) {
  for (const [i, { x, y, end }] of gardens.entries()) {
    const z = levels[i] + 3, h = z + 1.7, u = x + 5.6, v = y - 5.6, s = y - 16.3
    P.roof.quad([x, s, h], [u, s, z], [u, v, z], [x, y, h])
    P.roof.quad([u, v, z], [end, v, z], [end, y, h], [x, y, h])
    P.brick.quad([x, y, z], [x, s, z], [x, s, h], [x, y, h])
    P.brick.quad([end, y, z], [x, y, z], [x, y, h], [end, y, h])
    P.brick.tri([x, s, z], [u, s, z], [x, s, h])
    P.brick.tri([end, v, z], [end, y, z], [end, y, h])
    const w = 0.11
    P.trim.quad([x, y - w, h + 0.03], [u - w, v, z + 0.03], [u, v + w, z + 0.03], [x + w, y, h + 0.03])
  }
  for (const i of [1, 2]) {
    const { west, y } = wings[i], z = levels[i] + 6
    P.trim.quad([west - 2.3, y + 8.38, z], [west - 12.1, y + 8.38, z],
      [west - 12.1, y + 8.38, z + 1.3], [west - 2.3, y + 8.38, z + 1.3])
    if (detail) {
      // Standing seams on the dark halls, rising towards the garden glass.
      for (let k = 1; k < 10; k++) {
        const a = west - 12.4 + k * 1.04
        P.roof.quad([a - 0.04, y, z + 0.13], [a + 0.04, y, z + 0.13],
          [a + 0.04, y + 8.35, z + 1.78], [a - 0.04, y + 8.35, z + 1.78])
      }
    }
  }
  // Square rooflights on the links and courtyard. The tiny vent caps
  // on the long side strips are visible only in the closer view.
  for (const [x, y, g] of [
    [-17.2, -3.7, court], [-12.7, -3.7, court], [-8.3, -3.7, court],
    [-3.3, -3.7, levels[1]], [-0.3, -3.7, levels[1]], [11.4, -6.1, levels[1]],
    [15.8, -6.1, levels[1]], [20.1, -6.1, levels[2]], [22.5, -6.1, levels[2]], [26, -6.1, levels[2]],
    [-39.4, 25.3, court], [-36.5, 25.3, court], [-51, 24.7, court],
  ]) {
    box(P.trim, x - 0.58, y - 0.52, g + 3, x + 0.58, y + 0.52, g + 3.2, P.glass)
  }
  if (detail) {
    for (const [i, { west, y }] of wings.entries()) {
      const z = levels[i] + 5.9
      for (const d of [4, 10.9, 17.7, 24.6]) box(P.roof, west + 1, y + d, z, west + 1.4, y + d + 0.4, z + 0.3)
    }
  }
  box(P.brick, -26.4, -8, 0, -25.55, -7.15, court + 6.8, P.dark)
  box(P.dark, -26.4, -8.4, court + 2.7, -22.9, -4.7, court + 2.95, P.roof)
  for (const x of [-26.2, -23.3]) box(P.dark, x, -8.2, 0, x + 0.2, -8, court + 2.7)
}

await writeBuilding({
  id: 'birkerod-gymnasium-kostskole', name: 'Birkerød Gymnasium, Kostskolen',
  anchor: [12.438439, 55.837108], bearing: 43, masses, doors, extras,
})
