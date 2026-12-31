/**
 * Overlook, known as Seely's Castle (1912-14, library wing 1924), 710 Town
 * Mountain Road on Sunset Mountain, Asheville, North Carolina — original
 * procedural geometry, CC0-1.0. bun generators/avl-overlook-castle.ts writes
 * models/avl-overlook-castle.glb (low) and .detail.glb (detail).
 *
 * A private home. Everything here comes from openly licensed photos, public
 * survey data and the published National Register form.
 *
 * Map frame: x east, y north, z up, metres. The coordinates in the code are
 * about -82.5343 35.61111 and are moved at the end to the anchor, the centroid
 * of OSM way/1245144392, -82.534333 35.611078; bearing 0, as the wings turn to
 * several bearings. y = 0 is the ground at the library's south-west corner,
 * the lowest the house touches; the entrance court is 6.7 m higher. Elevation 0.
 *
 * Identity: rough brown stone under battlements all round; a house bent round
 * its three-sided tower; the tower's top storey, an open screen of wall with
 * unglazed windows, left ragged like a ruin; the clustered chimney on the
 * great hall; the library block with its broad basket-arched window over the
 * arched drive, and a square turret.
 *
 * Evidence
 * - OSM way/1245144392: the whole house and nothing else. The outbuildings
 *   way/1322382377 and way/1323002888 are separate and not modelled.
 * - USGS 3DEP lidar NC_Phase5_Buncombe_2017 (2017 flight), moved 0.5 m west
 *   and 1.5 m north on to the OSM outline. z in this code = NAVD88 - 859.
 *   MEASURED: every roof (main 14.5, library 12.8, solarium 10.8, music room
 *   11.6, link 10.7, terrace 7.8) and parapet; the tower's walls, 19.5 round
 *   a roof at 14.7; three stacks at 17.9; the plan of every part; the ground.
 *   The flight files the thin upstanding walls as vegetation, not building.
 * - North Carolina Orthoimagery Program aerial (NC OneMap, public): plan.
 * - Photos (Wikimedia Commons), listed in the catalog's references: a drone
 *   view from the south (Peteh00182, October 2026), a view from the south
 *   (1920, public domain; the tower and hall as today), and a far view from
 *   I-240 (2022). Windows are scaled from the first (ESTIMATED, 0.3 m).
 * - National Register nomination 80002804 (July 1980),
 *   https://files.nc.gov/ncdcr/nr/BN0037.pdf: the court side in words (an
 *   arched door in a porch with a mullioned window over it, one window group
 *   like the south front's, a tall latticed stair bay), the library's second
 *   basket-arched window on the west, and the unfinished tower.
 *
 * Doubts: no open photo shows the court (north) side or the east end. Their
 * windows are only those the nomination describes, drawn like the south
 * front's; the rest is plain.
 * Left out: downpipes, the stone's pattern, lattice panes, the drive's walls,
 * the stone lions, planting.
 * Night: windows glow, the tower's open ones do not; no floodlighting is known.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Face, save } from './avl-city-hall'
import { quadO } from './nash-tennessee-state-capitol'
import { bx, drop, poly, type XY } from './avl-thomas-wolfe-house'

const GROUND = 0.1
const SHIFT: XY = [2.99, 3.55]

/** Ear clipping for a simple counter-clockwise ring, facing up. */
function flat(p: Part, ring: XY[], z: number) {
  const r = [...ring], area = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (r.length > 2) {
    const n = r.length
    const i = r.findIndex((b, k) => {
      const a = r[(k + n - 1) % n], c = r[(k + 1) % n]
      return area(a, b, c) > 1e-9 && !r.some((q) => q !== a && q !== b && q !== c && area(a, b, q) >= 0 && area(b, c, q) >= 0 && area(c, a, q) >= 0)
    })
    if (i < 0) throw new Error('ring is not simple and counter-clockwise')
    const a = r[(i + n - 1) % n], b = r[i], c = r[(i + 1) % n]
    p.tri([...a, z], [...b, z], [...c, z])
    r.splice(i, 1)
  }
}
/** The ring moved in by `d`, with mitred corners. */
const inset = (r: XY[], d: number): XY[] => r.map((b, i) => {
  const a = r[(i + r.length - 1) % r.length], c = r[(i + 1) % r.length]
  const n = (p: XY, q: XY): XY => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [-(q[1] - p[1]) / L, (q[0] - p[0]) / L] }
  const u = n(a, b), v = n(b, c), k = d / (1 + u[0] * v[0] + u[1] * v[1])
  return [b[0] + k * (u[0] + v[0]), b[1] + k * (u[1] + v[1])]
})
/** The outside of edge a-b of a counter-clockwise ring; t runs from a. */
const edge = (a: XY, b: XY) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { f: new Face(a, [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]), L } }

function build(detail: boolean) {
  Face.lite = !detail
  const stone = new Part(), dark = new Part(), roof = new Part(), trim = new Part(), win = new Part(), clay = new Part()

  /**
   * A block with a flat roof behind a parapet. `teeth` puts battlements on
   * every edge, or on the listed ones; `skip` leaves an edge without a parapet.
   */
  const block = (r: XY[], zr: number, zp: number, teeth: boolean | number[] = false, skip: number[] = [], T = 0.42) => {
    const q = inset(r, T)
    flat(roof, r, zr)
    r.forEach((a, i) => {
      const j = (i + 1) % r.length, b = r[j], { f, L } = edge(a, b), up = !skip.includes(i), z = up ? zp : zr
      stone.quad([...a, GROUND], [...b, GROUND], [...b, z], [...a, z])
      if (!up) return
      dark.quad([...q[j], zr], [...q[i], zr], [...q[i], zp], [...q[j], zp])
      dark.quad([...a, zp], [...b, zp], [...q[j], zp], [...q[i], zp])
      for (const [k, s] of [[i, 1], [j, -1]]) if (skip.includes((k + (s > 0 ? r.length - 1 : 0)) % r.length)) { // a free end
        const o = r[k], c = q[k]
        quadO(stone, [...o, zr], [...c, zr], [...c, zp], [...o, zp], [s * (a[0] - b[0]), s * (a[1] - b[1]), 0])
      }
      if (teeth === true || (Array.isArray(teeth) && teeth.includes(i))) {
        const n = Math.max(1, Math.round(L / (detail ? 1.2 : 2.3))), w = L / n, m = detail ? 0.34 : 0.3, h = detail ? 0.42 : 0.5
        for (let k = 0; k < n; k++) {
          const t0 = w * (k + 0.5) - w * m, t1 = w * (k + 0.5) + w * m
          f.panel(stone, t0, t1, zp, zp + h, 0)
          dark.quad(f.P(t1, zp, -T), f.P(t0, zp, -T), f.P(t0, zp + h, -T), f.P(t1, zp + h, -T))
          dark.quad(f.P(t0, zp + h, 0), f.P(t1, zp + h, 0), f.P(t1, zp + h, -T), f.P(t0, zp + h, -T))
          stone.quad(f.P(t0, zp, -T), f.P(t0, zp, 0), f.P(t0, zp + h, 0), f.P(t0, zp + h, -T))
          stone.quad(f.P(t1, zp, 0), f.P(t1, zp, -T), f.P(t1, zp + h, -T), f.P(t1, zp + h, 0))
        }
      }
    })
  }
  /** A stone-framed group of lights, with an optional row of square ones above. */
  const group = (f: Face, t: number, width: number, z0: number, z1: number, n = 3, top?: XY) => {
    const h = width / 2, zt = top ? top[1] : z1, gap = 0.2, w = (width - gap * (n - 1)) / n
    if (detail) { f.box(trim, t - h - 0.14, t + h + 0.14, z0 - 0.02, zt + 0.14, 0, 0.06); f.box(trim, t - h - 0.22, t + h + 0.22, z0 - 0.2, z0 - 0.02, 0, 0.14) }
    else f.panel(trim, t - h - 0.14, t + h + 0.14, z0 - 0.16, zt + 0.14, 0.03)
    const o = detail ? 0.08 : 0.06
    for (let i = 0; i < n; i++) {
      const a = t - h + i * (w + gap)
      f.panel(win, a, a + w, z0, z1, o)
      if (top) f.panel(win, a, a + w, top[0], top[1], o)
      if (detail) f.box(trim, a, a + w, z0 + (z1 - z0) * 0.62 - 0.035, z0 + (z1 - z0) * 0.62 + 0.035, 0.07, 0.11)
    }
  }
  const slit = (f: Face, t: number, z0: number, z1: number, w = 0.42) => { f.panel(trim, t - w / 2 - 0.1, t + w / 2 + 0.1, z0 - 0.18, z1 + 0.1, 0.03); f.panel(win, t - w / 2, t + w / 2, z0, z1, 0.06) }
  /** An arched outline: jambs to `zs`, then an arc rising `rise`. */
  const arch = (t: number, h: number, z0: number, zs: number, rise: number): XY[] => {
    const k = detail ? 14 : 8
    return [[t - h, z0], [t + h, z0], ...Array.from({ length: k + 1 }, (_, i): XY => [t + h * Math.cos((i / k) * Math.PI), zs + rise * Math.sin((i / k) * Math.PI)])]
  }
  const archWin = (f: Face, t: number, h: number, z0: number, zs: number, rise: number, bars: number, transom?: number) => {
    const o = detail ? 0.08 : 0.06
    if (detail) f.prism(trim, arch(t, h + 0.18, z0 - 0.15, zs, rise + 0.18), 0, 0.06)
    else f.poly(trim, arch(t, h + 0.18, z0 - 0.15, zs, rise + 0.18), 0.03)
    f.poly(win, arch(t, h, z0, zs, rise), o)
    for (let i = 1; i <= bars; i++) {
      const x = -h + (2 * h * i) / (bars + 1), zt = zs + rise * Math.sqrt(1 - (x / h) ** 2)
      f.panel(trim, t + x - 0.07, t + x + 0.07, z0, zt - 0.02, o + 0.03)
    }
    if (transom) f.panel(trim, t - h, t + h, transom - 0.07, transom + 0.07, o + 0.03)
  }

  // ------------------------------------------------------------ the main house, bent round the tower
  const M: XY[] = [
    [-19.2, -13.1], [-2.7, -17.7], [-0.6, -22], [4.9, -21.6], [6.8, -17.6], [18.7, -13.1], [19.8, -16.3], [26.9, -14.1],
    [24.1, -3.8], [19.3, -5.2], [16.1, -4.0], [5.0, -7.7], [-0.2, -7.8], [-16.2, -2.8],
  ]
  block(M, 14.55, 14.95, [0, 4, 5, 6, 7, 8, 9, 10, 12, 13], [1, 2, 3])
  // the wall behind the tower stands higher than the rest, over the entrance
  { const { f, L } = edge(M[11], M[12]); f.box(stone, 0, L, 14.9, 16.0, -0.42, 0, true); f.box(dark, -0.04, L + 0.04, 16.0, 16.12, -0.46, 0.04, true) }

  // the tower's open top: three walls round the roof, with unglazed windows
  for (const i of [1, 2, 3]) {
    const { f, L } = edge(M[i], M[i + 1]), c = L / 2, h = 0.85, z = [14.5, 15.5, 17.35, 19.35], T = -0.5
    f.box(stone, 0, L, z[0], z[1], T, 0, true)
    f.box(stone, 0, L, z[2], z[3], T, 0, true)
    f.box(stone, 0, c - h, z[1], z[2], T, 0, true)
    f.box(stone, c + h, L, z[1], z[2], T, 0, true)
    for (const s of [-1, 1]) f.box(trim, c + s * 0.32 - 0.09, c + s * 0.32 + 0.09, z[1], z[2], -0.36, -0.08, true)
    f.box(trim, c - h - 0.1, c + h + 0.1, z[1] - 0.16, z[1] + 0.01, -0.06, 0.08, true)
    if (detail) for (const [a, b, u] of [[0.02, 0.2, 0.22], [0.31, 0.47, 0.13], [0.6, 0.72, 0.2], [0.84, 0.98, 0.25]]) f.box(stone, L * a, L * b, z[3], z[3] + u, T + 0.04, -0.04, true) // the ragged edge
    group(f, c, 1.7, 11.75, 13.5)
    archWin(f, c, 1.05, 7.2, 9.2, 1.05, 1, 8.95)
    slit(f, c, i === 1 ? 4.7 : 5.0, i === 1 ? 5.75 : 6.05)
  }
  // stepped buttresses at its two front corners
  for (const [k, z0, z1] of [[2, 6.8, 8.6], [3, 7.5, 9.6]]) {
    const p = M[k], a = k === 2 ? -122 : -55, u: XY = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]
    const f = new Face(p, u)
    for (const [w, d, z, s] of [[0.42, 1.15, z0, 0.45], [0.36, 0.6, z1, 0.3]]) {
      const at = (t: number, o: number, zz: number): V3 => f.P(t, zz, o)
      quadO(stone, at(-w, d, GROUND), at(w, d, GROUND), at(w, d, z - s), at(-w, d, z - s), [...u, 0])
      quadO(trim, at(-w, d, z - s), at(w, d, z - s), at(w, -0.3, z + 0.1), at(-w, -0.3, z + 0.1), [u[0], u[1], 1])
      for (const e of [-1, 1]) quadO(stone, at(e * w, d, GROUND), at(e * w, -0.3, GROUND), at(e * w, -0.3, z + 0.1), at(e * w, d, z - s), [-u[1] * e, u[0] * e, 0])
    }
  }

  // the great hall's south front: two window bays either side of the chimney
  const HS = edge(M[0], M[1]).f
  for (const t of [4.15, 13.55]) { group(HS, t, 2.95, 8.1, 10.15, 3, [10.6, 11.65]); group(HS, t, 2.95, 4.4, 6.4) }
  {
    // the breast is a shallow curve that carries five clustered flues
    const c = 8.8, bow = (r: number, d: number): XY[] => Array.from({ length: 7 }, (_, i): XY => { const a = Math.PI - (i / 6) * Math.PI, p = HS.P(c - r * Math.cos(Math.PI - a), 0, d * Math.sin(a)); return [p[0], p[1]] })
    const ring = (r: number, d: number, back: number, z: number): V3[] => { const b = bow(r, d), l = HS.P(c + r, 0, -back), m = HS.P(c - r, 0, -back); return [...b, [l[0], l[1]] as XY, [m[0], m[1]] as XY].map(([x, y]) => [x, y, z] as V3) }
    stone.loft([ring(1.3, 0.75, 0.3, GROUND), ring(1.3, 0.75, 0.3, 13.9), ring(1.0, 0.6, 0.75, 15.0), ring(1.0, 0.6, 0.75, 17.2)])
    stone.cap(ring(1.0, 0.6, 0.75, 17.2), true)
    const k = detail ? 10 : 6
    for (const [t, o, r] of [[-0.68, 0.0, 0.33], [0, 0.28, 0.33], [0.68, 0.0, 0.33], [-0.36, -0.42, 0.3], [0.36, -0.42, 0.3]]) {
      const [x, y] = HS.P(c + t, 0, o), at = (q: number): XY[] => Array.from({ length: k }, (_, i): XY => [x + q * Math.cos((i / k) * 2 * Math.PI), y + q * Math.sin((i / k) * 2 * Math.PI)])
      poly(stone, at(r), 15.0, 17.75, true)
      poly(clay, at(r * 0.78), 17.75, 18.0, true)
    }
  }
  const square = (x: number, y: number, h: number, deg: number, hy = h): XY[] => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return ([[-h, -hy], [h, -hy], [h, hy], [-h, hy]] as XY[]).map(([u, v]) => [x + u * c - v * s, y + u * s + v * c]) }
  block(square(-18.32, -12.46, 1.0, -15.6), 16.9, 17.45, true, [], 0.35) // the corner turret
  poly(stone, [[-18.95, -6.6], [-17.0, -7.1], [-15.9, -3.0], [-17.85, -2.5]], GROUND, 12.95, true) // the breast on the west wall
  flat(dark, [[-18.95, -6.6], [-17.0, -7.1], [-15.9, -3.0], [-17.85, -2.5]], 12.98)
  slit(edge([-17.85, -2.5], [-18.95, -6.6]).f, 2.9, 7.4 + 1.0, 9.6)
  poly(stone, square(-16.55, -1.6, 0.62, -15.6, 0.95), GROUND, 17.5, true) // the tall stack beside it
  poly(dark, square(-16.55, -1.6, 0.72, -15.6, 1.05), 17.5, 17.68)
  poly(clay, square(-16.55, -1.6, 0.4, -15.6, 0.7), 17.68, 17.95, true)

  // the east wing's south front
  const ES = edge(M[4], M[5]).f, ER = edge(M[5], M[6]).f, EE = edge(M[6], M[7]).f
  for (const t of [3.5, 9.6]) { group(ES, t, 2.7, 11.25, 13.25); group(ES, t, 2.7, 7.3, 9.3) }
  for (const [a, b] of [[11.2, 13.2], [7.2, 9.3]]) group(ER, 1.75, 0.95, a, b, 1)
  for (const t of [1.35, 3.65, 5.95]) for (const [a, b] of [[11.15, 13.2], [7.2, 9.3]]) group(EE, t, 1.15, a, b, 2)
  for (const t of [3.0, 5.0]) group(EE, t, 1.0, 4.75, 5.9, 2)

  // the solarium
  const SO: XY[] = [[28.1, -16], [33.8, -13.8], [28.8, 0.9], [22.4, -1.2]]
  block(SO, 10.75, 10.95, [1, 2])
  { const { f, L } = edge(SO[0], SO[1]); for (const t of [L * 0.27, L * 0.73]) { archWin(f, t, 0.95, 5.5, 8.9, 0.95, 1); f.panel(trim, t - 0.95, t + 0.95, 5.5, 7.6, detail ? 0.12 : 0.1) } }

  // ------------------------------------------------------------ the court side
  block([[16.0, -5.4], [19.7, -5.6], [20.1, -3.5], [19.1, -1.9], [16.9, -2.0], [15.9, -3.6]], 15.2, 15.55, [1, 2, 3, 4, 5], [], 0.35) // the stair turret
  const BAY: XY[] = [[-5.0, -6.1], [-5.0, -4.6], [-5.9, -3.2], [-7.7, -2.65], [-9.2, -3.5], [-9.7, -4.9]]
  block(BAY, 12.75, 12.95, false, [5], 0.25)
  for (let i = 0; i < 5; i++) { const { f, L } = edge(BAY[i], BAY[i + 1]); if (i === 0 || i === 4) continue; group(f, L / 2, L - 0.5, 8.0, 11.9, i === 2 ? 2 : 1) }
  group(edge(M[12], M[13]).f, 2.6, 2.6, 8.1, 10.15, 3, [10.6, 11.65])
  const PO: XY[] = [[0.6, -7.9], [4.2, -7.9], [4.2, -5.25], [0.6, -5.25]]
  block(PO, 9.85, 10.1, false, [0], 0.3)
  {
    const f = edge(PO[2], PO[3]).f
    f.prism(trim, arch(1.8, 1.05, 6.7, 8.5, 0.95), 0, 0.08)
    f.poly(clay, arch(1.8, 0.8, 6.7, 8.5, 0.78), 0.12)
    group(new Face([2.4, -7.74], [0, 1]), 0, 2.4, 11.2, 13.4)
  }

  // ------------------------------------------------------------ music room, link, terrace
  const MU: XY[] = [[-17.6, -2.6], [-10.2, -4.9], [-8.3, 3.9], [-15.7, 6.0]]
  block(MU, 11.6, 11.95, [3], [0])
  const LK: XY[] = [[-19.6, 6.75], [-8.6, 3.6], [-7.8, 7.0], [-18.6, 10.05]]
  block(LK, 10.7, 11.0, [2], [3])
  { const f = edge(LK[0], LK[1]).f; for (const t of [1.35, 2.3]) slit(f, t, 8.2, 9.7, 0.55) }
  block([[-22.4, -6], [-17.3, -7.35], [-15.8, -0.5], [-20.6, 0.8]], 7.75, 7.95, false, [1], 0.3)

  // ------------------------------------------------------------ the library
  const LB: XY[] = [[-34.5, 8.15], [-20.2, 3.95], [-16.6, 15.2], [-30.9, 19.5]]
  block(LB, 12.8, 13.0, true)
  const LS = edge(LB[0], LB[1]).f, LW = edge(LB[3], LB[0]).f
  archWin(LS, 8.4, 2.85, 7.3, 9.25, 0.95, detail ? 5 : 3, 9.2)
  archWin(LW, 4.1, 2.5, 7.3, 9.25, 0.95, detail ? 5 : 3, 9.2)
  const TU: XY[] = [[-35.15, 7.95], [-31.0, 6.7], [-29.8, 10.75], [-33.95, 12.0]]
  block(TU, 13.6, 14.4, true, [], 0.4)
  poly(stone, square(-33.7, 10.4, 0.6, -16.5, 0.85), 13.6, 15.5, true); poly(dark, square(-33.7, 10.4, 0.7, -16.5, 0.95), 15.5, 15.7)
  for (const z of [3.9, 7.9]) { slit(edge(TU[0], TU[1]).f, 2.35, z, z + 1.7); slit(edge(TU[3], TU[0]).f, 2.1, z, z + 1.7) }
  poly(stone, square(-19.75, 5.6, 0.5, -16.5, 1.0), GROUND, 14.5, true); poly(dark, square(-19.75, 5.6, 0.58, -16.5, 1.08), 14.5, 14.68)
  // the arch over the drive, with a flat top under the great window
  const AR: XY[] = [[-31.2, 5.05], [-24.7, 3.15], [-24.1, 5.2], [-30.6, 7.1]]
  poly(stone, AR, GROUND, 6.75, true); poly(roof, inset(AR, -0.12), 6.75, 6.98)
  {
    const f = edge(AR[0], AR[1]).f
    f.poly(trim, arch(3.4, 2.4, 1.0, 3.75, 1.4), 0.03)
    f.poly(dark, arch(3.4, 2.1, 1.0, 3.75, 1.15), 0.06)
  }
  const round = (r: number, n = detail ? 16 : 10) => Array.from({ length: n }, (_, i): XY => { const a = (i / n) * 2 * Math.PI; return [-28.0 + r * Math.cos(a), 20.35 + r * Math.sin(a)] })
  poly(stone, round(2.05), GROUND, 12.35, true); poly(roof, round(2.15), 12.35, 12.5)
  block([[-21.3, 16.4], [-16.7, 15.0], [-15.5, 18.7], [-20.2, 20.1]], 9.7, 9.9, false, [0], 0.3)

  const parts = [
    { part: stone, material: finish('overlook-stone', 0xb3a792) },
    { part: dark, material: finish('overlook-dark-coping', 0x6b6f76) },
    { part: roof, material: { ...PALETTE.roof, color: 0xc3c6c8 } },
    { part: trim, material: PALETTE.stone },
    { part: win, material: PALETTE.window },
    { part: clay, material: finish('overlook-oak-and-pots', 0x96664f) },
  ]
  drop(parts, GROUND)
  for (const { part } of parts) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += SHIFT[0]; part.pos[i + 2] -= SHIFT[1] }
  return parts
}

if (import.meta.main) for (const detail of [false, true]) await save('avl-overlook-castle', 'Overlook (Seely\'s Castle)', [35.611078, -82.534333], 0, build(detail), detail)
