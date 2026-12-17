/**
 * Birkerød Gymnasium, main building (Søndervangen, Birkerød, Rudersdal):
 * original procedural geometry, CC0-1.0.
 * bun generators/birkerod-gymnasium.ts
 *
 * The school stands as three separate buildings that OSM maps as one
 * multipolygon, relation/9231304. This is the northern one, its main
 * building (outer way/162561954). The slab south-west of it
 * (birkerod-gymnasium-slab) and the boarding-school block further south
 * (birkerod-gymnasium-kostskole) are their own models, from the same kit.
 * All three replace the relation, so none drops out of the map.
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor 55.838472, 12.438969 (the outline's centroid). Every wall of the
 * school runs at 43° (mod 90°) to north, so the model is built square to
 * that grid and placed with bearing 43: model +y points 43° east of north,
 * up the north arm, and model +x runs along the long east wing (133°). The
 * names below (north arm, east wing, ...) are in that frame.
 *
 * Evidence. OpenStreetMap contributors (ODbL), outer ring and orientation:
 * https://www.openstreetmap.org/relation/9231304
 * Klimadatastyrelsen, Skråfoto (CC BY 4.0), item URLs in the model catalog:
 * https://api.dataforsyningen.dk/rest/skraafoto_api/v2/collections/
 *  - skraafotos2025/items/2025_84_40_1_0041_00004311_100mm: interior footprint
 *    divisions, six aula domes, three spine lights and roof material changes.
 *  - skraafotos2023/items/2023_84_40_3_0130_00081613: hall window wall,
 *    escape stair, punched windows, terrace and curved side of the entrance.
 *  - skraafotos2025/items/2025_84_40_2_0041_00004303_100mm: ribbon façades,
 *    central glazed link, south end cap and the north arm's single visible floor.
 *  - skraafotos2023/items/2023_84_40_4_0128_00084324: hall valley, entrance
 *    gable, roof panels, spiral stair, aula glazing and west wing.
 *  - skraafotos2021/items/2021_84_40_5_0035_00080733: hall bridge and stair.
 *    skraafotos2021/items/2021_84_40_4_0029_00062933: entrance cross-check.
 *
 * Matched corresponding corners in the obliques with their STAC camera
 * matrices. Heights relative to 44.6 m DVR90, rounded to ~0.3–0.5 m.
 * The hall rises from a valley at y=22.5, height 8.6, to 13.1 on the
 * north and 10.6 on the south. The six lights sit on the north plane.
 * Entrance ridge ~13.2 including its frame, glazing foot 2.4, deck and
 * frame thickness estimated. Wing slopes fall toward the ribbon windows
 * as the author described. High/low pairs: north 9.3/7.2, west 9/7,
 * east 8.8/7 and south 8.9/7.2. The flat east and south ends read 6.5
 * and 6.3. Keep the author's flush 6.4 m links and two equal steps to
 * the dark aula (7.6, 8.8), consistent with the annex and roof corners.
 * The terrace edge reads ~4.6 including parapet. Window pitch, doors,
 * ribs, stairs, rooflight sizes and plant positions estimated from photos.
 * The ground at each façade is estimated from glazing sills and Mapterhorn
 * (https://mapterhorn.com/). Only one storey is visible on the north arm.
 *
 * Look-only (not relied on for measurements): two photos of the entrance
 * from the plaza, supplied by the model's author, licence unknown, probably
 * the school's own. They showed what to look for (the pointed roof, the
 * black gable frame, the piers, the glass band, the spiral stair) and the
 * gable's lopsided outline: curved on the north side, on the south a
 * vertical edge to about half the rise and a straight slope to the apex,
 * as the author also described it. Positions and heights were measured in
 * the skråfotos above. A Street View capture was offered and not used.
 *
 * Ground: the map stands the model on the lowest ground under its
 * footprint (44.25 m on Mapterhorn) less 0.3 m, so everything is raised by
 * lift = 0.65 m and the walls run down to y = 0; the uphill walls sink into
 * the slope. Masses on higher ground carry it as `ground`, so their windows,
 * plinths and doors start on their own ground
 * (`bun tools/terrain.ts check birkerod-gymnasium`).
 *
 * Doubts: the 2025 west-looking frame (2025_84_40_5_0044_00003651_100mm)
 * didn't register and isn't used; the pavilion's north side is drawn as a
 * circular arc and its south side's knee at half the rise, its glass band's
 * extent and pier spacing are estimated. Partly hidden doors and the upper
 * stair landings are simplified. No night photos: windows and the gable
 * glow as any school's would, the roof glazing and rooflights stay dark.
 *
 * Left out: minor rooftop plant, the sign lettering on the hall's west wall and
 * on the west wing, flag poles, bicycle stands and paving (the map's).
 */
import { box, dome, railing, writeBuilding, type Band, type Building, type Mass, type Parts } from './birkerod-gymnasium-kit'
import type { V3 } from './mesh'

// Two-storey wings: ribbons on the sunny faces, punched windows on the east wing's north face.
const ribbons = (...sides: Band['sides']): Band[] => [
  { z: [0.85, 3.0], sides, kind: 'ribbon', frame: 'dark', pitch: 1.2, margin: 0.2 },
  { z: [4.25, 6.55], sides, kind: 'ribbon', frame: 'dark', pitch: 1.2, margin: 0.2 },
]
const punched = (...sides: Band['sides']): Band[] => [
  { z: [1.2, 2.5], sides, kind: 'punched', width: 1.3, pitch: 3.6 },
  { z: [4.3, 5.6], sides, kind: 'punched', width: 1.3, pitch: 3.6 },
]
const curtain = (z: [number, number], ...sides: Band['sides']): Band[] => [{ z, sides, kind: 'curtain', pitch: 1.6, margin: 0.3, frame: 'dark' }]

// The entrance pavilion: footprint, its ground, the top of its glazed ground floor, spring and apex.
const PAV = { x0: -51.5, x1: -33.6, y0: 1.8, y1: 9.1, ground: 2.4, deck: 6.0, spring: 6.6, apex: 12.9 }

const masses: Mass[] = [
  // The hall under its butterfly roof, and its low surround.
  { name: 'hall', r: [-30.2, 10.0, -4.4, 43.2], h: 13.1,
    roof: { kind: 'butterfly', at: 22.5, valley: 8.6, y0: 10.6, y1: 13.1 },
    bands: [...curtain([6.7, 12.8], 'n'), { z: [6.65, 10.3], sides: ['s'], kind: 'ribbon', pitch: 1.3, frame: 'dark' }] },
  { name: 'aisle-w', r: [-38.4, 9.1, -30.2, 45.6], h: 6.4, ground: 2.7,
    bands: [{ z: [0.85, 3.0], sides: ['w'], kind: 'ribbon', pitch: 1.3, frame: 'dark' }] },
  { name: 'strip-n', r: [-30.2, 43.2, 1.6, 45.6], h: 6.4, ground: 3.3,
    bands: [{ z: [0.85, 2.6], sides: ['n'], kind: 'punched', width: 2.5, pitch: 6.7 }] },
  { name: 'link-n', r: [-4.4, 25.2, 1.6, 43.2], h: 6.4 },
  { name: 'junction', r: [-4.4, 10, 4.6, 25.2], h: 6.4 },
  { name: 'junction-n', r: [4.6, 23, 9, 25.2], h: 6.4 },
  { name: 'junction-s', r: [4.6, 10, 6.1, 11.7], h: 6.4, bands: curtain([0.3, 6.0], 'e') },
  { name: 'north-arm', r: [1.6, 25.2, 10.2, 50], h: 9.3, ground: 3.2,
    roof: { kind: 'mono', low: 'e', drop: 2.1 }, panelled: ['e'],
    bands: [{ z: [1.05, 3.65], sides: ['e'], kind: 'ribbon', frame: 'dark', pitch: 1.2, margin: 0.2 }] },
  { name: 'east-root', r: [4.6, 11.7, 8.4, 20.5], h: 8.8, roof: { kind: 'mono', low: 's', drop: 1.8 } },
  { name: 'east-wing', r: [8.4, 11.7, 67.1, 20.5], h: 8.8, roof: { kind: 'mono', low: 's', drop: 1.8 }, bands: ribbons('s'), panelled: ['s'] },
  { name: 'east-wing-flat', r: [4.6, 20.5, 67.1, 23], h: 6.4, bands: punched('n') },
  { name: 'east-nub', r: [67.1, 15.8, 70.3, 23], h: 6.4, bands: curtain([0.3, 6], 's') },
  { name: 'east-end', r: [48.7, 23, 67.1, 30.8], h: 4.2, wall: 'dark', bands: curtain([0.3, 3.6], 'n') },
  { name: 'west-wing', r: [-46.5, -6, -6.9, 1.8], h: 9, roof: { kind: 'mono', low: 's', drop: 2 }, bands: ribbons('s'), panelled: ['s'] },
  { name: 'south-wing', r: [-1.4, -50.1, 7, 0.3], h: 8.9, roof: { kind: 'mono', low: 'e', drop: 1.7 }, bands: ribbons('e'), panelled: ['e'] },
  { name: 'south-stub', r: [-4.3, -53, 2.9, -50.1], h: 6.4 },
  { name: 'spine', r: [-30.2, 1.8, 6.1, 10], h: 6.4, bands: curtain([0.3, 6], 'e') },
  { name: 'spine-w', r: [-33.6, 1.8, -30.2, 9.1], h: 6.4 },
  { name: 'spine-s', r: [-1.4, 0.3, 6.1, 1.8], h: 6.4, bands: curtain([0.3, 6], 'e') },
  { name: 'centre-s', r: [-6.9, -6, -1.4, 1.8], h: 6.4 },
  { name: 'entrance', r: [PAV.x0, PAV.y0, PAV.x1, PAV.y1], h: PAV.apex, roof: { kind: 'pointed', spring: PAV.spring }, hidden: true },
  { name: 'sw-corner', r: [-6.9, -13.2, -1.4, -6.0], h: 6.4 },
  { name: 'south-link', r: [-4.3, -50.1, -1.4, -13.2], h: 6.4 },
  // The domed glass block and its annexes.
  { name: 'dome-block', r: [-29.1, -43.0, -4.3, -23.1], h: 8.8, wall: 'dark', bands: curtain([0.4, 8.15], 'n', 's', 'w', 'e') },
  { name: 'annex-n', r: [-21.8, -23.1, -4.3, -16.8], h: 7.6, wall: 'dark', bands: [...curtain([0.45, 2.85], 'n'), ...curtain([4.1, 6.85], 'n')] },
  { name: 'annex-s', r: [-21.9, -49.2, -4.3, -43.0], h: 7.6, wall: 'dark', bands: [...curtain([0.45, 2.85], 's'), ...curtain([4.1, 6.85], 's')] },
  { name: 'step', r: [-12.6, -16.8, -4.3, -13.2], h: 6.4, bands: [{ z: [0.9, 2.6], sides: ['n', 'w'], kind: 'ribbon' }, { z: [3.7, 5.6], sides: ['n', 'w'], kind: 'ribbon' }] },
]

// Domed rooflights on the glass block, read off the nadir image (centre one larger).
const DOMES: [number, number, number][] = [
  [-19.4, -27.3, 1.1], [-14.2, -25.6, 1.1], [-17.7, -31.9, 1.5],
  [-23.2, -33.4, 1.1], [-10.6, -30.7, 1.1], [-14.2, -38.2, 1.1],
]
// Rooflights on the hall roof (two rows) and the spine's three glazed strips.
const HALL_LIGHTS: [number, number][] = [[-28.1, 32.2], [-21.1, 32.2], [-13.9, 32.2], [-6.5, 32.2], [-24.7, 26.1], [-10.4, 26.1]]
const SPINE_STRIPS: [number, number][] = [[-29.8, -23.2], [-22.6, -16.0], [-15.3, -7.0]]

/** Two triangles with an explicit normal, so Part.tri winds them to face it. */
function face4(p: Parts[keyof Parts], a: V3, b: V3, c: V3, d: V3, n: V3) {
  p.tri(a, b, c, undefined, undefined, undefined, [n, n, n])
  p.tri(a, c, d, undefined, undefined, undefined, [n, n, n])
}

/**
 * The entrance pavilion. Its roof profile across y is lopsided: on the north
 * (glazed) side a circular arc, tangent to the vertical at the spring, rises
 * to the apex; on the south side the frame runs straight up to about half
 * the rise and then straight to the apex.
 */
function pavilion(P: Parts, detail: boolean) {
  const { x0, x1, y0, y1, ground: g, deck, spring, apex } = PAV
  const w = y1 - y0, hw = w / 2, yc = (y0 + y1) / 2
  const R = (hw * hw + (apex - spring) ** 2) / (2 * hw)
  const seg = detail ? 10 : 6
  // The profile at offset 0, from the south spring over the apex down to the north spring.
  const knee = spring + (apex - spring) * 0.5
  const a = Math.acos((R - hw) / R)
  const base: [number, number][] = [[y0, spring], [y0, knee], [yc, apex]]
  for (let i = seg - 1; i >= 0; i--) {
    const t = (a * i) / seg
    base.push([y1 - R + R * Math.cos(t), spring + R * Math.sin(t)])
  }
  // Offset outward (+) or inward (-): each segment moved along its normal, corners where neighbours meet.
  const segN = (p: [number, number], q: [number, number]): [number, number] => {
    const dy = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dy, dz)
    return [-dz / l, dy / l]
  }
  const profile = (off: number): { y: number; z: number }[] => base.map((v, i) => {
    if (i === 0 || i === base.length - 1) {
      const n = i === 0 ? segN(base[0], base[1]) : segN(base[i - 1], base[i])
      return { y: v[0] + n[0] * off, z: v[1] }
    }
    const n1 = segN(base[i - 1], v), n2 = segN(v, base[i + 1])
    const k = 1 + n1[0] * n2[0] + n1[1] * n2[1]
    return { y: v[0] + ((n1[0] + n2[0]) / k) * off, z: v[1] + ((n1[1] + n2[1]) / k) * off }
  })
  const outer = profile(0.25), inner = profile(-0.45)
  const normalOf = (p: { y: number; z: number }, q: { y: number; z: number }): V3 => {
    const n = segN([p.y, p.z], [q.y, q.z])
    return [0, n[0], n[1]]
  }
  const front = x0 - 0.2

  // Glazed ground floor behind the deck's edge, dark below its ground.
  const gx0 = x0 + 0.5, gy0 = y0 + 0.5, gy1 = y1 - 0.5
  for (const [a, b, n] of [
    [[gx0, gy1], [gx0, gy0], [-1, 0]], [[gx0, gy0], [x1, gy0], [0, -1]], [[x1, gy1], [gx0, gy1], [0, 1]],
  ] as [[number, number], [number, number], [number, number]][]) {
    const N: V3 = [n[0], n[1], 0]
    face4(P.dark, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], g], [a[0], a[1], g], N)
    face4(P.window, [a[0], a[1], g], [b[0], b[1], g], [b[0], b[1], deck], [a[0], a[1], deck], N)
  }
  // The deck under the upper floor: a dark band, its soffit, and the floor slab's edge.
  box(P.dark, front, y0 - 0.25, deck, x1, y1 + 0.25, spring)
  P.dark.quad([front, y1 + 0.25, deck], [x1, y1 + 0.25, deck], [x1, y0 - 0.25, deck], [front, y0 - 0.25, deck])
  // Pale concrete piers along the north side and at the gable, leaning out towards the top.
  const piers: [number, number, number][] = [[x0 + 0.3, y0 + 0.2, -1], [x0 + 0.3, y1 - 0.2, 1]]
  for (let x = x0 + 2.6; x < x1 - 3; x += 2.5) piers.push([x, y1 - 0.2, 1])
  for (const [px, py, dir] of piers) {
    const lean = 0.25 * dir, hx = 0.22, hy = 0.16
    const b: V3[] = [[px - hx, py - hy, 0], [px + hx, py - hy, 0], [px + hx, py + hy, 0], [px - hx, py + hy, 0]]
    const t: V3[] = b.map(([x, y]) => [x, y + lean, deck])
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      P.trim.quad(b[i], b[j], t[j], t[i])
    }
  }

  // The roof shell: dark cladding, with a glass band on the north side mid-length.
  const glass = [x0 + 5.0, x0 + 11.5]
  const spans: [number, number, boolean][] = [[front, glass[0], false], [glass[0], glass[1], true], [glass[1], x1, false]]
  for (const [xa, xb, glazed] of spans) {
    for (let i = 0; i < outer.length - 1; i++) {
      const p = outer[i], q = outer[i + 1]
      const north = (p.y + q.y) / 2 > yc
      const part = glazed && north && i < outer.length - 2 ? P.glass : P.dark
      const nm = normalOf(p, q)
      face4(part, [xa, p.y, p.z], [xb, p.y, p.z], [xb, q.y, q.z], [xa, q.y, q.z], nm)
    }
  }
  // The panel array follows the straight south pitch.
  const panel = (x: number, t: number): V3 => [
    x, outer[1].y + t * (outer[2].y - outer[1].y) - 0.025,
    outer[1].z + t * (outer[2].z - outer[1].z) + 0.025,
  ]
  const count = detail ? 9 : 1
  for (let i = 0; i < count; i++) {
    const xa = front + 0.45 + i * (x1 - front - 0.8) / count
    const xb = xa + (x1 - front - 0.8) / count - 0.09
    P.roof.quad(panel(xa, 0.06), panel(xb, 0.06), panel(xb, 0.94), panel(xa, 0.94))
  }
  // The gable: a heavy black frame around a tall window wall.
  const W: V3 = [-1, 0, 0]
  for (let i = 0; i < outer.length - 1; i++) {
    face4(P.dark, [front, outer[i].y, outer[i].z], [front, outer[i + 1].y, outer[i + 1].z], [front, inner[i + 1].y, inner[i + 1].z], [front, inner[i].y, inner[i].z], W)
    P.window.tri([front + 0.05, yc, spring], [front + 0.05, inner[i].y, inner[i].z], [front + 0.05, inner[i + 1].y, inner[i + 1].z], undefined, undefined, undefined, [W, W, W])
  }
  // The back end, where the pavilion rises above the corridor.
  const E: V3 = [1, 0, 0]
  for (let i = 0; i < outer.length - 1; i++) P.dark.tri([x1, yc, spring], [x1, outer[i].y, outer[i].z], [x1, outer[i + 1].y, outer[i + 1].z], undefined, undefined, undefined, [E, E, E])

  if (!detail) return
  // Gable glazing bars: mullions about 1.2 m apart, two transoms, in the frame's black.
  const fx = front - 0.03
  // The glazing's top edge at y: the highest point of the inner profile there.
  const innerZ = (y: number) => {
    let z = spring
    for (let i = 0; i < inner.length - 1; i++) {
      const p = inner[i], q = inner[i + 1]
      if (Math.abs(q.y - p.y) < 1e-6 || y < Math.min(p.y, q.y) || y > Math.max(p.y, q.y)) continue
      z = Math.max(z, p.z + ((q.z - p.z) * (y - p.y)) / (q.y - p.y))
    }
    return z
  }
  for (let y = y0 + 1.3; y < y1 - 1.0; y += 1.2) face4(P.dark, [fx, y - 0.06, spring], [fx, y + 0.06, spring], [fx, y + 0.06, innerZ(y + 0.06)], [fx, y - 0.06, innerZ(y - 0.06)], W)
  for (const z of [9.0, 11.2]) {
    let ya = y0 + 0.45, yb = y1 - 0.45
    while (innerZ(ya) < z && ya < yc) ya += 0.05
    while (innerZ(yb) < z && yb > yc) yb -= 0.05
    face4(P.dark, [fx, yb, z - 0.07], [fx, ya, z - 0.07], [fx, ya, z + 0.07], [fx, yb, z + 0.07], W)
  }
  // The roof glass band's ribs.
  for (let x = glass[0] + 1.3; x < glass[1] - 0.5; x += 1.3) {
    for (let i = 2; i < outer.length - 2; i++) {
      const p = outer[i], q = outer[i + 1]
      const nm = normalOf(p, q), o = 0.04
      face4(P.dark, [x - 0.05, p.y + nm[1] * o, p.z + nm[2] * o], [x + 0.05, p.y + nm[1] * o, p.z + nm[2] * o], [x + 0.05, q.y + nm[1] * o, q.z + nm[2] * o], [x - 0.05, q.y + nm[1] * o, q.z + nm[2] * o], nm)
    }
  }
  for (let y = gy0 + 1; y < gy1; y += 1.1) box(P.dark, gx0 - 0.05, y - 0.055, g, gx0, y + 0.055, deck)
  box(P.dark, gx0 - 0.05, gy0, g + 2.45, gx0, gy1, g + 2.57)
  box(P.roof, x0 + 1.7, y0 - 0.3, deck - 0.14, x0 + 2.7, y0, deck)
  spiral(P, x0 + 2.2, y0 - 1.3, 1.1, g, deck, Math.PI / 2)
}

// Open treads and a continuous handrail terminating at the landing.
function spiral(P: Parts, x: number, y: number, radius: number, ground: number, landing: number, exit: number) {
  box(P.roof, x - 0.11, y - 0.11, 0, x + 0.11, y + 0.11, landing + 1)
  const steps = Math.ceil((landing - ground) / 0.21)
  const point = (i: number, z: number): V3 => {
    const a = exit + (i / steps - 1) * Math.PI * 2.5
    return [x + radius * Math.cos(a), y + radius * Math.sin(a), z]
  }
  const rise = (landing - ground) / steps
  for (let i = 1; i <= steps; i++) {
    const z = ground + i * rise
    const [px, py] = point(i, z)
    P.roof.tri([x, y, z], point(i - 1, z), point(i, z))
    box(P.roof, px - 0.04, py - 0.04, z, px + 0.04, py + 0.04, z + 1)
    const rail: [V3, V3, V3, V3] = [point(i - 1, z + 0.9 - rise), point(i, z + 0.9), point(i, z + 1), point(i - 1, z + 1 - rise)]
    P.trim.quad(...rail)
    P.trim.quad(rail[3], rail[2], rail[1], rail[0])
  }
}

function hallStair(P: Parts, detail: boolean) {
  box(P.roof, -18.1, 43.2, 6.85, -16.5, 48.4, 7.1)
  P.dark.quad([-18.1, 43.25, 7.1], [-18.1, 43.25, 9.6], [-16.5, 43.25, 9.6], [-16.5, 43.25, 7.1])
  box(P.trim, -21.7, 45.6, 5.85, -19.1, 47.1, 6.05)
  if (detail) {
    for (const x of [-18.05, -16.55]) railing(P.roof, [x, 43.2], [x, 48.4], 7.1, 1, 1)
    spiral(P, -17.3, 49.5, 1.2, 3.5, 7.1, -Math.PI / 2)
  } else {
    box(P.roof, -17.5, 49.3, 0, -17.1, 49.7, 7.1)
    for (let i = 0; i < 6; i++) {
      const z = 4.1 + i * 0.6
      box(P.roof, -18.3, 48.4, z - 0.15, -16.3, 50.6, z)
    }
  }
}

const building: Building = {
  id: 'birkerod-gymnasium',
  name: 'Birkerød Gymnasium',
  anchor: [12.438969, 55.838472],
  bearing: 43,
  // Heights are above 44.6 m; the map's y = 0 is 0.3 m under the lowest ground under the footprint (44.25 m).
  lift: 0.65,
  masses,
  doors: [
    { mass: 'south-stub', side: 's', at: 1.45, width: 1.1, height: 2.3 },
    { mass: 'spine', side: 'e', at: 4.2, width: 2.5, height: 2.6 },
    { mass: 'strip-n', side: 'n', at: 22, width: 1.6, height: 2.4 },
  ],
  extras(P, detail, top) {
    pavilion(P, detail)
    hallStair(P, detail)
    box(P.dark, -30.2, 22.42, 8.6, -4.4, 22.58, 8.66)
    box(P.dark, -29.8, 3.35, 6.4, -7, 5.35, 6.48)
    if (detail) {
      spiral(P, -14, -15.5, 1.15, 0.1, 4, -Math.PI / 2)
      box(P.roof, -14.65, -16.8, 3.8, -13.35, -16.55, 4)
    }
    // Raised dark edges around the aula roof and its two lower shoulders.
    for (const [x, a, b, z] of [[-29.1, -43, -23.1, 8.8], [-21.8, -23.1, -16.8, 7.6], [-21.9, -49.2, -43, 7.6]]) {
      box(P.dark, x, a, z, x + 0.22, b, z + 0.28)
      for (const y of [a, b - 0.22]) box(P.dark, x, y, z, -4.3, y + 0.22, z + 0.28)
    }
    // The central dark recess interrupts the glazed west wall.
    P.dark.quad([-29.155, -29.8, 0.3], [-29.155, -36.3, 0.3], [-29.155, -36.3, 7.6], [-29.155, -29.8, 7.6])
    box(P.dark, -43.4, 0.35, 8.55, -37.5, 1.75, 9.45, P.glass)
    for (let i = 0; i < 8; i++) {
      const y = 12.5 + 3.9 * i
      box(P.trim, -32.9, y, 6.4, -31.8, y + 1.1, 6.65, P.glass)
    }
    for (const x of [48.7, 66.8]) box(P.dark, x, 23, 4.2, x + 0.3, 30.8, 4.6)
    box(P.dark, 48.7, 30.5, 4.2, 67.1, 30.8, 4.6)
    box(P.dark, -7.3, -21.1, 7.6, -4.7, -18.4, 8.3, P.glass)
    box(P.trim, -3.4, -52.1, 6.4, -2.0, -50.7, 6.7, P.glass)
    for (const [cx, cy, r] of DOMES) dome(P.dark, P.glass, cx, cy, 8.8, r, 0.35, r * 0.55, detail ? 16 : 8)
    // The sloping glass strip along the domed block's east side, rising towards the block's edge.
    const g0 = 8.8, g1 = 9.7, ux = -4.8, lx = -6.9, s0 = -41.5, s1 = -24.5
    const slope = Math.hypot(ux - lx, g1 - g0), up: V3 = [-(g1 - g0) / slope, 0, (ux - lx) / slope]
    face4(P.glass, [lx, s0, g0], [ux, s0, g1], [ux, s1, g1], [lx, s1, g0], up)
    face4(P.dark, [ux, s0, g0], [ux, s1, g0], [ux, s1, g1], [ux, s0, g1], [1, 0, 0])
    P.dark.tri([lx, s0, g0], [ux, s0, g0], [ux, s0, g1], undefined, undefined, undefined, [[0, -1, 0], [0, -1, 0], [0, -1, 0]])
    P.dark.tri([lx, s1, g0], [ux, s1, g0], [ux, s1, g1], undefined, undefined, undefined, [[0, 1, 0], [0, 1, 0], [0, 1, 0]])
    for (const [u0, u1] of SPINE_STRIPS) box(P.trim, u0, 3.5, 6.48, u1, 5.2, 6.75, P.glass)
    for (const [cx, cy] of HALL_LIGHTS) {
      const z = top(cx, cy)
      box(P.trim, cx - 1.35, cy - 0.85, z - 0.2, cx + 1.35, cy + 0.85, z + 0.32, P.glass)
    }
    if (!detail) return
    for (let i = 1; i < 12; i++) {
      const y = s0 + (s1 - s0) * i / 12
      face4(P.dark, [lx, y - 0.06, g0 + 0.04], [ux, y - 0.06, g1 + 0.04],
        [ux, y + 0.06, g1 + 0.04], [lx, y + 0.06, g0 + 0.04], up)
    }
    // Ducts on the flat link beside the north arm.
    box(P.roof, -2.9, 24.3, 6.4, -2.2, 31.7, 7.2)
    box(P.roof, -2.2, 24.3, 6.4, 3.3, 25, 7.2)
    box(P.trim, -4.2, 30.5, 6.4, 1.1, 32, 7.65, P.roof)
    for (const x of [21.5, 40, 55.8, 60.5]) box(P.roof, x, 21.3, 6.4, x + 0.55, 21.85, 7.25)
    for (const [a, b] of SPINE_STRIPS) {
      for (let x = a; x < b; x += 1.4) box(P.trim, x, 3.5, 6.75, x + 0.1, 5.2, 6.83)
    }
    // The roof terrace's railing on the east end block.
    const z = 4.2
    railing(P.trim, [48.9, 30.6], [66.9, 30.6], z, 1.1)
    railing(P.trim, [66.9, 23.2], [66.9, 30.6], z, 1.1)
    railing(P.trim, [48.9, 23.2], [48.9, 30.6], z, 1.1)
  },
}

await writeBuilding(building)
