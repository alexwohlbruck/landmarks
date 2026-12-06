/**
 * The Ilikai Hotel, 1777 Ala Moana Boulevard, Honolulu (John Graham &
 * Associates, 1964; the tower whose top-floor lanai opens the original
 * Hawaii Five-O titles) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/hnl-ilikai.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 0 (model +y north).
 * Anchor = the hub of the Y, from the lidar: -157.8385175, 21.2843057.
 *
 * What makes it recognisable: a white Y-plan slab tower of three long
 * arms meeting at a hub, every floor wrapped in a continuous balcony with
 * a pale teal railing panel, so the whole tower reads as fine horizontal
 * stripes; above the hub a set-back penthouse and a wider cantilevered
 * crown (the top-floor restaurant), and a teal glass elevator shaft
 * running up a re-entrant corner of the Y.
 *
 * Evidence
 * - OSM: the tower way/61720479 (building:part, 28 levels, height 76),
 *   the penthouse way/501944970 (76-82 m) and crown way/501944969
 *   (82-85 m, hipped). They sit inside the large outline way/90966505,
 *   tagged "The Modern Honolulu", which also covers the neighbouring hotel
 *   and the shared podium; this model draws the tower and its own podium parts.
 * - Lidar: USGS 3DEP USGS_LPC_HI_Oahu_2012_LAS_2015, 0.5 m grid. Ground
 *   about 2.5 m over ground_min. Above ground: arm roofs 75-77 m with
 *   72-74 m at the parapet edges, the hub's crown 85-89 m, a plant
 *   housing to about 91 m. Arms about 20 m wide. The OSM outline fits the
 *   lidar roof best moved 10 m east and 2 m south, and is used so moved.
 * - Published: 30 storeys (Wikipedia), 28 levels in OSM; 76 m.
 * - Estimated from the photos against those heights: a 6 m lobby storey,
 *   then 26 floors of about 2.65 m; balconies 1.5 m deep with a 0.6 m
 *   white slab edge and a 0.95 m railing, white with teal panels on the
 *   lower floors; the elevator shaft 3 m
 *   square, rising to the crown.
 * - Colours from the photos: white render and slab edges, pale teal
 *   railing panels and elevator shaft, darker glass behind the balconies.
 *
 * Photos (all evidence):
 *  - Ilikai Hotel & Luxury Suites (1).jpg, Fuzheado, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Ilikai_Hotel_%26_Luxury_Suites_(1).jpg
 *  - Ilikai Hotel & Luxury Suites.jpg, DestinationFearFan, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Ilikai_Hotel_%26_Luxury_Suites.jpg
 *  - hawaii-2011-20110124-IMG_8768.jpg, roland, CC BY 2.0 (from the
 *    Hilton lagoon) https://www.flickr.com/photos/35034347371@N01/5395322636
 *  - Sailing out of the Ala Wai, Eric Tessmer, CC BY 2.0 (aerial)
 *    https://www.flickr.com/photos/71856730@N04/21863417708
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the drawn terrain is flat here.
 *
 * Low model: the Y tower with a balcony slab edge and railing band on
 * every floor all round, the lobby storey, the penthouse, the cantilevered
 * crown and its roof, the plant housing, the elevator shaft.
 * Detail model adds: balcony dividers, the crown's window band and
 * fascia, the elevator's cab and frame lines, roof plant.
 *
 * Also drawn: the tower's own low podium and lobby parts (way/501944972,
 * 8 m; way/501944973, 9 m; way/501944974, 7 m; OSM heights, the first and
 * last agreeing with the lidar), moved with the tower.
 * Left out: the wider outline way/90966505 (it spans the neighbouring
 * hotel too), the pool deck, the Hilton Hawaiian Village next door.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hnl-ilikai'
const ANCHOR: [number, number] = [21.2843057, -157.8385175]
const BEARING = 0

type P2 = [number, number]
const TOWER: P2[] = [[-20.9, 46.7], [-11.8, 14.3], [-10.2, 8.1], [-25.1, -7.7], [-51.7, -35.9], [-35.1, -50.6], [-21.0, -35.0], [-15.3, -29.1], [-10.8, -23.9], [3.7, -9.5], [9.8, -10.8], [53.3, -18.4], [61.8, -20.1], [65.6, -0.4], [30.0, 7.9], [19.8, 10.8], [13.3, 12.8], [9.7, 15.5], [7.5, 23.3], [5.7, 30.6], [4.9, 33.6], [0.5, 48.9], [-0.4, 51.6]]
const PENT: P2[] = [[13.3, 12.8], [9.7, 15.5], [-11.8, 14.3], [-10.2, 8.1], [-25.1, -7.7], [-10.8, -23.9], [3.7, -9.5], [9.8, -10.8]]
const CROWN: P2[] = [[-10.8, -27.7], [-29.4, -6.8], [-13.1, 8.9], [-15.2, 15.7], [12.0, 18.8], [16.5, 14.2], [12.2, -16.1], [4.5, -12.7]]
const LOBBY = 6.0, FL = 2.65, NF = 26, ROOF = LOBBY + NF * FL // 74.9
const BAL = 1.5

// The tower's own podium and lobby parts, moved with the tower (+10 E, -2 N)
const POD: { P: P2[]; h: number }[] = [
  { h: 8, P: [[-25.3, -27.1], [-3.6, -46.2], [43.3, -16.4], [-0.2, -8.8], [-6.3, -7.5], [-20.8, -21.9]] }, // way/501944972
  { h: 9, P: [[-5.1, 35.6], [13.3, 42.4], [10.8, 49.9], [8.7, 49.1], [7.9, 51.6], [2.5, 49.8], [0.9, 54.6], [-9.5, 50.9]] }, // way/501944973
  { h: 7, P: [[-2.5, 25.3], [2.0, 20.8], [6.5, 16.2], [9.8, 12.8], [20.0, 9.9], [25.9, 30.6], [15.7, 39.0], [-4.3, 32.6]] }, // way/501944974
].map(({ P, h }) => ({ h, P: P.map(([x, y]) => [x + 10, y - 2] as P2) }))

type M = { white: Part; teal: Part; glass: Part; roof: Part; dark: Part; rail: Part }

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = 'b') {
  if (!skip.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1])
  if (!skip.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (!skip.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (!skip.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (!skip.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
}
const area = (P: P2[]) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0) / 2
/** Counter-clockwise copy. */
const ccw = (P: P2[]) => (area(P) < 0 ? [...P].reverse() : P)
/** Outward offset by d with mitred corners (miter capped). */
function offset(P: P2[], d: number): P2[] {
  const n = P.length
  return P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: P2 = [e1[1], -e1[0]], n2: P2 = [e2[1], -e2[0]]
    let m: P2 = norm([n1[0] + n2[0], n1[1] + n2[1]])
    const c = m[0] * n1[0] + m[1] * n1[1]
    const k = d / Math.max(c, 0.35)
    return [p[0] + m[0] * k, p[1] + m[1] * k]
  })
}
const norm = ([x, y]: P2): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
/** Vertical walls of a CCW polygon. */
function walls(p: Part, P: P2[], z0: number, z1: number) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
}
/** A flat cap, triangulated by ear clipping (simple polygons). */
function cap(p: Part, P: P2[], z: number, up = true) {
  const idx = P.map((_, i) => i), tris: number[][] = []
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i - 1 + idx.length) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      if (cross(P[i0], P[i1], P[i2]) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        if (cross(P[i0], P[i1], P[j]) >= 0 && cross(P[i1], P[i2], P[j]) >= 0 && cross(P[i2], P[i0], P[j]) >= 0) { ok = false; break }
      }
      if (!ok) continue
      tris.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx)
  for (const t of tris) face(p, t.map((i) => [P[i][0], P[i][1], z] as V3), [0, 0, up ? 1 : -1])
}

function build(det: boolean): M {
  const m: M = { white: new Part(), teal: new Part(), glass: new Part(), roof: new Part(), dark: new Part(), rail: new Part() }
  const T = ccw(TOWER), TB = offset(T, BAL), TS = offset(T, BAL + 0.08)

  // ---- the tower: glass walls behind the balconies, white lobby storey
  walls(m.white, T, 0, LOBBY)
  walls(m.glass, T, LOBBY, ROOF)
  // a white parapet and the roof
  walls(m.white, TB, ROOF, ROOF + 1.2)
  walls(m.white, offset(T, BAL - 0.3), ROOF + 0.3, ROOF + 1.2)
  cap(m.roof, T, ROOF + 0.3)
  // every floor: the white slab edge and the teal railing panel
  for (let f = 0; f < NF; f++) {
    const z = LOBBY + f * FL
    // a deep white slab edge and a white railing (teal glass panels on
    // the lower floors, as in the photos), leaving a narrow dark recess
    walls(m.white, TS, z - 0.15, z + 0.45)
    walls(f < 9 ? m.teal : m.rail, TB, z + 0.45, z + 1.4)
    if (det) cap(m.white, TS.map(([x, y]) => [x, y] as P2), z + 0.45)
  }
  if (det) {
    // slender balcony dividers every ~4 m, set back behind the railings
    for (let i = 0; i < T.length; i++) {
      const a = T[i], b = T[(i + 1) % T.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.round(L / 4)), e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]]
      for (let k = 1; k < n; k++) {
        const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t
        const q: V3[] = [[x, y, LOBBY], [x + o[0] * 0.9, y + o[1] * 0.9, LOBBY], [x + o[0] * 0.9, y + o[1] * 0.9, ROOF], [x, y, ROOF]]
        face(m.white, q, [e[0], e[1], 0]); face(m.white, q, [-e[0], -e[1], 0])
      }
    }
  }

  // ---- the podium and lobby blocks under and beside the tower
  for (const { P, h } of POD) {
    const Q = ccw(P)
    walls(m.white, Q, 0, h)
    walls(m.glass, offset(Q, 0.07), 0.6, 3.4)
    if (det) walls(m.white, offset(Q, 0.15), h - 0.9, h + 0.4)
    cap(m.roof, Q, h)
  }

  // ---- penthouse, crown, plant
  const PN = ccw(PENT), CR = ccw(CROWN)
  walls(m.white, PN, ROOF, 81.5)
  if (det) for (let z = ROOF + 1.5; z < 81; z += 2.6) walls(m.glass, offset(PN, 0.08), z, z + 1.4)
  else walls(m.glass, offset(PN, 0.08), ROOF + 1.6, 80.5)
  // the cantilevered crown: soffit, a glass band, a white fascia, the roof
  cap(m.white, CR, 81.5, false)
  walls(m.glass, CR, 81.5, 84.3)
  walls(m.white, offset(CR, 0.3), 84.3, 85.6)
  cap(m.roof, offset(CR, 0.3), 85.6)
  if (det) for (let i = 0; i < CR.length; i++) {
    const a = CR[i], b = CR[(i + 1) % CR.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2.5))
    for (let k = 1; k < n; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / n, y = a[1] + ((b[1] - a[1]) * k) / n
      box(m.white, x - 0.08, x + 0.08, y - 0.08, y + 0.08, 81.5, 84.3, 't')
    }
  }
  box(m.white, -6, 7, -4, 6, 85.6, 88.8)
  if (det) for (const [x, y] of [[-12, 2], [5, 12], [-4, -16]]) box(m.dark, x - 1.5, x + 1.5, y - 1, y + 1, 85.6, 87)

  // ---- the glass elevator shaft in the south re-entrant corner (E and SW arms)
  {
    const cx = 3.7 - 1.0, cy = -9.5 - 3.2
    box(m.teal, cx - 1.6, cx + 1.6, cy - 1.6, cy + 1.6, 0, 82.5)
    if (det) {
      for (let z = 6; z < 82; z += 5.3) box(m.white, cx - 1.65, cx + 1.65, cy - 1.65, cy + 1.65, z, z + 0.15, 'bt')
      box(m.dark, cx - 1.2, cx + 1.2, cy - 1.7, cy - 1.62, 40, 42.4, 'bt')
    }
  }
  return m
}

const MAXH = 88.8
function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.white, material: finish('render-white', 0xf1f0ea) },
    { part: m.teal, material: finish('railing-teal', 0xc3e0dc) },
    { part: m.glass, material: PALETTE.window },
    { part: m.roof, material: finish('roof-grey', 0xb4b2ab) },
    { part: m.dark, material: finish('plant-dark', 0x4a4d50) },
    { part: m.rail, material: finish('railing-white', 0xe6e9e4) },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Ilikai Hotel', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: MAXH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
