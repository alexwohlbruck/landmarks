/**
 * Washington Place, 320 South Beretania Street, Honolulu (1844-47, built
 * for Captain John Dominis; home of Queen Liliʻuokalani, then the
 * governors' residence; National Historic Landmark) — original procedural
 * geometry, CC0-1.0, no textures.
 * bun generators/hnl-washington-place.ts   (writes the low and the detail GLB)
 *
 * Map frame: x east, y north, z up, metres; origin on the ground at the
 * anchor. Built turned to the house's own axes: catalog bearing 61.0 (the
 * outline's walls run at 61 / 151 degrees). Model -y is the makai front
 * (south-west, the drive from Beretania Street), +y mauka; +x is Waikīkī
 * (south-east), where the covered terrace wing runs out.
 * Anchor = area centroid of OSM way/67136077: -157.8567209, 21.3087390.
 *
 * Identity, in order: the square white two-storey house wrapped on three
 * sides by a two-storey lanai of square Tuscan columns, five bays a side,
 * with a balustrade along the upper lanai; the low hipped grey roof with
 * its small flat top and the little railed box at the peak; the projecting
 * one-storey entrance porch on the makai front with a railed balcony on
 * top; the long flat-roofed covered terrace wing to the Waikīkī side, on
 * square columns with a deep white entablature and parapet; the two-storey
 * service wing behind under its own lower hipped roofs.
 *
 * Evidence
 * - OSM way/67136077 (Washington Place, building=yes), 920 m²: the house
 *   with its lanai, the rear wing and the terrace wing in one outline, and
 *   way/1465488830 (building=roof, layer 1), the entrance porch's roof in
 *   front of it. The Von Holt Room part (way/1066217877) stands apart, off
 *   the outline, and the new governor's residence is a separate building;
 *   neither is modelled.
 * - HABS HI-6 measured drawings (2007, Davidson, McNatt, Schara), sheets
 *   10 and 11, Ewa, Makai, Waikiki and Mauka elevations at 1:48, scaled by
 *   their metre bar: lanai floor 0.7, first-storey columns to 4.2, upper
 *   lanai floor 4.75, upper columns to 7.8, eaves 8.74, roof peak 11.7,
 *   the railed box on top to 12.35; six columns (five bays) 3.66 m apart
 *   on the makai front; the main roof's flat top about 5 m across; the
 *   terrace wing's columns to 4.2 with a parapet to 5.7; the rear wing's
 *   eaves 8.1, its roofs to 9.4-10.7.
 * - Lidar: HI_NOAAMauiOahu_2_B20 (NOAA, flown 2020), 0.5 m grid, in the
 *   model frame (about 2 m off OSM, which is followed). Above the ground:
 *   main eaves 8.8, peak 12.0; the terrace wing flat at 5.6; the porch roof
 *   4.4; the rear wing 8.5-9.3.
 * - USGS NAIP: grey hipped roof, the terrace wing's white flat roof, the
 *   porch roof white.
 * - Colours from the photos: white walls #d8d6ce (they stand in the lanai's shade) and columns #fbfaf5,
 *   grey roof #8b8f8a, dark green shutters #44584a, flat roofs #cfcfc8.
 *
 * Photos and drawings (all evidence):
 *  - HABS HI-6 (HABS HI,2-HONLU,28-), Library of Congress via Commons,
 *    public domain: sheets 10 and 11 (Schara et al.), photos 28-3
 *    (south-west facade), 28-4 (south-east, covered terrace), 28-5 (east
 *    side), 28-6 (north-east rear), 28-7 (north-west side), Boucher; 28-44
 *    (ewa-mauka corner), Rosenthal
 *    https://commons.wikimedia.org/wiki/File:Ewa_and_Makai_elevations_-_Washington_Place,_320_South_Beretania_Street,_Honolulu,_Honolulu_County,_HI_HABS_HI,2-HONLU,28-_(sheet_10_of_16).png
 *  - Frank Schulenburg, "Washington Place, Oʻahu (2024)-L1004906.jpg",
 *    CC BY-SA 4.0 (front)
 *  - CaesarGJ, "Washington Place Honolulu HI.jpg", public domain (front
 *    corner)
 *
 * Doubts: the drawings show the rear wing's upper storey running some 5 m
 * further to the Waikīkī side, over the back of the terrace wing, than the
 * OSM outline does; the model keeps to OSM. The lanai depth (2.5 m) is
 * estimated; the rear wing's stepped roofs are drawn as two hips.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, onWall, walls, type XY } from './chi-aon-center'

const ID = 'hnl-washington-place'
const ANCHOR: [number, number] = [21.308739, -157.8567209]
const BEARING = 61.0

type Mat = { wall: Part; trim: Part; roof: Part; deck: Part; win: Part; shut: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const rect = (x0: number, y0: number, x1: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** A box between two corners; skip any of s, e, n, w (sides), t, b. */
function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, skip = 'b') {
  const c = rect(x0, y0, x1, y1)
  for (let i = 0; i < 4; i++) {
    if (skip.includes('senw'[i])) continue
    const a = c[i], b = c[(i + 1) % 4]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
  if (!skip.includes('t')) face(p, c.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (!skip.includes('b')) face(p, c.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
/** A flat panel on wall a→b (counter-clockwise ring, so it faces out). */
function pane(p: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, out = 0.04) {
  const { P, n } = onWall(a, b)
  face(p, [P(s0, z0, out), P(s1, z0, out), P(s1, z1, out), P(s0, z1, out)], [n[0], n[1], 0])
}
/** A hipped roof over a rectangle: eaves `oh` outside it at ze, top ring inset (ix, iy) at zt. */
function roof(m: Mat, x0: number, y0: number, x1: number, y1: number, ze: number, zt: number, ix: number, iy: number, oh = 0.5) {
  const E = rect(x0 - oh, y0 - oh, x1 + oh, y1 + oh)
  const T = rect(x0 + ix, y0 + iy, x1 - ix, y1 - iy)
  const out: XY[] = [[0, -1], [1, 0], [0, 1], [-1, 0]]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    const pts: V3[] = [[E[i][0], E[i][1], ze], [E[j][0], E[j][1], ze], [T[j][0], T[j][1], zt], [T[i][0], T[i][1], zt]]
    const q = pts.filter((v, k) => { const w = pts[(k + 1) % 4]; return Math.hypot(v[0] - w[0], v[1] - w[1], v[2] - w[2]) > 1e-6 })
    face(m.roof, q, [out[i][0], out[i][1], 1])
  }
  if (ix * 2 < x1 - x0 - 1e-6 && iy * 2 < y1 - y0 - 1e-6) cap(m.roof, T, zt)
  cap(m.trim, E, ze - 0.01, false)
  walls(m.trim, E, ze - 0.25, ze)
}
/** A square column with (detail) a base and a capital. */
function column(m: Mat, x: number, y: number, z0: number, z1: number, w: number, det: boolean) {
  const h = w / 2
  if (!det) { box(m.trim, x - h, y - h, z0, x + h, y + h, z1, 'bt'); return }
  box(m.trim, x - h - 0.06, y - h - 0.06, z0, x + h + 0.06, y + h + 0.06, z0 + 0.3, 'b')
  box(m.trim, x - h, y - h, z0 + 0.3, x + h, y + h, z1 - 0.25, 'bt')
  box(m.trim, x - h - 0.08, y - h - 0.08, z1 - 0.25, x + h + 0.08, y + h + 0.08, z1, 'b')
}

// ---- heights above the ground (HABS sheets 10, 11) ----
const FL = 0.7 // lanai floor
const C1 = 4.2 // first-storey column tops
const FL2 = 4.75 // upper lanai floor
const C2 = 7.8 // upper column tops
const EAVE = 8.74
const PEAK = 11.7
const BOX = 12.35
const TER = 4.2, TPAR = 5.7 // terrace wing: column tops, parapet
const REAVE = 8.1, RRIDGE = 9.6 // rear wing

// ---- plan ----
const MX0 = -19.3, MX1 = 1.2, MY0 = -13.2, MY1 = 7.0 // the house to the lanai's column line
const LD = 2.5 // lanai depth
const KX0 = MX0 + LD, KX1 = MX1 - LD, KY0 = MY0 + LD // the house's own walls
const BAY = (MX1 - MX0) / 5 // five bays a side on the front
const PX0 = -12.44, PX1 = -5.62, PY0 = -18.46 // the entrance porch (way/1465488830)
const TX0 = 2.28, TX1 = 25.58, TY0 = -9.58, TY1 = 4.18 // the terrace wing
const REAR: XY[] = [[KX0, MY1], [TX0, MY1], [TX0, 22.23], [-2.46, 22.21], [-2.46, 20.59], [-4.77, 20.58], [-4.78, 14.51], [-11.97, 14.48], [-11.98, 8.55], [KX0, 8.55]]

function house(m: Mat, det: boolean) {
  // the house's own walls inside the lanai
  const K = rect(KX0, KY0, KX1, MY1 - 0.06) // its north face stops short of the lanai plinth's, inside the rear wing
  walls(m.wall, K, 0, EAVE)
  // the lanai floor (a white plinth) and the upper lanai floor slab, round three sides
  walls(m.trim, rect(MX0, MY0, MX1, MY1), 0, FL)
  cap(m.trim, rect(MX0, MY0, MX1, MY1), FL)
  const ring = (z0: number, z1: number, d: number, p: Part, skip = '') => {
    box(p, MX0, MY0, z0, MX1, MY0 + d, z1, skip + 'n')
    box(p, MX0, MY0 + d, z0, MX0 + d, MY1, z1, skip + 'sn')
    box(p, MX1 - d, MY0 + d, z0, MX1, MY1, z1, skip + 'sn')
  }
  ring(C1, FL2, LD, m.trim, '')
  ring(C2, EAVE - 0.25, LD, m.trim, '') // the entablature round the lanai
  // the columns: six a side, along the three lanai sides
  const w = 0.42
  const cols: XY[] = []
  for (let i = 0; i <= 5; i++) cols.push([MX0 + 0.25 + ((MX1 - MX0 - 0.5) * i) / 5, MY0 + 0.25])
  for (let i = 1; i <= 5; i++) { const y = MY0 + 0.25 + ((MY1 - MY0 - 0.5) * i) / 5; cols.push([MX0 + 0.25, y], [MX1 - 0.25, y]) }
  for (const [x, y] of cols) { column(m, x, y, FL, C1, w, det); column(m, x, y, FL2, C2, w * 0.9, det) }
  // the upper lanai's balustrade
  const rail = (a: XY, b: XY) => {
    const { P, n } = onWall(a, b), L = onWall(a, b).L
    face(m.trim, [P(0, FL2, 0), P(L, FL2, 0), P(L, FL2 + 0.95, 0), P(0, FL2 + 0.95, 0)], [n[0], n[1], 0])
    face(m.trim, [P(0, FL2, -0.08), P(L, FL2, -0.08), P(L, FL2 + 0.95, -0.08), P(0, FL2 + 0.95, -0.08)], [-n[0], -n[1], 0])
    if (det) face(m.trim, [P(0, FL2 + 0.95, 0.04), P(L, FL2 + 0.95, 0.04), P(L, FL2 + 0.95, -0.12), P(0, FL2 + 0.95, -0.12)], [0, 0, 1])
  }
  rail([MX0 + 0.3, MY0 + 0.3], [MX1 - 0.3, MY0 + 0.3])
  rail([MX1 - 0.3, MY0 + 0.3], [MX1 - 0.3, MY1])
  rail([MX0 + 0.3, MY1], [MX0 + 0.3, MY0 + 0.3])
  // doors and windows on the house walls behind the lanai, with shutters upstairs
  const sides: [XY, XY][] = [[[KX0, KY0], [KX1, KY0]], [[KX1, KY0], [KX1, MY1]], [[KX0, MY1], [KX0, KY0]]]
  for (const [a, b] of sides) {
    const L = onWall(a, b).L, k = 4
    for (let q = 0; q < k; q++) {
      const s = (L * (q + 0.5)) / k
      pane(m.win, a, b, s - 0.6, s + 0.6, FL, FL + 2.7)
      pane(m.win, a, b, s - 0.6, s + 0.6, FL2 + 0.1, FL2 + 2.5)
      pane(m.shut, a, b, s - 1.25, s - 0.65, FL2 + 0.1, FL2 + 2.5, 0.05)
      pane(m.shut, a, b, s + 0.65, s + 1.25, FL2 + 0.1, FL2 + 2.5, 0.05)
      if (det) pane(m.trim, a, b, s - 0.75, s + 0.75, FL + 2.7, FL + 3.0, 0.06)
    }
  }
  // the front door with its fanlight
  const fa: XY = [KX0, KY0], fb: XY = [KX1, KY0], sF = (PX0 + PX1) / 2 - KX0
  pane(m.trim, fa, fb, sF - 1.1, sF + 1.1, FL, FL + 3.4, 0.03)
  pane(m.shut, fa, fb, sF - 0.75, sF + 0.75, FL, FL + 2.6, 0.06)
  pane(m.win, fa, fb, sF - 0.9, sF + 0.9, FL + 2.75, FL + 3.25, 0.06)
  // the hipped roof with its flat top and the railed box at the peak
  const ix = (MX1 - MX0) / 2 - 2.5, iy = (MY1 - MY0) / 2 - 2.5
  roof(m, MX0, MY0, MX1, MY1, EAVE, PEAK, ix + 0.5, iy + 0.5)
  const cx = (MX0 + MX1) / 2, cy = (MY0 + MY1) / 2
  box(m.trim, cx - 0.9, cy - 0.9, PEAK - 0.1, cx + 0.9, cy + 0.9, BOX)
  if (det) {
    box(m.trim, cx - 1.05, cy - 1.05, BOX, cx + 1.05, cy + 1.05, BOX + 0.08)
    // the dentil course under the eaves, as a band
    walls(m.trim, rect(MX0 - 0.12, MY0 - 0.12, MX1 + 0.12, MY1 + 0.12), C2 + 0.35, C2 + 0.6)
  }
}

function porch(m: Mat, det: boolean) {
  // the entrance porch: four columns, a flat roof with a railed balcony on it, steps
  box(m.trim, PX0, PY0, 0, PX1, MY0, FL, 'bn')
  for (const x of [PX0 + 0.3, PX1 - 0.3]) for (const y of [PY0 + 0.3, MY0 - 0.2]) column(m, x, y, FL, 3.6, 0.42, det)
  if (det) for (const x of [PX0 + 0.95, PX1 - 0.95]) column(m, x, PY0 + 0.3, FL, 3.6, 0.42, det)
  box(m.trim, PX0 - 0.1, PY0 - 0.1, 3.6, PX1 + 0.1, MY0, 4.4, 'bn')
  cap(m.trim, rect(PX0, PY0, PX1, MY0), 3.6, false)
  const r: [XY, XY][] = [[[PX0, PY0], [PX1, PY0]], [[PX1, PY0], [PX1, MY0]], [[PX0, MY0], [PX0, PY0]]]
  for (const [a, b] of r) {
    const { P, n, L } = onWall(a, b)
    face(m.trim, [P(0, 4.4, -0.05), P(L, 4.4, -0.05), P(L, 5.3, -0.05), P(0, 5.3, -0.05)], [n[0], n[1], 0])
    face(m.trim, [P(0, 4.4, -0.15), P(L, 4.4, -0.15), P(L, 5.3, -0.15), P(0, 5.3, -0.15)], [-n[0], -n[1], 0])
  }
  // the steps down to the drive
  const n = det ? 4 : 2
  for (let i = 0; i < n; i++) box(m.trim, PX0 + 0.6, PY0 - (i + 1) * 0.35, 0, PX1 - 0.6, PY0 - i * 0.35, FL - (i * FL) / n, 'bn')
}

function terrace(m: Mat, det: boolean) {
  // the covered terrace wing: floor, square columns round it, the deep entablature and parapet, a flat roof
  box(m.trim, TX0, TY0, 0, TX1, TY1, FL, 'bw')
  box(m.trim, TX0, TY0, TER, TX1, TY1, TPAR, 'w')
  cap(m.trim, rect(TX0, TY0, TX1, TY1), TER, false)
  cap(m.deck, rect(TX0 + 0.3, TY0 + 0.3, TX1 - 0.3, TY1 - 0.3), TPAR - 0.3)
  walls(m.trim, rect(TX0 + 0.3, TY0 + 0.3, TX1 - 0.3, TY1 - 0.3).reverse(), TPAR - 0.3, TPAR)
  const w = 0.45
  for (let i = 0; i <= 6; i++) {
    const x = TX0 + 0.4 + ((TX1 - TX0 - 0.8) * i) / 6
    column(m, x, TY0 + 0.35, FL, TER, w, det)
    column(m, x, TY1 - 0.35, FL, TER, w, det)
  }
  for (const y of [TY0 + 0.35 + (TY1 - TY0 - 0.7) / 3, TY0 + 0.35 + (2 * (TY1 - TY0 - 0.7)) / 3]) column(m, TX1 - 0.4, y, FL, TER, w, det)
  // the glazed garden room under the first bays, next to the house
  const gx = TX0 + (TX1 - TX0) / 3
  box(m.win, TX0, TY0 + 0.8, FL, gx, TY1 - 0.8, TER, 'bt')
  if (det) {
    for (let x = TX0 + 1; x < gx; x += 1.2) box(m.trim, x - 0.04, TY0 + 0.76, FL, x + 0.04, TY0 + 0.84, TER, 'bt')
    // the vents in the parapet
    for (const x of [TX0 + 5, TX0 + 11.5, TX0 + 18]) box(m.deck, x - 0.6, TY0 - 0.02, TER + 0.7, x + 0.6, TY0 + 0.05, TER + 1.0, 'bt')
  }
}

function rear(m: Mat, det: boolean) {
  walls(m.trim, REAR, 0, REAVE) // out in the sun, not shaded by a lanai
  // the wing's windows, two storeys, on its outer walls
  for (let i = 0; i < REAR.length; i++) {
    const a = REAR[i], b = REAR[(i + 1) % REAR.length]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 4 || i === 0) continue
    const k = Math.max(1, Math.round(L / 3.6)), sp = L / k
    for (let q = 0; q < k; q++) {
      const s = sp * (q + 0.5)
      pane(m.win, a, b, s - 0.55, s + 0.55, 1.4, 3.4)
      pane(m.win, a, b, s - 0.55, s + 0.55, 5.0, 7.0)
      if (det) pane(m.trim, a, b, s - 0.7, s + 0.7, 4.2, 4.5, 0.08)
    }
  }
  if (det) walls(m.trim, REAR.map(([x, y]) => [x, y] as XY), 4.2, 4.45)
  roof(m, -11.98, MY1, TX0, 14.5, REAVE, RRIDGE, 3.0, (14.5 - MY1) / 2, 0.45)
  roof(m, -4.78, 14.5, TX0, 22.23, REAVE, RRIDGE + 0.4, (TX0 + 4.78) / 2, 2.5, 0.45)
  roof(m, KX0, MY1, -11.98, 8.55, REAVE, REAVE + 0.4, 0.4, 0.4, 0.3)
}

function build(det: boolean): Mat {
  const m: Mat = { wall: new Part(), trim: new Part(), roof: new Part(), deck: new Part(), win: new Part(), shut: new Part() }
  house(m, det)
  porch(m, det)
  terrace(m, det)
  rear(m, det)
  return m
}

// floodlit at night from the lawn in front
const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.05 : p[1] < -8 ? 0.85 : 0.3)
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.wall, material: { ...finish('washington-place-white', 0xd8d6ce), floodlight: flood } },
    { part: m.trim, material: { ...finish('washington-place-trim', 0xfbfaf5), floodlight: flood } },
    { part: m.roof, material: finish('washington-place-roof', 0x8b8f8a) },
    { part: m.deck, material: finish('washington-place-flat-roof', 0xcfcfc8) },
    { part: m.win, material: PALETTE.window },
    { part: m.shut, material: finish('washington-place-shutter', 0x44584a) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  const glb = writeGlb('Washington Place', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: BOX,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
