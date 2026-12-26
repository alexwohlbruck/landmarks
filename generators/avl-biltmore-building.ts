/**
 * Biltmore Building (Akzona Building, 1978-81), One North Pack Square,
 * Asheville — original procedural geometry, CC0-1.0, no textures.
 * bun generators/avl-biltmore-building.ts   (writes the low and the detail GLB)
 *
 * Designed by I. M. Pei & Partners (Charles T. Young) as Akzona's headquarters,
 * sold to the Biltmore Company in 1986.
 *   https://en.wikipedia.org/wiki/List_of_I._M._Pei_projects
 *   https://specialcollections.buncombenc.gov/wp-content/uploads/2021/05/Historical-Buildings.pdf
 *
 * Map frame: x, y, z up, metres; catalog bearing 346.66. -y is Pack Square,
 * +y College Street, -x Broadway. Anchor = centroid of OSM way/379487345,
 * which carries no name in OSM: the photos, the "1 North" over the door and the
 * lidar identify it. (Ways 1333109177 to 1333109181 are shops south of Patton
 * Avenue, not parts of it.)
 *
 * What makes it recognisable: a long slab of buff concrete and blue glass
 * ribbons; blank concrete towers at the Broadway end, with a deep slot, and on
 * College Street; a top storey ending in a quarter circle over the entrance;
 * glass that jumps the concrete bands there in a stepped pattern.
 *
 * Evidence
 * - OSM way/379487345 for the plan. The lidar sits 1.6 m south of it.
 * - Lidar NC_Phase5_Buncombe_2017, 0.5 m grid, over y = 0 (the ground at the
 *   north-west corner): towers and top storey 29.5, slab roof 25.3 with parapet
 *   26.45, the wall along College Street 7.2, a low block north-east 6.2, the
 *   roof terrace's curved parapet, the quarter circle (10 m radius), the awning
 *   5.8. The wall along College Street is real but missing from OSM's outline.
 * - Estimated from photos scaled to those heights: a 3.66 m storey, 2.2 m of
 *   glass; the stepped bay x 4.7 to 13.9; the slot; the entrance.
 *
 * Photos (all evidence)
 *  - Akzona-Biltmore Building, Asheville, NC (32869271638, 45829073045,
 *    45829086685, 46691736472, 46691741212, 46691742152), Warren LeMay, CC0
 *    https://commons.wikimedia.org/wiki/Category:Akzona-Biltmore_Building,_Asheville,_North_Carolina
 *  - Biltmore Corporate Office in Asheville, NC IMG 5208, Billy Hathorn, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Biltmore_Corporate_Office_in_Asheville,_NC_IMG_5208.JPG
 *  - Asheville North Carolina Skyline July 2023, Asheville Photography, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Asheville_North_Carolina_Skyline_July_2023.jpg
 *  - Asheville downtown from atop City Building, Selena N. B. H., CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Asheville_downtown_from_atop_City_Building.jpg
 *  - USGS NAIP aerial, public domain. No commercial imagery.
 *
 * Doubts: the picture hung on the Broadway tower's south face changes (two
 * different ones are photographed), so it is a plain pale panel. Tenants' signs
 * are left out. The slot's depth, the garage doors on College Street and the
 * north-east corner are estimated.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'avl-biltmore-building'
type P2 = [number, number]
type R4 = [number, number, number, number]
function face(p: Part, pts: V3[], n: V3) {
  let gx = 0, gy = 0, gz = 0
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length]
    gx += (a[1] - b[1]) * (a[2] + b[2]); gy += (a[2] - b[2]) * (a[0] + b[0]); gz += (a[0] - b[0]) * (a[1] + b[1])
  }
  const q = gx * n[0] + gy * n[1] + gz * n[2] >= 0 ? pts : [...pts].reverse()
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}
/** A box [x0, x1, y0, y1] between two heights, its top edge chamfered by `c`. */
function box(p: Part, [x0, x1, y0, y1]: R4, z0: number, z1: number, c = 0, bottom = false) {
  const ring = (i: number, z: number): V3[] => [[x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z]]
  p.loft(c ? [ring(0, z0), ring(0, z1 - c), ring(c, z1)] : [ring(0, z0), ring(0, z1)])
  p.cap(ring(c, z1), true)
  if (bottom) p.cap(ring(0, z0), false)
}
/** A wall from a to b, its outside on the right of a->b. */
type Wall = { a: P2; b: P2 }
const span = (w: Wall) => Math.hypot(w.b[0] - w.a[0], w.b[1] - w.a[1])
const on = (w: Wall) => {
  const L = span(w), ex = (w.b[0] - w.a[0]) / L, ey = (w.b[1] - w.a[1]) / L
  return { ex, ey, at: (u: number, z: number, o: number): V3 => [w.a[0] + ex * u + ey * o, w.a[1] + ey * u - ex * o, z] }
}
/** A panel u0..u1, z0..z1 standing `d` proud of the wall, with sides back to `from` when it is thick. */
function panel(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, from = d) {
  const { ex, ey, at } = on(w)
  face(p, [at(u0, z0, d), at(u1, z0, d), at(u1, z1, d), at(u0, z1, d)], [ey, -ex, 0])
  if (d - from < 0.02) return
  face(p, [at(u0, z0, from), at(u0, z0, d), at(u0, z1, d), at(u0, z1, from)], [-ex, -ey, 0])
  face(p, [at(u1, z0, from), at(u1, z0, d), at(u1, z1, d), at(u1, z1, from)], [ex, ey, 0])
  face(p, [at(u0, z1, from), at(u1, z1, from), at(u1, z1, d), at(u0, z1, d)], [0, 0, 1])
  face(p, [at(u0, z0, from), at(u1, z0, from), at(u1, z0, d), at(u0, z0, d)], [0, 0, -1])
}
/** A flat bar of width `t` along a polyline of [u, z] points, `d` proud of the wall. */
function ribbon(p: Part, w: Wall, pts: P2[], t: number, d: number) {
  const { ex, ey, at } = on(w), side: [V3, V3][] = pts.map((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nu = (-(b[1] - a[1]) / l) * (t / 2), nz = ((b[0] - a[0]) / l) * (t / 2)
    return [at(q[0] + nu, q[1] + nz, d), at(q[0] - nu, q[1] - nz, d)]
  })
  for (let i = 1; i < side.length; i++) face(p, [side[i - 1][0], side[i - 1][1], side[i][1], side[i][0]], [ey, -ex, 0])
}

const W = -41.6, T = -36.5, E0 = 4.7, E1 = 27.6, E = 39.6, S = -6.7, N = 9.1, NB = 5.4
const SLAB = 26.45, HIGH = 29.5, SHELF = 7.2, SQUARE = 2.5, R = 10, STEP = 13.9
const FLOOR = 3.66, PANE = 2.2, FIRST = 24.6, PITCH = 1.84 // glass head of the slab's top storey
const head = (r: number) => FIRST - r * FLOOR

function build(det: boolean) {
  const m = { concrete: new Part(), window: new Part(), trim: new Part(), roof: new Part(), awning: new Part(), entrance: new Part() }
  /** A roof with a parapet round it: a box, its edge raised round a sunk roof. */
  const tray = (ring: P2[], z0: number, z1: number, drop: number) => {
    const t = 0.4, c = 0.12, k = ring.length
    const off = (d: number): P2[] => ring.map((p, i) => {
      const a = ring[(i + k - 1) % k], b = ring[(i + 1) % k]
      const n = (q: P2, r: P2): P2 => { const l = Math.hypot(r[0] - q[0], r[1] - q[1]); return [-(r[1] - q[1]) / l, (r[0] - q[0]) / l] }
      const u = n(a, p), v = n(p, b), s = d / (1 + u[0] * v[0] + u[1] * v[1])
      return [p[0] + (u[0] + v[0]) * s, p[1] + (u[1] + v[1]) * s]
    })
    const at = (r: P2[], z: number): V3[] => r.map((p) => [p[0], p[1], z])
    m.concrete.loft([at(ring, z0), at(ring, z1 - c), at(off(c), z1), at(off(t), z1), at(off(t), z1 - drop)])
    m.roof.cap(at(off(t), z1 - drop), true)
  }
  const rect = (x0: number, x1: number, y0: number, y1: number): P2[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

  // ---- the masses
  tray(rect(T - 0.4, E, S, NB), 0, SLAB, 1.15)
  box(m.concrete, [T - 0.4, E0 + 0.4, NB - 0.5, N], 0, SHELF, 0.15)
  box(m.concrete, [E1 - 0.4, 30.5, NB - 0.5, N], 0, 6.2, 0.15)
  // the top storey, square to the west and a quarter circle to the south-east
  const arc: P2[] = [], seg = det ? 16 : 10
  for (let i = 0; i <= seg; i++) { const t = -Math.PI / 2 + (i * Math.PI) / 2 / seg; arc.push([E1 - R + R * Math.cos(t), S + R + R * Math.sin(t)]) }
  tray([[E0, S], ...arc, [E1, N], [E0, N]], SLAB - 1.15, HIGH, 0.45)
  box(m.concrete, [E0, E1, NB - 0.5, N], 0, SLAB, 0)
  if (det) for (const b of [[9.5, 11.5, 5.5, 7], [15, 17, 5, 6.5], [22, 25, 5.5, 8]] as R4[]) box(m.roof, b, HIGH - 0.6, HIGH + 0.4)
  // the Broadway tower, a slot cut into its west face
  const s0 = -0.9, s1 = 2.3, back = -39.4, sill = 6.5, top = 26
  box(m.concrete, [back, T, S, N], 0, HIGH, 0.12)
  for (const [a, b, z0, z1] of [[S, s0, 0, HIGH], [s1, N, 0, HIGH], [s0, s1, 0, sill], [s0, s1, top, HIGH]]) box(m.concrete, [W, back + 0.3, a, b], z0, z1, z1 === HIGH ? 0.12 : 0, z0 > 0)
  const slot: Wall = { a: [back, N], b: [back, S] }
  for (let r = 0; r < 5; r++) panel(m.window, slot, N - s1 + 0.1, N - s0 - 0.1, Math.max(sill + 0.1, head(r) - PANE), head(r), 0.04)

  // ---- glass ribbons
  const south: Wall = { a: [T, S], b: [E, S] }, east: Wall = { a: [E, S], b: [E, NB] }, north: Wall = { a: [E0, NB], b: [T, NB] }, ne: Wall = { a: [E, NB], b: [E1, NB] }
  const glass = (w: Wall, u0: number, u1: number, z0: number, z1: number, from = u0, bars = true) => {
    panel(m.window, w, u0, u1, z0, z1, 0.05)
    if (!det) return
    // one mullion grid along each side, so the panes line up where the glass jumps a band
    if (bars) for (let u = u0 + (((from - u0) % PITCH) + PITCH) % PITCH; u < u1 - 0.3; u += PITCH) if (u > u0 + 0.3) panel(m.trim, w, u - 0.045, u + 0.045, z0, z1, 0.09)
    panel(m.trim, w, u0, u1, z0 + 0.35, z0 + 0.43, 0.09)
  }
  const u = (x: number) => x - T
  for (let r = 0; r < 5; r++) {
    const z1 = head(r), z0 = z1 - PANE
    glass(south, 0.02, span(south), z0, z1, u(E0))
    glass(east, 0, span(east) - 0.02, z0, z1)
    if (z0 > SHELF) glass(north, 0.02, span(north) - 0.02, z0, z1)
    else glass(north, 0.02, span(north) - 0.02, SHELF + 0.25, z1)
    if (r < 5) glass(ne, 0, span(ne) - 0.02, z0, z1)
  }
  // the glass jumps every second band beside the entrance
  for (const r of [1, 3]) panel(m.window, south, u(E0), u(STEP), head(r + 1) - 0.01, head(r) - PANE + 0.01, 0.05)
  panel(m.window, south, u(E0), u(STEP), FIRST - 0.01, SLAB - 0.4, 0.05)
  if (det) for (const [z0, z1] of [[head(2), head(1) - PANE], [head(4), head(3) - PANE], [FIRST, SLAB - 0.4]]) for (let i = 1; i < 5; i++) { const x = u(E0) + ((STEP - E0) * i) / 5; panel(m.trim, south, x - 0.045, x + 0.045, z0, z1, 0.09) }
  // the top storey's ribbon, round the quarter circle
  const z0 = SLAB - 0.4, z1 = 28.26
  glass({ a: [E0, S], b: arc[0] }, 0.02, arc[0][0] - E0, z0, z1)
  for (let i = 1; i < arc.length; i++) {
    const w: Wall = { a: arc[i - 1], b: arc[i] }, L = span(w), d = 0.05
    const e = d * Math.tan(Math.PI / 4 / seg) // carry each pane to its neighbour's edge
    panel(m.window, w, i > 1 ? -e : 0, i < seg ? L + e : L, z0 + 0.4, z1, d)
    if (det && i % 2) panel(m.trim, w, -0.045, 0.045, z0 + 0.4, z1, 0.09)
  }
  glass({ a: [E1, S + R], b: [E1, NB - 0.5] }, 0, NB - 0.5 - S - R, z0 + 0.4, z1)
  glass({ a: [E0, NB - 0.6], b: [E0, S] }, 0, NB - 0.6 - S - 0.02, z0 + 0.4, z1)

  // ---- the entrance on the square, glazed from the stepped bay to the corner
  const door = u(E0) + 4.7
  glass(south, u(E0), span(south), SQUARE - 0.4, 6.2)
  glass(east, 0, span(east) - 0.02, SQUARE, 6.2)
  panel(m.trim, south, door - 2.8, door + 2.8, SQUARE - 0.4, SQUARE + 2.75, 0.14, 0)
  panel(m.entrance, south, door - 2.55, door + 2.55, SQUARE - 0.4, SQUARE + 2.45, 0.18)
  if (det) for (const o of [-0.95, 0, 0.95]) panel(m.trim, south, door + o - 0.05, door + o + 0.05, SQUARE - 0.4, SQUARE + 2.45, 0.22)

  // ---- the barrel awning round the south-east corner
  const x0 = 22, A = 2.6, B = 4.4, crown = 6.2, eave = 4.9, k = det ? 8 : 5
  const ring = (t: number): V3[] => { const c = 0.1 + Math.sin(t) * 0.9, z = eave + (crown - eave) * Math.cos(t); return [[x0, S - A * c, z], [E + B * c, S - A * c, z], [E + B * c, NB, z]] }
  for (let i = 0; i < k; i++) {
    const p = ring((i / k) * (Math.PI / 2)), q = ring(((i + 1) / k) * (Math.PI / 2))
    face(m.awning, [p[0], q[0], q[1], p[1]], [0, -1, 1]); face(m.awning, [p[1], q[1], q[2], p[2]], [1, 0, 1])
    // the ends
    face(m.awning, [p[0], q[0], [x0, S, q[0][2]], [x0, S, p[0][2]]], [-1, 0, 0]); face(m.awning, [p[2], q[2], [E, NB, q[2][2]], [E, NB, p[2][2]]], [0, 1, 0])
  }
  const o = ring(Math.PI / 2), r0 = ring(0)
  // the crown back to the walls, and the ends of the hanging edge
  face(m.awning, [[x0, S, crown], r0[0], r0[1], [E, S, crown]], [0, 0, 1]); face(m.awning, [[E, S, crown], r0[1], r0[2], [E, NB, crown]], [0, 0, 1])
  face(m.awning, [o[0], [x0, S, eave], [x0, S, eave - 0.4], [o[0][0], o[0][1], eave - 0.4]], [-1, 0, 0])
  face(m.awning, [o[2], [E, NB, eave], [E, NB, eave - 0.4], [o[2][0], o[2][1], eave - 0.4]], [0, 1, 0])
  for (const [a, b, n, c, d] of [[o[0], o[1], [0, -1, 0], [x0, S, 0], [E, S, 0]], [o[1], o[2], [1, 0, 0], [E, S, 0], [E, NB, 0]]] as V3[][]) {
    const low = (p: V3): V3 => [p[0], p[1], eave - 0.4]
    face(m.awning, [a, b, low(b), low(a)], n)
    face(m.awning, [low(a), low(b), low(d), low(c)], [0, 0, -1])
  }
  const post = (x: number, y: number) => box(m.awning, [x - 0.1, x + 0.1, y - 0.1, y + 0.1], 1.6, eave - 0.3)
  for (let i = 0; i <= (det ? 6 : 3); i++) post(x0 + 0.2 + ((E + B - x0 - 0.4) * i) / (det ? 6 : 3), S - A + 0.15)
  for (let i = 1; i <= (det ? 4 : 2); i++) post(E + B - 0.15, S - A + ((NB - S + A - 0.2) * i) / (det ? 4 : 2))

  // ---- the curved parapet of the roof terrace
  const curve: P2[] = [[-3.2, NB - 0.4], [-4.6, 3], [-5.7, 0.9], [-6.3, -1.4], [-6.6, -3.8], [-6.7, S + 0.4]]
  for (let i = 1; i < curve.length; i++) {
    const w: Wall = { a: curve[i - 1], b: curve[i] }, L = span(w), f = on(w)
    panel(m.concrete, w, 0, L, SLAB - 1.15, SLAB, 0.2, -0.2)
    face(m.concrete, [f.at(0, SLAB - 1.15, -0.2), f.at(L, SLAB - 1.15, -0.2), f.at(L, SLAB, -0.2), f.at(0, SLAB, -0.2)], [-f.ey, f.ex, 0])
  }

  // ---- the hanging picture, plain here; the garage doors on College Street
  const tower: Wall = { a: [W, S], b: [T, S] }
  panel(m.awning, tower, 0.45, 4.7, 7.9, 19.4, 0.12, 0)
  panel(m.trim, tower, 0.65, 4.5, 8.1, 19.2, 0.16)
  const street: Wall = { a: [E1, N], b: [W, N] }
  for (const x of [1.5, 6]) panel(m.awning, street, E1 - x - 3.4, E1 - x, 0, 4, 0.05)
  if (det) { // joints between the concrete lifts
    const west: Wall = { a: [W, N], b: [W, S] }
    for (let r = -1; r < 6; r++) {
      const z = head(r) - PANE - 0.7
      if (z > SHELF) { panel(m.roof, street, 0.05, E1 - E0 - 0.05, z, z + 0.09, 0.03); panel(m.roof, street, E1 - T, E1 - W - 0.05, z, z + 0.09, 0.03) }
      panel(m.roof, tower, 0.05, z > 7.8 && z < 19.5 ? 0.42 : 5.05, z, z + 0.09, 0.03)
      if (z < 2) continue
      if (z > sill && z < top) { panel(m.roof, west, 0.05, N - s1, z, z + 0.09, 0.03); panel(m.roof, west, N - s0, N - S - 0.05, z, z + 0.09, 0.03) }
      else panel(m.roof, west, 0.05, N - S - 0.05, z, z + 0.09, 0.03)
    }
    const rail = (w: Wall, z: number) => { // the roof railing
      const L = span(w), n = Math.round(L / 3), inner: Wall = { a: w.b, b: w.a }
      panel(m.trim, w, 0.2, L - 0.2, z + 0.75, z + 0.85, -0.15, -0.25)
      panel(m.trim, inner, 0.2, L - 0.2, z + 0.75, z + 0.85, 0.25)
      for (let i = 0; i <= n; i++) { const c = 0.3 + ((L - 0.6) * i) / n; panel(m.trim, w, c - 0.05, c + 0.05, z, z + 0.8, -0.15, -0.25); panel(m.trim, inner, L - c - 0.05, L - c + 0.05, z, z + 0.8, 0.25) }
    }
    rail({ a: [T, S], b: [E0, S] }, SLAB); rail({ a: [23, S], b: [E, S] }, SLAB); rail(east, SLAB)
  }

  return writeGlb(ID, [
    { part: m.concrete, material: finish('akzona-concrete', 0xe0ceb0) },
    { part: m.window, material: { ...PALETTE.window, color: 0x64829c } },
    { part: m.trim, material: PALETTE.trim },
    { part: m.roof, material: PALETTE.roof },
    { part: m.awning, material: finish('awning-dark', 0x4f5054) },
    { part: m.entrance, material: { ...PALETTE.entrance, color: 0x9a968a } },
  ])
}

for (const det of [false, true]) await Bun.write(new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url), build(det))
