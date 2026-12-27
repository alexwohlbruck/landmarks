/**
 * Cathedral of All Souls and its parish house, Biltmore Village, Asheville
 * (Richard Morris Hunt, 1896) — original procedural geometry, CC0-1.0, no
 * textures.
 * bun generators/avl-cathedral-all-souls.ts   (writes the low and the detail GLB)
 *
 * Also exports the small framed-geometry helpers avl-biltmore-depot.ts uses.
 *
 * Map frame: x, y, z up, metres; catalog bearing 8.5, so the porch faces +y.
 * Anchor = centroid of OSM way/486273042, whose one outline covers the church,
 * the 1920s wings and the parish house. They join above ground, so they are
 * one model.
 *
 * What makes it recognisable: the big square crossing tower under a steep
 * tiled pyramid, with four brick pinnacles rising through its bracketed eaves;
 * steep red-tile gables on three sides sweeping down to a wide, low porch on
 * brick piers; the half cone over the round apse; brown-grey pebbledash with
 * toothed red-brick surrounds; bells hung under the timbered north gable.
 *
 * Evidence
 * - Lidar: USGS 3DEP NC_Phase5_Buncombe_2017, 0.5 m grid, moved 1.8 m north to
 *   sit on the OSM outline. y = 0 is 1.1 m over its ground_min. Measured:
 *   tower eaves 19.3 and 12.8 m wide, apex 28.6, cross 31+, pinnacles 24.9;
 *   church ridges 14.8, steep slopes breaking at 6.5 to eaves at 3.6; cone
 *   eave 6.3, radius 6.2; robing room 7.1; wings 6.8-7.3; parish house ridge
 *   9.1, eaves 4.0, its three dormers a side at 8.1.
 * - Published: National Register nomination (plan, materials, the parish house
 *   built detached and joined by one-storey wings in 1925-30)
 *   https://files.nc.gov/ncdcr/nr/BN0156.pdf
 * - Photo-scaled: every opening, pier, buttress, truss, bracket and cross.
 * - Condition: flooded in September 2024; still standing and awaiting interior
 *   restoration in 2026 (WLOS, 828 News Now). Modelled as it stands.
 *
 * Photos (all evidence)
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53417479035.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53417479035.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53417043766.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53417043766.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53417048611.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53417048611.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53417212583.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53417212583.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53417362639.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53417362639.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53416118142.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53416118142.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53417206963.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53417206963.jpg
 *  - The Cathedral of All Souls, Biltmore Village, Asheville, NC - 53416126207.jpg, w_lemay, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:The_Cathedral_of_All_Souls,_Biltmore_Village,_Asheville,_NC_-_53416126207.jpg
 *  - All Souls Episcopal Church.jpg, Upstateherd, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:All_Souls_Episcopal_Church.jpg
 *  - All Souls Episcopal Church, Asheville, North Carolina - View to Entrance Porch 2020.jpg, Carol M. Highsmith, Public domain
 *    https://commons.wikimedia.org/wiki/File:All_Souls_Episcopal_Church,_Asheville,_North_Carolina_-_View_to_Entrance_Porch_2020.jpg
 *  - All Souls Episcopal Cathedral, Biltmore Village, Asheville, NC Sept 2011 - exterior.jpg, David Wilson, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:All_Souls_Episcopal_Cathedral,_Biltmore_Village,_Asheville,_NC_Sept_2011_-_exterior.jpg
 *  - All Souls Episcopal Church and Parish House.jpg, Elisa.rolle, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:All_Souls_Episcopal_Church_and_Parish_House.jpg
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * Doubts: no open photo shows the cloister, the south wing, or the parish
 * house's south end and its long sides below the dormers; their roofs are from
 * lidar and their windows estimated. Trees hide the east half of the south
 * wing from the lidar, so its length there follows OSM. The apse's window
 * spacing is read from two oblique photos.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'avl-cathedral-all-souls'
export type P2 = [number, number]

/** A local plan frame: its origin in the model and its turn, degrees counter-clockwise. */
export type Frame = { at: (p: V3) => V3; dir: (n: V3) => V3 }
export function frame(ox: number, oy: number, deg = 0): Frame {
  const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180)
  return { at: ([x, y, z]) => [ox + x * c - y * s, oy + x * s + y * c, z], dir: ([x, y, z]) => [x * c - y * s, x * s + y * c, z] }
}
/** A flat convex face, wound to look along n. */
export function face(p: Part, f: Frame, local: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  local.forEach((a, i) => {
    const b = local[(i + 1) % local.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  })
  const q = (gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? local : [...local].reverse()).map(f.at)
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A convex counter-clockwise plan extruded, with its top; `top` below 1 tapers it. */
export function prism(p: Part, f: Frame, P: P2[], z0: number, z1: number, bottom = false, top = 1) {
  const c: P2 = [P.reduce((s, q) => s + q[0], 0) / P.length, P.reduce((s, q) => s + q[1], 0) / P.length]
  const T = P.map(([x, y]): P2 => [c[0] + (x - c[0]) * top, c[1] + (y - c[1]) * top])
  P.forEach((a, i) => {
    const j = (i + 1) % P.length, b = P[j]
    const pts: V3[] = [[...a, z0], [...b, z0], [...T[j], z1], [...T[i], z1]]
    face(p, f, top > 0 ? pts : pts.slice(0, 3), [b[1] - a[1], a[0] - b[0], 0])
  })
  if (top > 0) face(p, f, T.map(([x, y]) => [x, y, z1] as V3), [0, 0, 1])
  if (bottom) face(p, f, P.map(([x, y]) => [x, y, z0] as V3), [0, 0, -1])
}
export const rectPlan = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
export function box(p: Part, f: Frame, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false) {
  prism(p, f, rectPlan(Math.min(x0, x1), Math.max(x0, x1), Math.min(y0, y1), Math.max(y0, y1)), z0, z1, bottom)
}
/** A shape [u, z] on a wall through c with outward normal n, u to the right seen from outside, standing d proud. */
export function onWall(p: Part, f: Frame, c: P2, n: P2, shape: P2[], d: number, from = 0) {
  const l = Math.hypot(...n), nx = n[0] / l, ny = n[1] / l
  const at = ([u, z]: P2, o: number): V3 => [c[0] - ny * u + nx * o, c[1] + nx * u + ny * o, z]
  face(p, f, shape.map((s) => at(s, d)), [nx, ny, 0])
  if (d - from < 0.08) return
  let area = 0
  shape.forEach((a, i) => { const b = shape[(i + 1) % shape.length]; area += a[0] * b[1] - a[1] * b[0] })
  const s = Math.sign(area)
  shape.forEach((a, i) => {
    const b = shape[(i + 1) % shape.length], du = (b[1] - a[1]) * s, dz = (a[0] - b[0]) * s
    face(p, f, [at(a, from), at(b, from), at(b, d), at(a, d)], [-ny * du, nx * du, dz])
  })
}
export const rect = (w: number, z0: number, z1: number, u = 0): P2[] => [[u - w / 2, z0], [u + w / 2, z0], [u + w / 2, z1], [u - w / 2, z1]]
export const arch = (w: number, z0: number, top: number, seg: number, u = 0): P2[] => {
  const r = w / 2, a: P2[] = [[u - r, z0], [u + r, z0]]
  for (let i = 0; i <= seg; i++) { const t = (Math.PI * i) / seg; a.push([u + r * Math.cos(t), top - r + r * Math.sin(t)]) }
  return a
}
/** A straight bar between two points of a wall, w wide. */
export const bar = (a: P2, b: P2, w: number): P2[] => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * (w / 2), z = ((b[0] - a[0]) / l) * (w / 2)
  return [[a[0] - x, a[1] - z], [b[0] - x, b[1] - z], [b[0] + x, b[1] + z], [a[0] + x, a[1] + z]]
}
/** Roof facets given thickness: the covering on top, timber below and along every free edge. */
export function roof(cover: Part, under: Part, f: Frame, facets: V3[][], t = 0.25) {
  const key = (a: V3) => a.map((v) => v.toFixed(3)).join()
  const count = new Map<string, number>()
  const edge = (a: V3, b: V3) => [key(a), key(b)].sort().join('|')
  for (const q of facets) q.forEach((a, i) => { const k = edge(a, q[(i + 1) % q.length]); count.set(k, (count.get(k) ?? 0) + 1) })
  const drop = (a: V3): V3 => [a[0], a[1], a[2] - t]
  for (const q of facets) {
    face(cover, f, q, [0, 0, 1]); face(under, f, q.map(drop), [0, 0, -1])
    const cx = q.reduce((s, a) => s + a[0], 0) / q.length, cy = q.reduce((s, a) => s + a[1], 0) / q.length
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      if (count.get(edge(a, b))! > 1) return
      let n: V3 = [b[1] - a[1], a[0] - b[0], 0]
      if (n[0] * ((a[0] + b[0]) / 2 - cx) + n[1] * ((a[1] + b[1]) / 2 - cy) < 0) n = [-n[0], -n[1], 0]
      face(under, f, [a, b, drop(b), drop(a)], n)
    })
  }
}
/** A pitched roof with its ridge along local x; h0 and h1 set the hips in from each end (0 for a gable). */
export function pitched(x0: number, x1: number, y0: number, y1: number, ze: number, zr: number, h0 = 0, h1 = 0): V3[][] {
  const y = (y0 + y1) / 2, a: V3 = [x0 + h0, y, zr], b: V3 = [x1 - h1, y, zr]
  const out: V3[][] = [[[x0, y0, ze], [x1, y0, ze], b, a], [[x1, y1, ze], [x0, y1, ze], a, b]]
  if (h0) out.push([[x0, y1, ze], [x0, y0, ze], a])
  if (h1) out.push([[x1, y0, ze], [x1, y1, ze], b])
  return out
}
/** A square rod between two points, for ridge tiles, struts and finials. */
export function rod(p: Part, f: Frame, a: V3, b: V3, w: number) {
  const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), h = Math.hypot(d[0], d[1])
  const s: V3 = h > 1e-6 ? [-d[1] / h, d[0] / h, 0] : [1, 0, 0]
  const u: V3 = [(d[1] * s[2] - d[2] * s[1]) / l, (d[2] * s[0] - d[0] * s[2]) / l, (d[0] * s[1] - d[1] * s[0]) / l]
  const at = (o: V3, i: number, j: number): V3 => [0, 1, 2].map((k) => o[k] + (s[k] * i + u[k] * j) * (w / 2)) as V3
  for (const [n, c] of [[s, [[1, -1], [1, 1]]], [u, [[1, 1], [-1, 1]]], [s.map((v) => -v), [[-1, 1], [-1, -1]]], [u.map((v) => -v), [[-1, -1], [1, -1]]]] as [V3, P2[]][])
    face(p, f, [at(a, ...c[0]), at(b, ...c[0]), at(b, ...c[1]), at(a, ...c[1])], n)
  const ring = (o: V3) => [at(o, -1, -1), at(o, 1, -1), at(o, 1, 1), at(o, -1, 1)]
  face(p, f, ring(b), d); face(p, f, ring(a), [-d[0], -d[1], -d[2]])
}

const MX = -14.05 // the church's axis in the model
const CH = frame(MX, 0) // church: x across, y north along the nave
const TY = 13.9 // the crossing tower's centre
const RIDGE = 14.8, BREAK = 5.6, BZ = 6.5, EAVE = 10.9, EZ = 3.6

function build(det: boolean) {
  const m = { tile: new Part(), brick: new Part(), pebble: new Part(), timber: new Part(), window: new Part(), stone: new Part() }
  const A = det ? 10 : 6
  const both = (g: (s: 1 | -1) => void) => { g(1); g(-1) }
  const tiled = (f: Frame, facets: V3[][], t = 0.25) => roof(m.tile, m.timber, f, facets, t)
  const crest = (f: Frame, a: V3, b: V3) => { if (det) rod(m.tile, f, a, b, 0.32) }
  /** A round-headed window in its brick surround, on its stone sill. */
  const lancet = (f: Frame, c: P2, n: P2, u: number, w: number, z0: number, z1: number, b = 0.42) => {
    onWall(m.brick, f, c, n, arch(w + 2 * b, z0 - (det ? 0.3 : 0), z1 + b, A, u), 0.04)
    if (det) for (let k = 0, z = z0 + 0.1; z < z1 - w / 2 - 0.3; z += 0.8, k++) onWall(m.brick, f, c, n, rect(w + 2 * b + 0.36, z, z + 0.4, u), 0.03)
    onWall(m.window, f, c, n, arch(w, z0, z1, A, u), 0.07)
    if (det) onWall(m.timber, f, c, n, rect(w, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, u), 0.1, 0.05)
    onWall(m.stone, f, c, n, rect(w + 0.3, z0 - 0.25, z0, u), det ? 0.2 : 0.07)
  }
  /** The low leaded windows: a pair of lights in a dark frame, on a deep stone sill. */
  const leaded = (f: Frame, c: P2, n: P2, u: number, w: number, z0: number, z1: number, lights = 2) => {
    if (det) onWall(m.timber, f, c, n, rect(w + 0.24, z0, z1 + 0.12, u), 0.04)
    for (let i = 0; i < (det ? lights : 1); i++) {
      const k = det ? lights : 1, lw = w / k
      onWall(m.window, f, c, n, rect(lw - (det ? 0.14 : 0), z0 + 0.04, z1, u - w / 2 + lw * (i + 0.5)), 0.07)
    }
    onWall(m.stone, f, c, n, rect(w + 0.4, z0 - 0.35, z0, u), det ? 0.2 : 0.07)
  }
  const cross = (f: Frame, x: number, y: number, z: number, h: number, face3d: boolean) => {
    rod(m.timber, f, [x, y, z - 0.2], [x, y, z + h], det ? 0.12 : 0.18)
    const c = z + h * 0.68, r = h * 0.28, w = det ? 0.1 : 0.16
    rod(m.timber, f, [x - r * 1.3, y, c], [x + r * 1.3, y, c], w)
    if (face3d) rod(m.timber, f, [x, y - r * 1.3, c], [x, y + r * 1.3, c], w)
    if (det) for (let i = 0; i < 8; i++) {
      const at = (j: number): V3 => [x + Math.cos((j * Math.PI) / 4) * r * 0.75, y, c + Math.sin((j * Math.PI) / 4) * r * 0.75]
      rod(m.timber, f, at(i), at(i + 1), 0.09)
    }
  }
  /** Bargeboards and the open timber truss in the head of a gable. */
  const truss = (f: Frame, c: P2, n: P2, half: number, foot: number, top: number, collar: number, drop = 0.95) => {
    const slope = (top - foot) / half
    both((s) => onWall(m.timber, f, c, n, [[0, top], [s * half, foot], [s * (half - 0.05), foot - 0.35], [s * Math.max(0, half - drop / slope - 0.35), foot - 0.1], [0, top - drop]], 0.14, -0.1))
    const w = (top - collar) / slope
    onWall(m.timber, f, c, n, rect(2 * w - 0.3, collar - 0.32, collar + (det ? 0.05 : 0.2)), 0.12, -0.1)
    onWall(m.timber, f, c, n, rect(0.32, collar, top - 0.6), 0.1, det ? -0.1 : 0.1)
    both((s) => onWall(m.timber, f, c, n, bar([0, collar + 0.1], [s * w * 0.56, collar + (top - collar) * 0.4], 0.26), 0.09, det ? -0.08 : 0.09))
  }

  // ---- the crossing tower
  const T = frame(MX, TY)
  box(m.brick, T, -5.4, 5.4, -5.4, 5.4, 0, 12.7)
  box(m.pebble, T, -5.3, 5.3, -5.3, 5.3, 12.7, 19.2)
  both((a) => both((b) => {
    // clasping buttresses, thicker below the shoulder, rising through the roof as pinnacles
    prism(m.brick, T, rectPlan(...(a > 0 ? [4.05, 5.95] : [-5.95, -4.05]) as P2, ...(b > 0 ? [4.05, 5.95] : [-5.95, -4.05]) as P2), 0, 13.1)
    prism(m.brick, T, rectPlan(...(a > 0 ? [4.05, 5.95] : [-5.95, -4.05]) as P2, ...(b > 0 ? [4.05, 5.95] : [-5.95, -4.05]) as P2), 13.1, 13.8, false, 0.82)
    box(m.brick, T, a * 4.15, a * 5.65, b * 4.15, b * 5.65, 13.1, 18.9)
    if (det) { // the little tiled gablet on the corner of each buttress
      const c = frame(MX + a * 5.95, TY + b * 5.95, (Math.atan2(b, a) * 180) / Math.PI)
      prism(m.brick, c, rectPlan(-0.5, 0.18, -0.36, 0.36), 0, 12.7)
      tiled(c, pitched(-0.7, 0.3, -0.5, 0.5, 12.6, 13.5), 0.1)
    }
    const P = frame(MX + a * 4.7, TY + b * 4.7)
    box(m.brick, P, -0.62, 0.62, -0.62, 0.62, 19, 21.9)
    box(m.brick, P, -0.54, 0.54, -0.54, 0.54, 21.9, 23.4)
    if (det) { box(m.brick, P, -0.7, 0.7, -0.7, 0.7, 21.75, 21.95, true); box(m.brick, P, -0.66, 0.66, -0.66, 0.66, 23.15, 23.4, true) }
    if (det) for (const n of [[1, 0], [-1, 0], [0, 1], [0, -1]] as P2[]) onWall(m.timber, P, [n[0] * 0.54, n[1] * 0.54], n, rect(0.28, 22.1, 23), 0.04)
    prism(m.tile, P, rectPlan(-0.82, 0.82, -0.82, 0.82), 23.4, 24.75, true, 0.12)
    if (det) rod(m.tile, P, [0, 0, 24.6], [0, 0, 25.05], 0.26)
  }))
  for (const n of [[0, 1], [1, 0], [0, -1], [-1, 0]] as P2[]) {
    const c: P2 = [n[0] * 5.3, n[1] * 5.3]
    both((s) => lancet(T, c, n, s * 1.8, 1.2, 14.4, 17.1))
    // the band of tiles where the brick base stops
    const L = frame(MX, TY, (Math.atan2(n[1], n[0]) * 180) / Math.PI - 90)
    face(m.tile, L, [[-4.1, 5.75, 12.55], [4.1, 5.75, 12.55], [4.1, 5.3, 13.2], [-4.1, 5.3, 13.2]], [0, 1, 1])
    face(m.brick, L, [[-4.1, 5.75, 12.55], [4.1, 5.75, 12.55], [4.1, 5.4, 12.45], [-4.1, 5.4, 12.45]], [0, 0, -1])
    const N = det ? 13 : 7
    for (let i = 0; i < N; i++) { const x = -5.4 + (10.8 * i) / (N - 1), w = det ? 0.17 : 0.24; box(m.timber, L, x - w, x + w, 5.2, 6.15, 18.55, 19.05, true) }
  }
  const E = 6.4, K = 4.6, up = (r: number, z: number): V3[] => [[-r, -r, z], [r, -r, z], [r, r, z], [-r, r, z]]
  const e = up(E, 19.35), k = up(K, 20.15), apex: V3 = [0, 0, 28.6]
  tiled(T, [0, 1, 2, 3].flatMap((i) => { const j = (i + 1) % 4; return [[e[i], e[j], k[j], k[i]], [k[i], k[j], apex]] }), 0.3)
  k.forEach((p) => crest(T, [p[0], p[1], p[2] + 0.02], [0, 0, 28.6]))
  prism(m.timber, T, rectPlan(-0.3, 0.3, -0.3, 0.3), 28.2, 29, false, 0.2)
  cross(T, 0, 0, 28.8, 2.7, true)

  // ---- transepts: a steep gable to each side, three tall lights in each
  both((s) => {
    const R = frame(MX, TY, s > 0 ? 0 : 180)
    const prof: P2[] = [[0, RIDGE], [5, 7.9], [6.4, 6.4]]
    const side = (d: number): V3[][] => prof.slice(1).map(([y1, z1], i): V3[] => { const [y0, z0] = prof[i]; return [[4.4, d * y0, z0], [12, d * y0, z0], [12, d * y1, z1], [4.4, d * y1, z1]] })
    tiled(R, [...side(1), ...side(-1)], 0.28)
    crest(R, [5.4, 0, RIDGE + 0.05], [12, 0, RIDGE + 0.05])
    prism(m.brick, R, rectPlan(4.4, 11.1, -5.5, 5.5), 0, 7)
    onWall(m.pebble, R, [11.1, 0], [1, 0], [[-5.5, 0], [5.5, 0], [5.5, 7], [0, 14.4], [-5.5, 7]], 0.1)
    const c: P2 = [11.2, 0], n: P2 = [1, 0]
    both((q) => { onWall(m.brick, R, c, n, rect(0.8, 0, 6.9, q * 5.12), 0.08); if (det) for (let z = 1; z < 6.4; z += 1.1) onWall(m.brick, R, c, n, rect(1.2, z, z + 0.55, q * 4.92), 0.06) })
    onWall(m.brick, R, c, n, rect(9.6, 3.3, 3.6), 0.06)
    onWall(m.stone, R, c, n, rect(11, 0, 0.7), 0.12)
    both((q) => lancet(R, c, n, q * 2.05, 1.12, 3.9, 7.65, 0.46))
    lancet(R, c, n, 0, 1.12, 3.9, 8.15, 0.46)
    truss(R, [11.85, 0], n, 6.3, 6.45, RIDGE - 0.1, 11.6)
    both((q) => box(m.timber, R, 11.1, 11.9, q * 5.15 - 0.16, q * 5.15 + 0.16, 5.9, 6.9, true))
    cross(R, 11.7, 0, RIDGE, 1.9, false)
  })

  // ---- nave arm and its porch
  const steep = (y0: number, y1: number, half: number, z: number): V3[][] => [1, -1].map((s) => [[0, y0, RIDGE], [0, y1, RIDGE], [s * half, y1, z], [s * half, y0, z]] as V3[])
  tiled(CH, steep(18, 25.5, BREAK, BZ), 0.28)
  const GY = 24.9, PN = 29.3
  tiled(CH, [
    ...[1, -1].map((s) => [[s * BREAK, 19, BZ], [s * BREAK, GY, BZ], [s * EAVE, PN, EZ], [s * EAVE, 19, EZ]] as V3[]),
    [[-BREAK, GY, BZ], [BREAK, GY, BZ], [EAVE, PN, EZ], [-EAVE, PN, EZ]],
  ], 0.3)
  both((s) => crest(CH, [s * BREAK, GY, BZ], [s * EAVE, PN, EZ + 0.02]))
  const jut = 2.75, jz = RIDGE - ((RIDGE - BZ) / BREAK) * jut // the head of the gable leans out over the bells
  tiled(CH, steep(25.5, 26.6, jut, jz), 0.28)
  crest(CH, [0, 19, RIDGE + 0.05], [0, 26.6, RIDGE + 0.05])
  onWall(m.pebble, CH, [0, GY], [0, 1], [[-5.4, 5.9], [5.4, 5.9], [5.4, 6.5], [0, 14.4], [-5.4, 6.5]], 0.05)
  both((s) => onWall(m.timber, CH, [0, 25.4], [0, 1], [[s * 2.3, jz + 0.55], [s * 5.55, BZ - 0.06], [s * 4.95, BZ - 0.08], [s * 2.1, jz - 0.1]], 0.12, -0.1))
  truss(CH, [0, 26.45], [0, 1], jut, jz, RIDGE - 0.1, 11.7, 0.8)
  both((s) => { // the brackets that carry it, and the row of bells between them
    onWall(m.timber, CH, [s * 2.2, GY], [0, 1], rect(0.34, 9.3, 11.3), 0.3)
    rod(m.timber, CH, [s * 2.2, GY + 0.1, 9.7], [s * 2.2, 26.4, 11.2], 0.34)
  })
  box(m.timber, CH, -2.3, 2.3, 25.75, 26, 11, 11.3, true)
  for (let i = 0; i < 5; i++) {
    const r = 0.44 - i * 0.045, B = frame(MX + 1.6 - i * 0.8, 25.87)
    prism(m.timber, B, Array.from({ length: det ? 8 : 4 }, (_, j): P2 => [r * Math.cos((j * 2 * Math.PI) / (det ? 8 : 4)), r * Math.sin((j * 2 * Math.PI) / (det ? 8 : 4))]), 11 - 2.1 * r, 11, true, 0.5)
  }
  cross(CH, 0, 26.2, RIDGE, 1.9, false)
  const WY = 24.5 // the church's front wall, under the porch
  box(m.brick, CH, -9.8, 9.8, 18.5, WY, 0, 4.1)
  const front: P2 = [0, WY], N: P2 = [0, 1]
  onWall(m.timber, CH, front, N, rect(2.2, 0.5, 3), 0.1)
  both((s) => {
    onWall(m.timber, CH, front, N, rect(1.6, 0.5, 2.9, s * 6.9), 0.08)
    leaded(CH, front, N, s * 2.55, 1, 1.5, 2.9, 1)
    onWall(m.pebble, CH, front, N, rect(1.1, 0.9, 3, s * 4.6), 0.05)
    onWall(m.pebble, CH, front, N, rect(0.9, 0.9, 3, s * 8.8), 0.05)
  })
  // platform, steps and the unevenly spaced brick piers
  box(m.stone, CH, -10.3, 10.3, WY - 0.2, 29.2, 0, 0.5)
  if (det) { box(m.stone, CH, -10.65, 10.65, WY - 0.2, 29.6, 0, 0.34); box(m.stone, CH, -11, 11, WY - 0.2, 30, 0, 0.18) }
  const pier = (x: number, y: number, w: number, d = w) => {
    box(m.stone, CH, x - w / 2 - 0.09, x + w / 2 + 0.09, y - d / 2 - 0.09, y + d / 2 + 0.09, 0.4, 0.95)
    box(m.brick, CH, x - w / 2, x + w / 2, y - d / 2, y + d / 2, 0.9, 3.65)
  }
  both((s) => { pier(s * 9.4, 28.2, 1.35); pier(s * 4.7, 28.3, 1.1); pier(s * 1.5, 28.4, 0.65, 0.9) })
  box(m.timber, CH, -10.1, 10.1, 28.1, 28.5, 3.25, 3.55, true)
  both((s) => box(m.timber, CH, s * 9.2, s * 9.6, WY, 28.4, 3.25, 3.55, true))
  if (det) for (let i = 0; i < 21; i++) { const x = -10 + i; box(m.timber, CH, x - 0.08, x + 0.08, 28.6, 29.1, 3.25, 3.45, true) }

  // ---- the low aisles beside nave and apse
  const aisle = (s: number, y: number) => {
    const c: P2 = [s * 9.8, y], n: P2 = [s, 0]
    leaded(CH, c, n, 0, 1.9, 1.7, 3.05)
    both((q) => onWall(m.pebble, CH, c, n, rect(0.95, 1.1, 3.1, q * 1.95), 0.05))
    onWall(m.stone, CH, c, n, rect(5, 0, 0.6), 0.12)
  }
  both((s) => {
    aisle(s, 21.9)
    tiled(CH, [[[s * BREAK, 3.2, BZ], [s * BREAK, 8.8, BZ], [s * EAVE, 8.8, EZ], [s * EAVE, 3.2, EZ]]], 0.28)
  })
  box(m.brick, CH, -9.8, 9.8, 3.1, 9, 0, 3.7)
  both((s) => {
    const S: P2 = [0, -1]
    onWall(m.pebble, CH, [0, 3.1], S, [[-s * 4.6, 3.4], [-s * 10.2, 3.4], [-s * 10.2, 3.85], [-s * 5.6, 6.3], [-s * 4.6, 6.3]], 0.05)
    if (s < 0) { // the west side: windows and the clergy door, and tiles over the south return
      aisle(s, 6.9)
      onWall(m.timber, CH, [-9.8, 4.2], [-1, 0], rect(1.1, 0.8, 2.95), 0.1)
      box(m.stone, CH, -11.3, -9.8, 3.4, 5, 0, 0.4)
      box(m.stone, CH, -10.8, -9.8, 3.5, 4.9, 0.4, 0.75)
    }
    if (s < 0) {
      leaded(CH, [-7.7, 3.1], S, 0, 1.9, 1.7, 3.05)
      onWall(m.pebble, CH, [-7.7, 3.1], S, rect(0.8, 1.1, 3.1, -1.7), 0.05)
      onWall(m.stone, CH, [-7.7, 3.1], S, rect(4.4, 0, 0.6), 0.12)
      tiled(CH, [[[-EAVE, 2.3, 3.45], [-5, 2.3, 3.45], [-5, 3.2, 4], [-EAVE, 3.2, 4]]], 0.2)
    }
  })

  // ---- the round apse under its half cone, with the passage curving round its foot
  tiled(CH, steep(3, 9, 6.2, 6.3), 0.28)
  crest(CH, [0, 3, RIDGE + 0.05], [0, 9, RIDGE + 0.05])
  const seg = det ? 20 : 12, C: P2 = [0, 3]
  const on = (r: number, t: number, z: number): V3 => [C[0] + r * Math.cos(t), C[1] + r * Math.sin(t), z]
  /** A band of a cone or drum round the apse, smooth. */
  const round = (p: Part, r0: number, z0: number, r1: number, z1: number, a0 = -180, a1 = 0, down = false) => {
    const nr = z1 - z0, nz = r0 - r1, l = Math.hypot(nr, nz), n = Math.max(2, Math.round((seg * (a1 - a0)) / 180))
    for (let i = 0; i < n; i++) {
      const t0 = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180, t1 = ((a0 + ((a1 - a0) * (i + 1)) / n) * Math.PI) / 180
      const nm = (t: number): V3 => down ? [0, 0, -1] : [(Math.cos(t) * nr) / l, (Math.sin(t) * nr) / l, nz / l]
      const a = CH.at(on(r0, t0, z0)), b = CH.at(on(r0, t1, z0)), c = CH.at(on(r1, t1, z1)), d = CH.at(on(r1, t0, z1))
      p.tri(a, b, c, undefined, undefined, undefined, [nm(t0), nm(t1), nm(t1)])
      if (r1 > 0.01) p.tri(a, c, d, undefined, undefined, undefined, [nm(t0), nm(t1), nm(t0)])
    }
  }
  round(m.tile, 6.2, 6.3, 0, RIDGE)
  round(m.timber, 6.2, 6.02, 6.2, 6.3)
  round(m.timber, 4.7, 6.02, 6.2, 6.02, -180, 0, true)
  prism(m.timber, CH, rectPlan(-0.4, 0.4, 2.6, 3.4), 14.2, 15.2, false, 0.05)
  round(m.pebble, 4.9, 3, 4.9, 6.3)
  round(m.tile, 6.1, 2.95, 4.85, 3.85)
  round(m.timber, 6.1, 2.75, 6.1, 2.95); round(m.timber, 5.4, 2.75, 6.1, 2.75, -180, 0, true)
  round(m.pebble, 5.5, 1.35, 5.5, 2.95)
  round(m.brick, 5.56, 0.95, 5.56, 1.35); round(m.stone, 5.66, 0, 5.66, 0.95); round(m.stone, 5.66, 0.95, 5.5, 0.97)
  /** A wall panel standing at an angle round the drum. */
  const tangent = (deg: number, r: number): [P2, P2] => { const t = (deg * Math.PI) / 180; return [[C[0] + Math.cos(t) * r, C[1] + Math.sin(t) * r], [Math.cos(t), Math.sin(t)]] }
  for (const d of [-90, -168, -12]) { const [c, n] = tangent(d, 4.92); lancet(CH, c, n, 0, 0.75, 4.2, 5.85, 0.36) }
  for (const d of [-129, -51]) { const [c, n] = tangent(d, 4.92); onWall(m.brick, CH, c, n, rect(1, 3.7, 6.05), 0.1, -0.2); if (det) for (const z of [3.7, 4.7, 5.6]) onWall(m.brick, CH, c, n, rect(1.4, z, z + 0.45), 0.08, -0.2) }
  for (let d = -160; d <= -20; d += 20) {
    const [c, n] = tangent(d, 5.5)
    onWall(m.window, CH, c, n, rect(1, 2.05, 2.6), 0.08, -0.1)
    onWall(m.stone, CH, c, n, rect(1.15, 1.7, 2.05), 0.16, -0.1)
  }

  // ---- the robing room: a low octagon with a stub of chimney
  const RO = frame(-14.85, -10.9), oct = (r: number): P2[] => Array.from({ length: 8 }, (_, i) => { const t = ((i + 0.5) * Math.PI) / 4; return [(r * Math.cos(t)) / Math.cos(Math.PI / 8), (r * Math.sin(t)) / Math.cos(Math.PI / 8)] })
  prism(m.brick, RO, oct(4.35), 0, 3.4); prism(m.stone, RO, oct(4.45), 0, 0.95)
  const O = oct(5.1).map(([x, y]): V3 => [x, y, 3.45])
  tiled(RO, O.map((a, i) => [a, O[(i + 1) % 8], [0, 0, 7.1]]), 0.26)
  O.forEach((a) => crest(RO, a, [0, 0, 7.12]))
  prism(m.brick, RO, det ? oct(0.62) : rectPlan(-0.6, 0.6, -0.6, 0.6), 6.5, 7.85)
  if (det) prism(m.stone, RO, oct(0.7), 7.75, 7.95, true)
  for (let i = 0; i < 8; i++) {
    const t = (i * Math.PI) / 4, n: P2 = [Math.cos(t), Math.sin(t)], c: P2 = [n[0] * 4.35, n[1] * 4.35]
    if (i !== 2) leaded(RO, c, n, 0, 1.5, 1.65, 2.95)
    if (i !== 2) both((s) => onWall(m.pebble, RO, c, n, rect(0.4, 1.2, 3, s * 1.32), 0.05))
  }
  // the passage from the apse to it
  box(m.brick, CH, -2.6, 1.6, -7.5, -2, 0, 3)
  tiled(CH, pitchedY(-3.3, 2.3, -7.4, -2, 3, 4.3), 0.2)
  leaded(CH, [-2.6, -4.6], [-1, 0], 0, 1.9, 2.05, 2.65)

  // ---- the 1920s wings round the cloister, and the parish house at their far corner
  const ends = (f: Frame, x0: number, x1: number, wall: number, z: number, top: number, y = 0) => {
    for (const [x, n] of [[x0, -1], [x1, 1]]) face(m.pebble, f, [[x, y - wall, z], [x, y + wall, z], [x, y, top]], [n, 0, 0])
  }
  const wing = (f: Frame, x0: number, x1: number, half: number, wall: number, ze: number, zr: number) => {
    tiled(f, pitched(x0, x1, -half, half, ze, zr), 0.24)
    prism(m.brick, f, rectPlan(x0 + 0.4, x1 - 0.4, -wall, wall), 0, ze + 0.2)
    ends(f, x0 + 0.4, x1 - 0.4, wall, ze + 0.2, zr - 0.25)
    crest(f, [x0, 0, zr + 0.02], [x1, 0, zr + 0.02])
  }
  const WA = frame(7.49, -4.79, -28.5)
  // north side: an open walk behind brick piers
  tiled(WA, pitched(-13.5, 15, -5.3, 5.3, 3.7, 7.2), 0.24)
  crest(WA, [-13.4, 0, 7.22], [14.8, 0, 7.22])
  box(m.brick, WA, -13, 14.6, -4.4, 2.6, 0, 4)
  ends(WA, -13, 14.6, 4.6, 3.9, 6.95)
  for (let i = 0; i < 8; i++) box(m.brick, WA, -9.6 + i * 3 - 0.35, -9.6 + i * 3 + 0.35, 4.1, 4.75, 0, 3.75)
  box(m.timber, WA, -10, 12, 4.25, 4.6, 3.35, 3.65, true)
  for (let i = 0; i < 7; i++) onWall(m.pebble, WA, [-8.1 + i * 3, 2.6], [0, 1], rect(2, 1.3, 3.2), 0.05)
  for (let i = 0; i < 5; i++) leaded(WA, [-6 + i * 3.6, -4.4], [0, -1], 0, 1.9, 1.9, 3.1)
  box(m.brick, WA, -8.7, -7.5, -2, -0.8, 5, 8.9)

  const SW = frame(0.45, -23.2)
  wing(SW, -9.2, 14, 4.9, 4.2, 3.9, 7.3)
  const SE = frame(0.45, -22.7)
  wing(SE, -13.4, -9.2, 4.3, 3.8, 3.8, 6.8)
  for (let i = 0; i < 5; i++) for (const s of [1, -1]) leaded(SW, [-7 + i * 4, s * 4.2], [0, s], 0, 1.9, 1.9, 3.1)
  leaded(SE, [-13, 0], [-1, 0], 0, 1.9, 1.9, 3.1)

  const PH = frame(27.39, -0.95, 67.5) // parish house: x along its ridge to the north-north-east, y to the west
  wing(frame(...(PH.at([0, 3.8, 0]).slice(0, 2) as P2), 67.5), -25, -9, 4.6, 3.8, 3.7, 6.3)
  const PX0 = -17.1, PX1 = 13.5, PE = 4, PR = 9.1, PW = 5.8
  tiled(PH, pitched(PX0, PX1, -PW, PW, PE, PR, 5.2, 7), 0.26)
  crest(PH, [PX0 + 5.2, 0, PR + 0.03], [PX1 - 7, 0, PR + 0.03])
  box(m.brick, PH, PX0 + 0.9, 10.2, -4.9, 4.9, 0, 2.2)
  box(m.pebble, PH, PX0 + 0.95, 10.15, -4.85, 4.85, 2.2, 4.5)
  for (const x of [PX0 + 1.2, 9.9]) both((s) => box(m.brick, PH, x - 0.4, x + 0.4, s * 4.4, s * 4.95, 0, 4.4))
  // dormers: a gable breaking each eave three times, and a larger one carrying the ridge out to the north front
  const dormer = (f: Frame, out: number, half: number, ze: number, zr: number, z0: number, big: boolean) => {
    tiled(f, pitched(0, out + 0.7, -half - 0.45, half + 0.45, ze, zr), 0.22)
    onWall(m.pebble, f, [out, 0], [1, 0], [[-half, z0], [half, z0], [half, ze + 0.2], [0, zr - 0.35], [-half, ze + 0.2]], 0)
    both((s) => face(m.pebble, f, [[0, s * half, z0 - 1], [out, s * half, z0 - 1], [out, s * half, ze + 0.2], [0, s * half, ze + 0.2]], [0, s, 0]))
    const c: P2 = [out, 0], n: P2 = [1, 0], w = 2 * half - 0.5
    onWall(m.timber, f, c, n, rect(2 * half, z0, z0 + 0.25), 0.1); onWall(m.timber, f, c, n, rect(2 * half, ze - 0.35, ze - 0.1), 0.1)
    both((s) => { onWall(m.timber, f, c, n, rect(0.25, z0, ze, s * (half - 0.12)), 0.1); onWall(m.timber, f, [out + 0.6, 0], n, [[0, zr - 0.08], [s * (half + 0.45), ze - 0.08], [s * (half + 0.1), ze - 0.2], [0, zr - 0.52]], 0.1, -0.05) })
    const L = det ? 3 : 1
    for (let i = 0; i < L; i++) onWall(m.window, f, c, n, rect(w / L - (det ? 0.2 : 0), z0 + 0.35, ze - 0.45, -w / 2 + (w / L) * (i + 0.5)), 0.06)
    if (big) { // the round-headed frame with its fan of timbers
      const r = half - 0.35, k = det ? 8 : 5
      for (let i = 0; i < k; i++) { const p = (j: number): P2 => [r * Math.cos((j * Math.PI) / k), ze - 0.2 + r * 0.92 * Math.sin((j * Math.PI) / k)]; onWall(m.timber, f, c, n, bar(p(i), p(i + 1), 0.24), 0.12) }
      for (const u of [-0.55, 0, 0.55]) onWall(m.timber, f, c, n, bar([u * 0.3, ze - 0.2], [u * r, ze - 0.2 + r * 0.8], 0.18), 0.09)
      rod(m.timber, f, [out + 0.6, 0, zr - 0.6], [out + 0.6, 0, zr + 1.7], 0.16)
    }
  }
  for (const x of [6.2, 0, -6]) both((s) => { const o = PH.at([x, 0, 0]); dormer(frame(o[0], o[1], 67.5 + s * 90), 5, 1.35, 6.9, 8.1, 4.6, false) })
  { const o = PH.at([6.5, 0, 0]); dormer(frame(o[0], o[1], 67.5), 5.4, 2.35, 7.05, 9.25, 5.1, true) }
  box(m.brick, PH, -8.9, -7.7, -0.6, 1.6, 7.5, 10.5)
  if (det) box(m.stone, PH, -9, -7.6, -0.7, 1.7, 10.3, 10.55, true)
  // north porch on four braced posts
  box(m.timber, PH, 10, 13, -5.3, 5.3, 0, 0.6)
  if (det) box(m.timber, PH, 10, 13.5, -5.3, 5.3, 0, 0.3)
  for (const y of [-4.9, -1.75, 1.75, 4.9]) {
    box(m.brick, PH, 12.35, 12.85, y - 0.25, y + 0.25, 0.5, 1)
    box(m.timber, PH, 12.45, 12.75, y - 0.15, y + 0.15, 1, 4)
    if (det) both((s) => { if (Math.abs(y + s) < 5.2) rod(m.timber, PH, [12.6, y, 2.9], [12.6, y + s * 0.9, 3.7], 0.18) })
  }
  onWall(m.timber, PH, [10.2, 0], [1, 0], rect(1.6, 0.6, 2.9), 0.1)
  both((s) => onWall(m.pebble, PH, [10.2, 0], [1, 0], rect(3, 2, 3.6, s * 2.7), 0.05))
  for (const x of [7.6, 3.1, -3, -7.6]) both((s) => leaded(PH, [x, s * 4.9], [0, s], 0, 2.2, 1.9, 3.5, 3))
  return m
}
/** A pitched roof with its ridge along local y. */
function pitchedY(x0: number, x1: number, y0: number, y1: number, ze: number, zr: number): V3[][] {
  return pitched(y0, y1, x0, x1, ze, zr).map((q) => q.map(([a, b, z]) => [b, a, z] as V3))
}

function save(det: boolean) {
  const m = build(det)
  const parts = [
    { part: m.tile, material: finish('ludowici-tile', 0x9f6154) },
    { part: m.brick, material: finish('souls-brick', 0xc67f66) },
    { part: m.pebble, material: finish('pebbledash', 0xbfb3a0) },
    { part: m.timber, material: finish('dark-timber', 0x685650) },
    { part: m.window, material: PALETTE.window },
    { part: m.stone, material: PALETTE.stone },
  ]
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Cathedral of All Souls', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: [35.5654623, -82.5427181], bearing: 8.5, height: 31.5 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(`${ID}${det ? '.detail' : ''}: ${triangles} triangles, ${glb.length} bytes`)
  if (triangles > maxT || glb.length > maxB) throw new Error('budget exceeded')
  return Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
}
if (import.meta.main) { await save(false); await save(true) }
