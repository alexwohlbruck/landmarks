/**
 * ʻAnaha, 1108 Auahi Street, Ward Village, Honolulu (Solomon Cordwell
 * Buenz, 2017) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/hnl-anaha.ts   (writes the low and the detail GLB)
 *
 * Map frame: x, y, z up, metres, catalog bearing 32.7: the tower's long
 * axis. Model +y runs NNE (mauka), -y faces Auahi Street, +x is ESE.
 * Anchor = the middle of the tower as the lidar shows it:
 * -157.852205, 21.293597.
 *
 * What makes it recognisable: a slim dark teal glass slab of about forty
 * floors, its faces broken into stacks of six or seven floors that jog in
 * and out against each other, wrapped by a continuous pale slab edge or
 * balcony band at every floor, with a few silver vertical seams where the
 * stacks meet; a dark grey crown; beside it the wide garage podium with
 * the amenity deck on its roof and the glass-bottomed pool cantilevered
 * out over Auahi Street.
 *
 * Evidence
 * - OSM: way/423701816 (building=apartments, 40 levels, height 120), which
 *   covers the tower and its podium, and its parts: the tower
 *   way/1116596727 (40 levels, 120 m) and the six-level podium
 *   relation/14925683 (outer way/1116596728).
 * - Lidar: the 2012 USGS Oahu survey predates the tower; this uses NOAA
 *   HI_NOAAMauiOahu_2_B20 (a later topobathy survey), 1 m grid, read in
 *   the model frame: the tower x -14..13, y -27..27, its roof 124-125 m
 *   with a central penthouse to 129-130 m; the podium 25-28 m (the deck,
 *   with planters and cabanas up to 37 m) west of the tower and over a
 *   wide block to its north. A strip just east of the tower has no
 *   returns (in the tower's scan shadow).
 * - Estimated from the photos against those heights: a 6 m lobby storey,
 *   then 39 floors of about 3 m; the stacks of six or seven floors jogging
 *   about 0.6 m; the corners cut back 2 m; the crown 2 m of dark grey.
 * - The pool: its place on the deck edge over Auahi Street and its size
 *   (about 18 x 6.5 m, 1.5 m deep) are estimates; the lidar shows no
 *   returns from water, and none of the open photos shows the pool.
 * - Colours from the photos: dark teal-grey glass, silver-white bands and
 *   seams, dark grey crown, grey podium; the slab edges read grey-silver against the glass,
 *   the seams brighter.
 *
 * Photos (all evidence):
 *  - Looking up at Anaha, Honolulu, Hawaii.jpg, Daniel Ramirez, CC BY 2.0
 *    (the bands and the curved balcony edges)
 *    https://commons.wikimedia.org/wiki/File:Looking_up_at_Anaha,_Honolulu,_Hawaii.jpg
 *  - Anaha from Kaka'ako Waterfront Park.jpg, The Eloquent Peasant,
 *    CC BY-SA 4.0 (the finished tower from the south-west)
 *    https://commons.wikimedia.org/wiki/File:Anaha_from_Kaka%27ako_Waterfront_Park.jpg
 *  - Anaha as seen from Magic Island (27788799603).jpg, Daniel Ramirez,
 *    CC BY 2.0 (under construction: the slab edges and the stacks)
 *    https://commons.wikimedia.org/wiki/File:Anaha_as_seen_from_Magic_Island_(27788799603).jpg
 *  No look-only sources. No commercial imagery.
 *
 * Elevation 0; the walls run down to the lowest drawn ground under the
 * podium.
 *
 * Low model: the tower stacks with bands every third floor (calmer at 80 px), the seams,
 * the crown and penthouse, the podium with its glazed street storey and
 * deck parapet, the pool.
 * Detail model adds: a band at every floor, the lobby mullions, the
 * podium's screen panels, the pool's frame.
 *
 * Left out: the deck's planters, cabanas and trees, the neighbouring
 * buildings east of the tower.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'

const ID = 'hnl-anaha'
const ANCHOR: [number, number] = [21.293597, -157.852205]
const BEARING = 32.7

type P2 = [number, number]
type M = { glass: Part; band: Part; slab: Part; crown: Part; pod: Part; pool: Part }

const TX0 = -14, TX1 = 13, TY0 = -27, TY1 = 27, CH = 2.0
const LOBBY = 6, FL = 3.0, FLOORS = 39, ROOF = LOBBY + FLOORS * FL + 2, PH = 130
const PODIUM = 25.5
// the podium wraps the tower's west and north sides; the tower stands to the ground on Auahi Street
const PODP: P2[] = [[-47, -27], [-14.6, -27], [-14.6, 27.6], [19, 27.6], [32, 60], [36, 74], [-17, 88], [-22, 60], [-32, 40], [-42, 10]]
// stacks: [first floor, last floor (exclusive), dx, dy]
const STACKS: [number, number, number, number][] = [[0, 6, 0, 0], [6, 13, 0.6, -0.4], [13, 19, -0.3, 0.5], [19, 26, 0.5, 0.3], [26, 32, -0.5, -0.3], [32, 39, 0.3, 0.6]]

function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
const area = (P: P2[]) => P.reduce((s, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return s + x * v - u * y }, 0) / 2
const ccw = (P: P2[]) => (area(P) < 0 ? [...P].reverse() : P)
const norm = ([x, y]: P2): P2 => { const l = Math.hypot(x, y) || 1; return [x / l, y / l] }
function offset(P: P2[], d: number): P2[] {
  const n = P.length
  return P.map((p, i) => {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]
    const e1 = norm([p[0] - a[0], p[1] - a[1]]), e2 = norm([b[0] - p[0], b[1] - p[1]])
    const n1: P2 = [e1[1], -e1[0]], n2: P2 = [e2[1], -e2[0]]
    const m = norm([n1[0] + n2[0], n1[1] + n2[1]]), c = m[0] * n1[0] + m[1] * n1[1]
    return [p[0] + (m[0] * d) / Math.max(c, 0.35), p[1] + (m[1] * d) / Math.max(c, 0.35)]
  })
}
function walls(p: Part, P: P2[], z0: number, z1: number) {
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = P[(i + 1) % P.length]
    face(p, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1]], [b[1] - a[1], a[0] - b[0], 0])
  }
}
function cap(p: Part, P: P2[], z: number, up = true) {
  const Q = ccw(P), idx = Q.map((_, i) => i), tris: number[][] = []
  const cross = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let guard = 0
  while (idx.length > 3 && guard++ < 5000) {
    let cut = false
    for (let i = 0; i < idx.length; i++) {
      const i0 = idx[(i - 1 + idx.length) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]
      if (cross(Q[i0], Q[i1], Q[i2]) <= 1e-9) continue
      let ok = true
      for (const j of idx) {
        if (j === i0 || j === i1 || j === i2) continue
        if (cross(Q[i0], Q[i1], Q[j]) >= 0 && cross(Q[i1], Q[i2], Q[j]) >= 0 && cross(Q[i2], Q[i0], Q[j]) >= 0) { ok = false; break }
      }
      if (!ok) continue
      tris.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break
    }
    if (!cut) break
  }
  if (idx.length === 3) tris.push(idx)
  for (const t of tris) face(p, t.map((i) => [Q[i][0], Q[i][1], z] as V3), [0, 0, up ? 1 : -1])
}
/** The tower plan with cut corners, shifted by dx, dy and grown by g. */
function plan(dx = 0, dy = 0, g = 0): P2[] {
  const x0 = TX0 + dx - g, x1 = TX1 + dx + g, y0 = TY0 + dy - g, y1 = TY1 + dy + g, c = CH
  return [[x0 + c, y0], [x1 - c, y0], [x1, y0 + c], [x1, y1 - c], [x1 - c, y1], [x0 + c, y1], [x0, y1 - c], [x0, y0 + c]]
}
/** A band: a thin ring slab round P from z to z + h, standing out by d. */
function band(p: Part, P: P2[], z: number, h: number, d: number) {
  const O = offset(ccw(P), d)
  walls(p, O, z, z + h)
  const Q = ccw(P)
  for (let i = 0; i < Q.length; i++) {
    const a = Q[i], b = Q[(i + 1) % Q.length], A = O[i], B = O[(i + 1) % O.length]
    face(p, [[a[0], a[1], z + h], [b[0], b[1], z + h], [B[0], B[1], z + h], [A[0], A[1], z + h]], [0, 0, 1])
    face(p, [[a[0], a[1], z], [b[0], b[1], z], [B[0], B[1], z], [A[0], A[1], z]], [0, 0, -1])
  }
}

function build(det: boolean): M {
  const m: M = { glass: new Part(), band: new Part(), slab: new Part(), crown: new Part(), pod: new Part(), pool: new Part() }

  // ---- the podium: garage with a glazed street storey, the amenity deck on top
  const P = ccw(PODP)
  walls(m.pod, P, 4.5, PODIUM)
  walls(m.glass, offset(P, -0.4), 0, 4.5)
  band(m.band, P, 4.3, 0.5, 0.3)
  cap(m.pod, P, PODIUM)
  // the deck parapet / glass railing
  walls(m.band, P, PODIUM, PODIUM + 1.1)
  walls(m.band, offset(P, -0.15), PODIUM, PODIUM + 1.1)
  if (det) {
    // screen panels on the garage walls: pale vertical fins every 4 m
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]), e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]]
      for (let u = 2; u < L - 1; u += 4) {
        const q = (s: number, z: number): V3 => [a[0] + e[0] * (u + s) + o[0] * 0.05, a[1] + e[1] * (u + s) + o[1] * 0.05, z]
        face(m.band, [q(-0.2, 5), q(0.2, 5), q(0.2, PODIUM - 0.5), q(-0.2, PODIUM - 0.5)], [o[0], o[1], 0])
      }
    }
  }

  // ---- the pool, cantilevered over Auahi Street from the deck edge
  {
    const x0 = -42, x1 = -24, y0 = TY0 - 6.5, y1 = TY0 + 2, zt = PODIUM + 1.2, zb = PODIUM - 0.3
    const B: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
    walls(m.pool, B, zb, zt)
    cap(m.pool, B, zb, false)
    cap(m.pool, [[x0 + 0.4, y0 + 0.4], [x1 - 0.4, y0 + 0.4], [x1 - 0.4, y1 - 0.4], [x0 + 0.4, y1 - 0.4]], zt - 0.15)
    // the rim
    band(m.band, [[x0 + 0.4, y0 + 0.4], [x1 - 0.4, y0 + 0.4], [x1 - 0.4, y1 - 0.4], [x0 + 0.4, y1 - 0.4]], zt - 0.15, 0.15, 0.4)
    if (det) for (let x = x0 + 3; x < x1; x += 3) face(m.band, [[x - 0.08, y0 - 0.03, zb], [x + 0.08, y0 - 0.03, zb], [x + 0.08, y0 - 0.03, zt], [x - 0.08, y0 - 0.03, zt]], [0, -1, 0])
  }

  // ---- the tower
  // lobby storey, set back under the first stack
  walls(m.glass, plan(0, 0, -0.6), 0, LOBBY)
  if (det) {
    const L = plan(0, 0, -0.55)
    for (let i = 0; i < L.length; i++) {
      const a = L[i], b = L[(i + 1) % L.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), e = norm([b[0] - a[0], b[1] - a[1]]), o: P2 = [e[1], -e[0]]
      for (let u = 1.5; u < len; u += 3) {
        const q = (s: number, z: number): V3 => [a[0] + e[0] * (u + s) + o[0] * 0.05, a[1] + e[1] * (u + s) + o[1] * 0.05, z]
        face(m.band, [q(-0.06, 0), q(0.06, 0), q(0.06, LOBBY), q(-0.06, LOBBY)], [o[0], o[1], 0])
      }
    }
  }
  // the stacks
  const zf = (f: number) => LOBBY + f * FL
  for (const [f0, f1, dx, dy] of STACKS) {
    const S = plan(dx, dy)
    walls(m.glass, S, zf(f0), zf(f1))
    cap(m.band, S, zf(f0), false)
    for (let f = f0; f < f1; f++) {
      if (!det && f % 3) continue
      band(m.slab, S, zf(f), 0.22, det ? 0.3 : 0.25)
    }
    // the silver seams where this stack's faces meet the cut corners
    for (const [x, y, nx, ny] of [[S[1][0], S[1][1], 0.7, -0.7], [S[3][0], S[3][1], 0.7, 0.7], [S[5][0], S[5][1], -0.7, 0.7], [S[7][0], S[7][1], -0.7, -0.7]] as const) {
      face(m.band, [[x - ny * 0.15 + nx * 0.04, y + nx * 0.15 + ny * 0.04, zf(f0)], [x + ny * 0.15 + nx * 0.04, y - nx * 0.15 + ny * 0.04, zf(f0)], [x + ny * 0.15 + nx * 0.04, y - nx * 0.15 + ny * 0.04, zf(f1)], [x - ny * 0.15 + nx * 0.04, y + nx * 0.15 + ny * 0.04, zf(f1)]], [nx, ny, 0])
    }
    // the ledge where a stack overhangs the one below
    cap(m.band, S, zf(f1))
  }
  // the crown and the penthouse
  const top = STACKS[STACKS.length - 1], C = plan(top[2], top[3])
  walls(m.crown, C, zf(FLOORS), ROOF)
  cap(m.pod, C, ROOF)
  const PHP: P2[] = [[-10.5, -21], [10.5, -21], [10.5, 21], [-10.5, 21]]
  walls(m.crown, PHP, ROOF, PH)
  cap(m.pod, PHP, PH)
  return m
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.glass, material: windowVariant(2, 0x445e6a) },
    { part: m.band, material: finish('band-silver', 0xe4e6e3) },
    { part: m.slab, material: finish('slab-edge', 0xb4bcc0) },
    { part: m.crown, material: finish('crown-grey', 0x5b6166) },
    { part: m.pod, material: finish('podium-grey', 0xb9b7b0) },
    { part: m.pool, material: PALETTE.glass },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('ʻAnaha', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: PH,
  })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) { save(false); save(true) }
