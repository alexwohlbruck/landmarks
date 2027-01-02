/**
 * Kulturpalast, Dresden. Wolfgang Haensch, 1969; the hall inside rebuilt and the facades renewed
 * by gmp, 2012-2017: a flat white, glazed box over a recessed granite ground floor, with the
 * folded copper hexagon of the hall on the roof.
 *
 * Plan frame: x along the Altmarkt front (east), y north before the bearing of 11.55 deg.
 * Heights in the code are metres above the pavement; `G` lifts them onto the map's terrain, which
 * is drawn that much above its lowest point under the footprint (y = 0).
 *
 * Sources
 * - OSM relation/10529091 with way/20490395 and its parts (ODbL).
 * - GeoSN LoD2, DOM1, DOP20 (DL-DE-BY-2.0).
 * - Commons photos, titles and licences in the catalog entry.
 *
 * Measured: roof and slab 102.8 x 72 m (LoD2); roof edge 19.3, crown ridge 29.1 above the pavement,
 *   its two roof planes and eaves (DOM1; LoD2 has the eaves over a metre lower, OSM the whole
 *   crown 3 m lower); outline, ribs and folds of the crown (orthophoto, 2014 aerial photo).
 * Counted on photos: a 1.5 m grid with half a bay at each corner, so 66 x 45 bays and glass of
 *   99 x 67.5 m; columns every 6 m (OSM has 5.43); the mural five column bays long; twelve pairs of
 *   hanger rods 9 m apart; grille cells 41 x 13 on the north and 20 x 13 on the east, with the
 *   open and blind ones where the photos have them; fifteen foyer bays with bronze doors in five.
 * Read off photos: storey, band and transom heights, shop fronts, showcases, lettering.
 * Traced by hand from the 1969 and the colour photos: the mural "Der Weg der Roten Fahne", as flat colour
 *   fields without the faces' features and the inscriptions.
 * Estimated: depth of the ground floor behind the slab on the north and east, the extent of the shop
 *   front on the east, which facets of the crown read paler, the night (the only night photo, from
 *   2010, has part of the glass lit; here all of it glows).
 * Left out: the three flagpoles (they stand apart), railing bars, logos and posters.
 */
import { Part, type V3 } from './mesh'
import { strokes, type Pt } from './lettering'
import { finish, PALETTE } from './palette'
import { poly, triangulate, writeModel, type XY } from './dresden-semperoper'

const G = 0.8
const GX = 49.5, GY = 33.75 // glass
const RX = 51.4, RY = 36 // roof and slab edge
const WX = 45.9, WY = 32.3 // ground floor walls
const SLAB: XY = [5.8, 6.75], SOFFIT = 17.55, TOP = 19.3, ROOF = 19.12
const BAY = 1.5

export function build(hi: boolean) {
  const W = new Part(), O = new Part(), S = new Part(), D = new Part(), C = new Part(), R = new Part()

  /** A facade: u runs to the right as seen from outside, z up from the pavement, d out of the wall. */
  function side(k: number, dist: number) {
    const a = (k * Math.PI) / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a))
    const n: V3 = [s, -c, 0]
    const P = (u: number, z: number, d = 0): V3 => [c * u + s * (dist + d), s * u - c * (dist + d), z + G]
    const v = (du: number, dd: number): V3 => [c * du + s * dd, s * du - c * dd, 0]
    return {
      P, n,
      rect(p: Part, u0: number, u1: number, z0: number, z1: number, d = 0) {
        if (u1 - u0 > 1e-6 && z1 - z0 > 1e-6) poly(p, [P(u0, z0, d), P(u1, z0, d), P(u1, z1, d), P(u0, z1, d)], n)
      },
      /** Box between depths d0 and d1; `f` names the faces drawn: front, back (k), left, right, top, bottom. */
      box(p: Part, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, f = 'flrtb') {
        if (f.includes('f')) poly(p, [P(u0, z0, d1), P(u1, z0, d1), P(u1, z1, d1), P(u0, z1, d1)], n)
        if (f.includes('l')) poly(p, [P(u0, z0, d0), P(u0, z0, d1), P(u0, z1, d1), P(u0, z1, d0)], v(-1, 0))
        if (f.includes('r')) poly(p, [P(u1, z0, d0), P(u1, z0, d1), P(u1, z1, d1), P(u1, z1, d0)], v(1, 0))
        if (f.includes('k')) poly(p, [P(u0, z0, d0), P(u1, z0, d0), P(u1, z1, d0), P(u0, z1, d0)], [-n[0], -n[1], 0])
        if (f.includes('t')) poly(p, [P(u0, z1, d0), P(u1, z1, d0), P(u1, z1, d1), P(u0, z1, d1)], [0, 0, 1])
        if (f.includes('b')) poly(p, [P(u0, z0, d0), P(u1, z0, d0), P(u1, z0, d1), P(u0, z0, d1)], [0, 0, -1])
      },
    }
  }
  type Side = ReturnType<typeof side>
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, up: boolean) =>
    poly(p, [[x0, y0, z + G], [x1, y0, z + G], [x1, y1, z + G], [x0, y1, z + G]], [0, 0, up ? 1 : -1])
  const sides = (hx: number, hy: number): Side[] => [side(0, hy), side(1, hx), side(2, hy), side(3, hx)]
  const halfOf = (hx: number, hy: number, k: number) => (k % 2 ? hy : hx)

  // ---------------------------------------------------------------- slabs
  const joints = (k: number) => { const n = k % 2 ? 6 : 9, h = halfOf(RX, RY, k); return Array.from({ length: n * 2 - 1 }, (_: unknown, i: number) => (i + 1 - n) * (h / n)) }
  sides(RX, RY).forEach((f: Side, k: number) => {
    const h = halfOf(RX, RY, k)
    for (const [z0, z1] of [SLAB, [SOFFIT, TOP - 0.12]] as XY[]) {
      if (!hi) { f.rect(W, -h, h, z0, z1); continue }
      let u = -h
      for (const j of joints(k)) { f.rect(W, u, j - 0.02, z0, z1); f.rect(R, j - 0.02, j + 0.02, z0, z1); u = j + 0.02 }
      f.rect(W, u, h, z0, z1)
    }
    f.rect(R, -h, h, TOP - 0.12, TOP) // sheet-metal edge
  })
  flat(W, -RX, RX, -RY, RY, SLAB[0], false); flat(W, -RX, RX, -RY, RY, SLAB[1], true)
  flat(W, -RX, RX, -RY, RY, SOFFIT, false)
  const E = 0.35
  flat(W, -RX, RX, -RY, -RY + E, TOP, true); flat(W, -RX, RX, RY - E, RY, TOP, true)
  flat(W, -RX, -RX + E, -RY + E, RY - E, TOP, true); flat(W, RX - E, RX, -RY + E, RY - E, TOP, true)
  for (const [k, hx, hy] of [[0, RX - E, RY - E], [1, RX - E, RY - E], [2, RX - E, RY - E], [3, RX - E, RY - E]] as Array<[number, number, number]>) {
    const f = side(k, halfOf(hy, hx, k)), h = halfOf(hx, hy, k)
    poly(W, [f.P(-h, ROOF), f.P(h, ROOF), f.P(h, TOP), f.P(-h, TOP)], [-f.n[0], -f.n[1], 0])
  }
  flat(R, -RX + E, RX - E, -RY + E, RY - E, ROOF, true)
  if (hi) sides(RX, RY).forEach((f: Side, k: number) => { // downlights in both soffits
    const n = k % 2 ? 11 : 16
    for (let i = -n; i <= n; i++) for (const z of [SLAB[0], SOFFIT]) {
      const u = i * 3
      poly(R, [f.P(u - 0.22, z - 0.06, -0.9), f.P(u + 0.22, z - 0.06, -0.9), f.P(u + 0.22, z - 0.06, -0.62), f.P(u - 0.22, z - 0.06, -0.62)], [0, 0, -1])
    }
  })

  // ---------------------------------------------------------------- roof furniture (orthophoto)
  const lift = (x0: number, x1: number, y0: number, y1: number, h: number, side_: Part, top: Part) => {
    for (const [k, d, a, b] of [[0, -y0, x0, x1], [1, x1, y0, y1], [2, y1, -x1, -x0], [3, -x0, -y1, -y0]] as Array<[number, number, number, number]>) side(k, d).rect(side_, a, b, ROOF - 0.05, ROOF + h)
    flat(top, x0, x1, y0, y1, ROOF + h, true)
  }
  for (const [x, y, w, d, h] of [[-27.6, 26, 2.2, 1.7, 0.55], [25.6, 26, 2.4, 1.8, 0.55], [29, 13.6, 1.8, 3.2, 0.7], [29, -14.2, 1.8, 2.6, 0.6], [-31, -14.4, 1.8, 2.8, 0.6], [-1, -23.8, 1.8, 2, 0.6], [-37, 14, 1.4, 1.4, 0.5], [41, 24, 1, 1, 0.8], [-41, -26, 1, 1, 0.8], [17, 33.2, 1.2, 0.7, 0.5], [-15, 33.2, 1.2, 0.7, 0.5]].slice(0, hi ? 11 : 6))
    lift(x - w / 2, x + w / 2, y - d / 2, y + d / 2, h, W, C)

  // ---------------------------------------------------------------- upper storeys
  const Z = { rail: 6.95, tr0: 9.35, b0: 11.5, b1: 11.98, c0: 12.14, c1: 12.65, tr1: 14.85, d0: 16.95, d1: 17.43 }
  /** Curtain wall between two lines of the grid, both on the grid or at a corner. */
  function curtain(f: Side, u0: number, u1: number) {
    if (hi) {
      const rows: Array<[number, number, Part, number]> = [
        [SLAB[1], Z.b0, O, 0], [Z.b0, Z.c1, D, 0.02], [Z.c1, Z.d0, O, 0], [Z.d0, SOFFIT, D, 0.02],
      ]
      for (const [z0, z1, p, d] of rows) f.rect(p, u0, u1, z0, z1, d)
      const bar = (z0: number, z1: number, d: number) => f.box(W, u0, u1, z0, z1, 0, d, 'ftb')
      bar(Z.tr1 - 0.045, Z.tr1 + 0.045, 0.06); bar(Z.tr0 - 0.045, Z.tr0 + 0.045, 0.06); bar(Z.b1, Z.c0, 0.06); bar(SLAB[1], Z.rail, 0.06); bar(Z.d1, SOFFIT, 0.06)
      for (const z of [Z.b0, Z.c1, Z.d0]) bar(z - 0.03, z + 0.03, 0.06)
    } else { // the same lines, flush
      const t = 0.055, rows: Array<[number, Part]> = [
        [Z.rail, W], [Z.tr0 - t, O], [Z.tr0 + t, W], [Z.b0, O], [Z.b1, D], [Z.c0, W], [Z.c1, D], [Z.tr1 - t, O], [Z.tr1 + t, W], [Z.d0, O], [Z.d1, D], [SOFFIT, W],
      ]
      let z = SLAB[1]
      for (const [z1, p] of rows) { f.rect(p, u0, u1, z, z1); z = z1 }
    }
    const a = Math.ceil((u0 + 0.01 - 0.75) / BAY), b = Math.floor((u1 - 0.01 - 0.75) / BAY)
    for (let i = a; i <= b; i++) {
      const u = 0.75 + i * BAY
      if (hi) { // twin profile
        f.box(W, u - 0.09, u + 0.09, SLAB[1], SOFFIT, 0, 0.12, 'lr')
        f.rect(W, u - 0.09, u - 0.014, SLAB[1], SOFFIT, 0.12); f.rect(R, u - 0.014, u + 0.014, SLAB[1], SOFFIT, 0.12); f.rect(W, u + 0.014, u + 0.09, SLAB[1], SOFFIT, 0.12)
      } else f.box(W, u - 0.1, u + 0.1, SLAB[1], SOFFIT, 0, 0.12, 'flr')
    }
  }
  /** Concrete grille: `open(col,row)` with rows counted from the top. */
  function grille(f: Side, u0: number, cols: number, open: (c: number, r: number) => boolean) {
    const n = 13, h = (SOFFIT - SLAB[1]) / n, u1 = u0 + cols * BAY, bz = 0.1, bu = 0.17, F = 0.1
    const zt = (r: number) => SOFFIT - r * h
    for (let r = 0; r <= n; r++) f.rect(W, u0, u1, r === n ? SLAB[1] : zt(r) - bz, r === 0 ? SOFFIT : zt(r) + bz, F)
    for (let r = 0; r < n; r++) {
      const z0 = r === n - 1 ? SLAB[1] + bz : zt(r + 1) + bz, z1 = zt(r) - bz
      if (hi) for (let c = 0; c < cols; c++) {
        const a = u0 + c * BAY, b = a + BAY, is = open(c, r), d = is ? -0.3 : -0.02, p0 = a + bu, p1 = b - bu
        f.rect(W, a, p0, z0, z1, F); f.rect(W, p1, b, z0, z1, F)
        const v = (p: Part, pts: V3[], want: V3) => poly(p, pts, want), t = f.P(1, 0), o = f.P(0, 0), T: V3 = [t[0] - o[0], t[1] - o[1], 0]
        v(W, [f.P(p0, z0, F), f.P(p0, z1, F), f.P(p0, z1, d), f.P(p0, z0, d)], T); v(W, [f.P(p1, z0, F), f.P(p1, z1, F), f.P(p1, z1, d), f.P(p1, z0, d)], [-T[0], -T[1], 0])
        v(W, [f.P(p0, z0, F), f.P(p1, z0, F), f.P(p1, z0, d), f.P(p0, z0, d)], [0, 0, 1]); v(W, [f.P(p0, z1, F), f.P(p1, z1, F), f.P(p1, z1, d), f.P(p0, z1, d)], [0, 0, -1])
        f.rect(is ? D : W, p0, p1, z0, z1, d)
      } else for (let c = 0; c < cols;) { // runs of like cells
        const is = open(c, r); let e = c
        while (e < cols && open(e, r) === is) e++
        f.rect(is ? D : W, u0 + c * BAY, u0 + e * BAY, z0, z1, is ? -0.12 : 0.02)
        c = e
      }
    }
    if (!hi) {
      for (let r = 0; r < n; r++) poly(W, [f.P(u0, zt(r) - bz, F), f.P(u1, zt(r) - bz, F), f.P(u1, zt(r) - bz, -0.12), f.P(u0, zt(r) - bz, -0.12)], [0, 0, -1])
      for (let r = 1; r <= n; r++) { const z = r === n ? SLAB[1] + bz : zt(r) + bz; poly(W, [f.P(u0, z, F), f.P(u1, z, F), f.P(u1, z, -0.12), f.P(u0, z, -0.12)], [0, 0, 1]) }
      const o = f.P(0, 0), t = f.P(1, 0)
      for (const [u, k] of [[u0, 1], [u1, -1]]) poly(W, [f.P(u, SLAB[1], F), f.P(u, SOFFIT, F), f.P(u, SOFFIT, -0.12), f.P(u, SLAB[1], -0.12)], [k * (t[0] - o[0]), k * (t[1] - o[1]), 0])
      for (let c = 0; c <= cols; c++) f.rect(W, u0 + c * BAY - (c ? bu : 0), u0 + c * BAY + (c < cols ? bu : 0), SLAB[1], SOFFIT, F + 0.03)
    }
    f.box(W, u0, u1, SLAB[1], SOFFIT, -0.3, F, 'lr')
  }
  const up = sides(GX, GY)
  curtain(up[0], -GX, GX)
  curtain(up[1], -GY, -3); grille(up[1], -3, 20, (c: number, r: number) => (r >= 1 && r <= 4 ? (c >= 4 && c <= 9) || c >= 14 : r >= 7 && r <= 11)); curtain(up[1], 27, GY)
  curtain(up[2], -GX, -30.75)
  grille(up[2], -30.75, 41, (c: number, r: number) => (c < 6 || c > 34 ? ![5, 9, 12].includes(r) : [1, 2, 3, 6, 7, 10, 11].includes(r)))
  curtain(up[2], 30.75, GX)
  curtain(up[3], -GY, -27); curtain(up[3], 3, GY)
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) // corner posts
    for (const [k, d, a] of [[0, -y * GY, x * GX], [1, x * GX, y * GY], [2, y * GY, -x * GX], [3, -x * GX, -y * GY]] as Array<[number, number, number]>) if (d > 0) {
      const f = side(k, d), s = a > 0 ? 1 : -1
      f.box(W, s > 0 ? a - 0.1 : a - 0.12, s > 0 ? a + 0.12 : a + 0.1, SLAB[1], SOFFIT, 0, 0.12, s > 0 ? 'fl' : 'fr')
    }
  sides(GX - 0.6, GY - 0.6).forEach((f: Side, k: number) => f.rect(D, -halfOf(GX, GY, k) + 0.6, halfOf(GX, GY, k) - 0.6, SLAB[1], SOFFIT))

  // ---------------------------------------------------------------- mural
  mural(up[3], hi, { C, S, D, R })
  up[3].box(C, -27, 3, SLAB[1], SOFFIT, 0, 0.1, 'lr')

  // ---------------------------------------------------------------- railing on the slab, only before glass
  const rail = (f: Side, u0: number, u1: number, d: number) => {
    if (!hi) return
    f.box(W, u0, u1, 7.68, 7.82, d - 0.1, d, 'fklrtb')
    { f.box(R, u0, u1, 7.52, 7.56, d - 0.07, d - 0.03, 'fklrtb'); for (let u = u0 + 0.75; u < u1; u += 3) f.box(W, u - 0.035, u + 0.035, SLAB[1], 7.68, d - 0.1, d - 0.06, 'fklr') }
  }
  const slab = sides(RX, RY)
  rail(slab[0], -RX + 0.25, RX - 0.25, -0.25)
  rail(slab[1], -RY + 0.36, -3, -0.25); rail(slab[1], 27, RY - 0.36, -0.25)
  rail(slab[2], -RX + 0.25, -30.75, -0.25); rail(slab[2], 30.75, RX - 0.25, -0.25)
  rail(slab[3], -RY + 0.36, -27, -0.25); rail(slab[3], 3, RY - 0.36, -0.25)

  // ---------------------------------------------------------------- hanger rods
  for (let i = 0; i < 12; i++) for (const s of hi ? [-1, 1] : [0]) { // one rod for each pair in the low model
    const u = -49.5 + 9 * i + s * 0.27, w = hi ? 0.035 : 0.07, c = hi ? 0.09 : 0.34
    slab[0].box(R, u - w, u + w, 6.3, 18.2, 0.09, 0.09 + 2 * w, hi ? 'fklr' : 'fklrb')
    slab[0].box(R, u - c, u + c, 18.1, 18.95, 0, 0.24, 'flrtb')
    if (hi) slab[0].box(R, u - 0.08, u + 0.08, 6.05, 6.45, 0, 0.22, 'flrtb')
  }

  // ---------------------------------------------------------------- ground floor
  for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
    const y = -33 + 6 * i, x = s * 48.75, a = 0.36, b = 0.3
    for (const [k, d, c, h] of [[0, -(y - b), x, a], [1, x + a, y, b], [2, y + b, -x, a], [3, -(x - a), -y, b]] as Array<[number, number, number, number]>) side(k, d).rect(W, c - h, c + h, -G, SLAB[0])
  }
  const ground = sides(WX, WY), CL = 4.45, H = 0.64, TW = 1.28
  /** Set-back planes stop short of the building's corners, or their backs stand out of the other side. */
  const inset = (u: number, d: number) => (Math.abs(u) === WX || Math.abs(u) === WY ? u - Math.sign(u) * d : u)
  /** Granite in courses with open joints, from z0 to the clerestory. */
  function granite(f: Side, u0: number, u1: number, z0: number) {
    f.rect(D, inset(u0, 0.06), inset(u1, 0.06), z0, CL, -0.06)
    const zs = [z0]; for (let z = CL - 7 * H + 0.03 + (hi ? 0 : H); z < CL - 0.1; z += hi ? H : 2 * H) if (z > z0 + 0.1) zs.push(z)
    zs.push(CL)
    const g = hi ? 0.012 : 0.02
    for (let r = 0; r + 1 < zs.length; r++) {
      const a = r ? zs[r] + g : zs[r], b = r + 2 < zs.length ? zs[r + 1] - g : zs[r + 1]
      if (!hi) { f.rect(S, u0, u1, a, b); continue }
      const n = Math.max(1, Math.round((u1 - u0) / TW)), w = (u1 - u0) / n
      for (let i = 0; i < n; i++) f.rect(S, u0 + i * w + (i ? g : 0), u0 + (i + 1) * w - (i < n - 1 ? g : 0), a, b)
    }
  }
  function clerestory(f: Side, u0: number, u1: number) {
    f.rect(O, inset(u0, 0.1), inset(u1, 0.1), CL, SLAB[0], -0.1)
    f.box(W, u0, u1, CL, CL + 0.09, -0.1, 0.02, 'ftlr'); f.box(W, u0, u1, 5.68, SLAB[0], -0.1, 0.02, 'fb')
    const n = Math.round((u1 - u0) / BAY / (hi ? 1 : 2)), w = (u1 - u0) / n
    for (let i = 0; i <= n; i++) { const u = u0 + i * w, a = i ? (i < n ? 0.07 : 0.12) : 0, b = i < n ? (i ? 0.07 : 0.12) : 0; f.box(W, u - a, u + b, CL + 0.09, 5.68, -0.1, 0.02, hi ? 'flr' : 'f') }
  }
  function glazing(f: Side, u0: number, u1: number, z1: number, lines: number[], pitch: number, doors: number[] = []) {
    f.rect(O, inset(u0, 0.1), inset(u1, 0.1), 0.12, z1, -0.1)
    f.box(W, u0, u1, -G, 0.12, -0.1, 0.02, 'flrt')
    const n = Math.round((u1 - u0) / pitch), w = (u1 - u0) / n
    for (const z of lines) f.box(W, u0, u1, z - 0.04, z + 0.04, -0.1, 0.0, hi ? 'ftb' : 'f')
    for (let i = 0; i <= n; i++) { const u = u0 + i * w; f.box(W, u - (i ? (i < n ? 0.05 : 0.12) : 0), u + (i < n ? (i ? 0.05 : 0.12) : 0), 0.12, z1, -0.1, 0.06, hi || i === 0 || i === n ? 'flr' : 'f') }
    f.box(W, u0, u1, z1 - 0.07, z1, -0.1, 0.06, 'ftb')
    for (const i of doors) { // bronze double doors with cast reliefs
      const m = u0 + (i + 0.5) * w
      for (const s of [-1, 1]) {
        const a = s < 0 ? m - 1.08 : m + 0.02
        f.box(D, a, a + 1.06, -G, 2.41, -0.1, 0.1, 'flr')
        if (hi) for (let r = 0; r < 4; r++) f.box(D, a + 0.14, a + 0.9, 0.18 + r * 0.55, 0.6 + r * 0.55, 0.1, 0.15, 'flrtb')
        if (hi) f.box(R, s < 0 ? a + 0.96 : a + 0.05, s < 0 ? a + 1.0 : a + 0.09, 1.0, 1.35, 0.1, 0.2, 'flrtb')
      }
      f.box(W, m - 1.2, m - 1.12, -G, 2.41, -0.1, 0.06, 'flr'); f.box(W, m + 1.12, m + 1.2, -G, 2.41, -0.1, 0.06, 'flr')
    }
  }
  const showcase = (f: Side, u: number) => {
    f.box(W, u - 1.45, u + 1.45, 0.95, 1.9, 0, 0.2, hi ? 'lrtb' : 'lrt')
    if (!hi) { f.rect(W, u - 1.45, u + 1.45, 0.95, 1.9, 0.2); f.rect(D, u - 1.32, u + 1.32, 1.05, 1.8, 0.27); return }
    f.rect(D, u - 1.32, u + 1.32, 1.05, 1.8, 0.2)
    for (const [a, b, c, d] of [[-1.45, 1.45, 0.95, 1.05], [-1.45, 1.45, 1.8, 1.9], [-1.45, -1.32, 1.05, 1.8], [1.32, 1.45, 1.05, 1.8]]) f.rect(W, u + a, u + b, c, d, 0.2)
  }
  const F0 = -22.5, F1 = 22.5, SH = 2.45
  // south: shop front, granite, foyer, granite, shop front
  glazing(ground[0], -WX, -31, SH, [], 3); granite(ground[0], -WX, -31, SH); granite(ground[0], -31, F0, -G); clerestory(ground[0], -WX, F0)
  glazing(ground[0], F0, F1, SLAB[0], [2.45, 3.4], 3, [1, 4, 7, 10, 13])
  granite(ground[0], F1, 32.5, -G); granite(ground[0], 32.5, WX, SH); glazing(ground[0], 32.5, WX, SH, [], 3); clerestory(ground[0], F1, WX)
  showcase(ground[0], -25.3); showcase(ground[0], 25.3)
  // west, seen from Schlossstrasse: u = -y
  const w = ground[3]
  granite(w, -WY, 11, SH); granite(w, -WY, -1.2, -G); glazing(w, -1.2, 1.2, SH, [], 1.2); granite(w, 1.2, 4.6, -G); glazing(w, 4.6, 7, SH, [], 1.2); granite(w, 7, 11, -G)
  clerestory(w, -WY, WY); granite(w, 11, WY, SH); glazing(w, 11, WY, SH, [], 3)
  for (const u of [-29.6, -23.6, -17.6, -11.6, -5.6]) showcase(w, u)
  // east and north
  glazing(ground[1], -WY, -17, SH, [], 3); granite(ground[1], -WY, -17, SH); granite(ground[1], -17, WY, -G); clerestory(ground[1], -WY, WY)
  granite(ground[2], -WX, -43, -G); granite(ground[2], -43, -39, SH); glazing(ground[2], -43, -39, SH, [], 1.33); granite(ground[2], -39, WX, -G); clerestory(ground[2], -WX, WX)
  sides(WX - 0.5, WY - 0.5).forEach((f: Side, k: number) => f.rect(D, -halfOf(WX, WY, k) + 0.5, halfOf(WX, WY, k) - 0.5, -G, SLAB[0]))
  if (hi) { lettering(W, w, -31.2); lettering(W, ground[0], 38) }

  crown({ D, C, R }, hi)
  return { W, O, S, D, C, R }
}

// -------------------------------------------------------------------- crown
const YR = -2, ZR = 29.1
/** Height of the crown's roof: two planes that fall north and south from the ridge. */
const crownZ = (y: number) => ZR - (y > YR ? 0.184 * (y - YR) : 0.174 * (YR - y))

function crown(p: { D: Part; C: Part; R: Part }, hi: boolean) {
  // eave line at the tips of the folds, counter-clockwise from the east point, and the foot on the roof
  const tip: XY[] = [[29.5, YR], [13.6, 26.7], [-13.6, 26.7], [-29.5, YR], [-19.7, -21.9], [19.7, -21.9]]
  const foot: XY[] = [[31.3, YR], [14.0, 26.2], [-14.0, 26.2], [-31.3, YR], [-20.2, -21.7], [20.2, -21.7]]
  const folds = [10, 12, 10, 6, 12, 6], inset = [1.05, 0.95, 1.05, 1.15, 0.95, 1.15]
  const at = (a: XY, b: XY, t: number): XY => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  const v = (q: XY, dz = 0): V3 => [q[0], q[1], crownZ(q[1]) + dz + G]
  const out: XY[] = [], LIP = 0.32
  tip.forEach((a: XY, s: number) => {
    const j = (s + 1) % 6, b = tip[j], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / L, ny = -(b[0] - a[0]) / L, n = folds[s]
    for (let i = 0; i < n; i++) {
      const T0 = at(a, b, i / n), T1 = at(a, b, (i + 1) / n), m = at(a, b, (i + 0.5) / n)
      const V: XY = [m[0] - nx * inset[s], m[1] - ny * inset[s]]
      const f = (t: number): V3 => { const q = at(foot[s], foot[j], t); return [q[0], q[1], ROOF - 0.04 + G] }
      const f0 = f(i / n), f1 = f((i + 1) / n), want: V3 = [nx, ny, 0]
      poly(p.R, [f0, f1, v(V, -LIP)], want)
      poly(p.D, [f0, v(V, -LIP), v(T0, -LIP)], want); poly(p.R, [f1, v(T1, -LIP), v(V, -LIP)], want)
      for (const [q, r] of [[T0, V], [V, T1]] as Array<[XY, XY]>) poly(p.D, [v(q, -LIP), v(r, -LIP), v(r), v(q)], want)
      out.push(T0, V)
    }
  })
  const north = out.filter((q: XY) => q[1] >= YR - 1e-9), south = out.filter((q: XY) => q[1] <= YR + 1e-9)
  const e = out[0]
  for (const ring of [north, [...south.filter((q: XY) => q !== e), e]]) for (const t of triangulate(ring)) poly(p.C, t.map((q: XY) => v(q)), [0, 0, 1])

  // standing ribs: herringbone at 30 degrees from the centre line, and the two seams
  const hit = (o: XY, d: XY): XY => { // where a ray leaves the outline
    let best = 0
    out.forEach((a: XY, i: number) => {
      const b = out[(i + 1) % out.length], ex = b[0] - a[0], ey = b[1] - a[1], det = d[0] * ey - d[1] * ex
      if (Math.abs(det) < 1e-9) return
      const t = ((a[0] - o[0]) * ey - (a[1] - o[1]) * ex) / det, s = ((a[0] - o[0]) * d[1] - (a[1] - o[1]) * d[0]) / det
      if (t > 1e-6 && s >= -1e-9 && s <= 1 + 1e-9 && (!best || t < best)) best = t
    })
    return [o[0] + d[0] * (best - 0.05), o[1] + d[1] * (best - 0.05)]
  }
  const rib = (a: XY, b: XY, w: number, h: number) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.8) return
    const e: V3 = [b[0] - a[0], b[1] - a[1], 0]
    const nx = (-(b[1] - a[1]) / L) * w, ny = ((b[0] - a[0]) / L) * w
    for (const s of [-1, 1]) {
      const q: V3[] = [v(a, h), v(b, h), v([b[0] + nx * s, b[1] + ny * s], 0.004), v([a[0] + nx * s, a[1] + ny * s], 0.004)]
      poly(p.D, q, [nx * s, ny * s, 0.05])
    }
    poly(p.D, [v(b, h), v([b[0] + nx, b[1] + ny], 0.004), v([b[0] - nx, b[1] - ny], 0.004)], e)
  }
  const PITCH = 2.48, c = Math.cos(Math.PI / 6), s = 0.5
  for (const ns of [1, -1]) for (const ew of [1, -1]) {
    const d: XY = [ew * c, ns * s]
    for (let i = 1; i < 12; i += hi ? 1 : 2) { const y = YR + ns * i * PITCH; if (y < 25.4 && y > -20.6) rib([ew * 0.02, y], hit([ew * 0.02, y], d), hi ? 0.07 : 0.1, 0.11) }
    for (let i = 0; i < 7; i += hi ? 1 : 2) { const x = ew * (0.02 + i * PITCH / Math.tan(Math.PI / 6)); if (Math.abs(x) < 28) rib([x, YR + ns * 0.02], hit([x, YR + ns * 0.02], d), hi ? 0.07 : 0.1, 0.11) }
  }
  rib([0, YR], hit([0, YR], [0, 1]), 0.09, 0.14); rib([0, YR], hit([0, YR], [0, -1]), 0.09, 0.14)
  rib([-29, YR], [29, YR], 0.09, 0.16)
}

// -------------------------------------------------------------------- lettering
function lettering(part: Part, f: { P: (u: number, z: number, d?: number) => V3 }, u0: number) {
  const L: Record<string, [number, Pt[][]]> = {
    K: [0.62, [[[0, 0], [0, 1]], [[0.58, 1], [0.04, 0.48], [0.62, 0]]]],
    U: [0.64, [[[0, 1], [0, 0.25], [0.15, 0], [0.49, 0], [0.64, 0.25], [0.64, 1]]]],
    L: [0.5, [[[0, 1], [0, 0], [0.5, 0]]]],
    T: [0.6, [[[0, 1], [0.6, 1]], [[0.3, 1], [0.3, 0]]]],
    R: [0.6, [[[0, 0], [0, 1], [0.42, 1], [0.58, 0.85], [0.58, 0.62], [0.42, 0.47], [0, 0.47]], [[0.34, 0.47], [0.6, 0]]]],
    P: [0.58, [[[0, 0], [0, 1], [0.42, 1], [0.58, 0.85], [0.58, 0.58], [0.42, 0.43], [0, 0.43]]]],
    A: [0.7, [[[0, 0], [0.35, 1], [0.7, 0]], [[0.13, 0.32], [0.57, 0.32]]]],
    S: [0.56, [[[0.54, 0.85], [0.4, 1], [0.15, 1], [0.02, 0.85], [0.02, 0.64], [0.15, 0.53], [0.42, 0.47], [0.55, 0.35], [0.55, 0.15], [0.4, 0], [0.14, 0], [0, 0.15]]]],
    D: [0.64, [[[0, 0], [0, 1], [0.36, 1], [0.64, 0.72], [0.64, 0.28], [0.36, 0], [0, 0]]]],
    E: [0.52, [[[0.52, 1], [0, 1], [0, 0], [0.52, 0]], [[0, 0.52], [0.46, 0.52]]]],
    N: [0.66, [[[0, 0], [0, 1], [0.66, 0], [0.66, 1]]]],
  }
  const word = (t: string, u: number, z: number, h: number) => {
    let x = 0
    for (const ch of t) {
      const [wd, ps] = L[ch]
      strokes(part, ps, { width: 0.16, depth: 0.07 / h, place: (a: number, b: number, d: number): V3 => f.P(u + (x + a) * h, z + b * h, d * h) })
      x += wd + 0.32
    }
  }
  word('KULTURPALAST', u0, 3.3, 0.42); word('DRESDEN', u0 + 0.85, 2.88, 0.24)
}

// -------------------------------------------------------------------- mural
type Pal = { C: Part; S: Part; D: Part; R: Part }
/**
 * Colour fields in the pixels of a 2000 x 652 frame that covers the wall, painted back to front:
 * C sand, S brick red, D slate, R grey; a star marks fields only the detail model has,
 * a plus those the low one keeps whatever their size.
 */
const FIELDS = `
S 60,75 165,92 185,48 235,40 245,60 245,135 150,120 95,110
D 245,30 330,24 425,28 385,62 300,58
S* 335,12 350,3 366,12 364,28 338,28
D 245,85 300,75 305,135 255,135
D 315,75 360,85 345,130 322,120
S 25,165 55,125 85,125 100,170 85,350 30,360 38,230
D 100,150 125,110 190,140 240,240 160,270 80,215
C* 56,130 70,122 82,132 80,158 66,166 56,152
C* 112,122 126,114 140,122 138,146 126,152 114,142
C 85,212 130,196 180,226 172,250 100,244
D 105,310 135,280 160,290 200,390 150,470 105,400 95,360
S* 140,305 162,345 150,385 132,350
C* 118,280 135,274 148,286 144,306 128,310 118,298
D 0,385 40,368 90,375 100,410 60,440 0,430
S 5,480 40,440 95,450 105,560 20,580
D 105,500 180,455 225,470 240,600 215,625 120,640 105,560
C 125,520 170,458 212,478 205,560 170,520 140,560 125,625 100,620
C* 180,585 225,540 236,590 215,615
D 0,583 98,570 95,615 0,622
S 262,378 330,250 408,160 415,230 300,380
D 300,380 335,205 400,190 445,235 440,310 475,330 470,490 420,440 370,500 300,480
C 340,212 378,196 412,208 426,240 414,282 396,280 384,248 350,236
S 300,330 345,300 385,300 385,360 330,372
C* 345,258 360,248 374,260 370,284 354,288
C* 420,330 440,318 462,350 474,480 455,484 440,380
S 250,515 330,460 430,500 482,540 372,560 345,558
R 330,440 372,418 410,440 420,490 390,528 345,518 326,484
S 344,450 372,436 398,452 404,488 384,512 352,502 340,480
S+ 525,264 534,286 558,287 540,302 546,326 525,313 504,326 510,302 492,287 516,286
D 400,60 430,30 480,25 530,4 575,45 572,215 430,225 425,130 400,120
C 405,50 440,40 470,90 500,100 480,132 430,124 412,90
R 505,58 535,45 560,60 552,112 520,120
S* 430,130 552,112 548,140 440,152
C* 432,222 440,205 465,212 560,210 558,224
S 498,335 545,306 580,304 608,330 590,372 505,362
D 480,390 505,340 535,340 550,392 540,600 492,582
R 545,380 575,338 604,346 625,395 612,610 552,604
D 612,375 630,332 655,340 698,400 702,615 645,622 620,560
S* 655,378 696,404 698,450 668,420
C* 512,346 528,340 538,356 532,376 516,376
C* 576,348 592,342 602,358 596,376 580,376
C* 624,344 640,338 652,354 646,372 630,374
C* 548,404 568,390 580,470 574,560 550,560
C* 626,392 646,380 652,470 636,470
D 410,585 540,585 545,610 480,640 440,612
S 625,155 758,155 758,222 682,222 625,275
S 738,195 778,50 832,112 838,205
S 843,20 868,60 892,130 915,230 882,302 850,200
D 742,180 752,138 790,118 822,140 838,222 748,226
C* 764,130 784,122 796,138 790,162 772,162
C* 716,128 732,118 740,140 730,180 720,180
R 610,275 645,220 690,225 700,300 640,352
S 655,265 690,218 722,232 740,300 728,335 680,342
S 700,330 850,310 862,470 704,482
C 712,268 752,248 802,272 796,342 790,470 760,474 760,370 748,474 728,470 736,350
C 812,236 852,222 860,192 884,200 892,245 878,292 832,272
D 930,200 992,200 992,330 930,330
D 718,612 780,482 822,440 862,448 892,500 890,602 800,642
C 788,575 830,560 855,618 810,636
C* 800,485 822,470 868,512 890,498 896,522 860,546
R 880,410 926,362 975,380 986,460 962,602 898,612
S 902,420 970,420 962,608 905,612
C 886,412 912,382 926,392 932,474 902,470
C 950,392 966,384 976,466 958,470
C* 938,346 954,338 968,352 962,372 944,372
D 980,342 1015,328 1045,350 1050,462 985,462
C* 988,338 1004,330 1014,344 1006,362 990,360
C* 988,396 1048,392 1048,404 990,408
S 960,560 1052,560 1050,642 965,642
D 972,600 990,574 1034,574 1056,602 1036,632 990,634
C* 995,592 1026,590 1030,612 1000,616
S 940,0 1212,0 1204,60 1130,92 1090,200 1060,222 1050,100 984,204 948,130
C 1108,14 1188,8 1172,50 1116,72 1136,40
D 1040,0 1088,0 1072,30 1048,24
C 1010,240 1036,200 1060,330 1052,352 1016,320 994,300
D 1130,182 1200,92 1216,72 1240,86 1252,120 1290,128 1292,212 1222,218 1112,226
R 1175,150 1205,122 1220,190 1196,208
C* 1208,88 1222,78 1236,92 1230,112 1214,112
C* 1252,122 1266,114 1276,128 1268,146 1254,144
C* 1205,190 1250,150 1244,206 1220,214
R 1310,92 1340,52 1420,58 1432,132 1418,242 1350,242 1330,170
D 1376,90 1420,64 1430,130 1416,238 1388,240
C 1336,70 1356,58 1392,96 1380,122 1392,180 1366,184 1360,130 1340,104
D* 1330,34 1348,24 1362,38 1356,60 1336,58
D* 1376,34 1394,26 1406,42 1398,62 1380,58
D 1440,110 1488,0 1512,0 1512,130 1562,210 1440,226
S 1512,42 1630,42 1630,150 1512,130
R 1452,182 1484,130 1516,150 1512,210 1470,212
C* 1468,130 1482,122 1494,136 1488,158 1472,156
C* 1524,136 1540,128 1554,142 1546,162 1528,160
D 1630,130 1668,172 1664,262 1642,252
C 1572,160 1584,118 1606,112 1614,150 1646,180 1644,252 1600,270 1578,246
R 1622,230 1650,190 1686,206 1696,300 1626,300
D 1690,62 1740,26 1840,10 1940,15 1972,90 1960,200 1902,330 1842,200 1692,182
R 1684,84 1714,58 1738,72 1752,132 1728,242 1704,222
C 1744,152 1776,130 1804,150 1802,190 1766,206
C 1858,142 1896,118 1918,140 1908,206 1866,212
C 1880,222 1912,216 1896,320 1874,300
C* 1706,40 1722,34 1732,48 1724,66 1708,62
C* 1812,92 1828,84 1840,98 1832,118 1816,116
C* 1896,76 1910,70 1922,84 1914,102 1898,100
C* 1832,70 1846,64 1856,78 1850,92 1836,90
S 1756,226 1842,212 1866,330 1766,332
S 1580,252 1626,252 1684,300 1690,360 1606,360
R 1408,350 1446,300 1452,262 1486,268 1502,330 1482,482 1432,482
D 1482,302 1512,240 1552,280 1594,340 1562,402 1502,400
C* 1492,250 1510,238 1526,252 1520,276 1500,278
C* 1454,276 1470,268 1484,282 1476,302 1458,300
C* 1408,340 1432,326 1448,344 1436,366 1414,362
S 1366,350 1420,352 1440,440 1440,560 1400,652 1330,652 1286,470 1262,356
C 1276,372 1392,366 1318,440 1286,424
C 1330,440 1388,372 1396,470 1366,500
D 1140,652 1112,520 1062,360 1088,340 1140,380 1150,520 1200,540
S 1120,340 1150,346 1142,470 1176,540 1236,536 1272,450 1300,500 1352,560 1336,652 1122,652 1112,500
D 1180,652 1210,560 1236,652
D 1262,560 1336,520 1310,600 1286,640
R 1062,130 1130,92 1106,226 1290,216 1290,380 1240,420 1120,420 1096,372 1112,330 1064,200
C+ 996,60 1016,34 1040,36 1054,66 1046,112 1064,200 1112,330 1096,372 1062,336 1026,112
D 1026,112 1062,336 1096,372 1084,400 1046,330 1018,130
C 1144,372 1172,366 1200,386 1236,370 1262,392 1270,440 1236,520 1184,538 1146,490
D 1172,382 1200,416 1240,394 1236,412 1200,424 1168,400
C+ 1262,398 1340,474 1432,504 1524,540 1566,512 1592,510 1580,528 1640,524 1604,566 1524,562 1404,548 1300,500
D 1300,500 1404,548 1524,562 1520,574 1400,566 1330,536
C+ 1146,300 1160,258 1192,240 1232,250 1252,296 1244,342 1218,352 1230,300 1196,262 1164,306 1172,346 1152,336
R* 1164,306 1196,262 1230,300 1222,340 1200,366 1178,350
C 1174,300 1198,280 1218,302 1212,338 1198,356 1182,340
S 1320,310 1340,272 1380,262 1424,274 1440,300 1408,300 1380,284 1352,296 1344,330 1356,350 1334,352
C* 1360,312 1398,306 1410,322 1392,340 1368,336
S 1372,318 1398,320 1392,344 1378,342
D 1600,382 1628,326 1656,330 1712,382 1704,520 1692,612 1650,612 1640,470
C* 1630,340 1646,332 1658,346 1652,366 1634,364
R 1490,480 1632,460 1636,622 1490,622
C 1472,402 1498,384 1530,380 1552,442 1546,480 1500,482 1482,452
D 1490,350 1512,334 1530,352 1526,380 1500,384
C* 1500,350 1514,344 1522,358 1514,374 1502,370
C* 1494,492 1552,488 1594,452 1602,470 1556,506 1496,512
S 1762,400 1862,330 1902,450 1882,552 1792,562
D 1684,322 1712,284 1746,290 1764,350 1744,440 1692,392
C* 1708,296 1724,290 1736,304 1728,322 1712,318
C 1696,350 1750,340 1756,372 1716,384
C 1772,376 1796,352 1836,356 1848,392 1832,442 1786,442
D* 1786,340 1812,322 1836,338 1834,350 1788,352
D 1882,382 1902,340 1926,352 1958,420 1948,612 1892,602 1898,480
C* 1890,350 1904,340 1918,352 1910,374 1894,372
C 1776,452 1800,420 1812,456 1884,488 1880,498 1816,492 1822,540 1788,560
D 1790,540 1826,530 1852,626 1822,626 1808,570 1796,620 1770,622
C 1686,522 1714,498 1746,524 1772,600 1752,612 1716,560 1690,606 1672,590
`
function mural(f: { P: (u: number, z: number, d?: number) => V3; n: V3 }, hi: boolean, pal: Pal) {
  const FW = 2000, FH = 652, U0 = -27, U1 = 3, Z0 = SLAB[1], Z1 = SOFFIT
  type Piece = { ring: XY[]; c: keyof Pal }
  const areaOf = (r: XY[]) => { let a = 0; r.forEach((p: XY, i: number) => { const q = r[(i + 1) % r.length]; a += p[0] * q[1] - q[0] * p[1] }); return a / 2 }
  const cut = (r: XY[], a: XY, b: XY, keep: number): XY[] => { // the part left (+1) or right (-1) of a-b
    const d = (p: XY) => keep * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])), o: XY[] = []
    r.forEach((p: XY, i: number) => {
      const q = r[(i + 1) % r.length], x = d(p), y = d(q), e = 1e-6
      if (x >= -e) o.push(p)
      if ((x > e && y < -e) || (x < -e && y > e)) { const t = x / (x - y); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]) }
    })
    return o.length > 2 && Math.abs(areaOf(o)) > 2 ? o : []
  }
  const same = (a: XY, b: XY) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-6
  const turnAt = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
  /** Convex pieces joined along whole shared edges into as few convex parts as a greedy pass finds. */
  const convexParts = (ring: XY[]) => join(triangulate(ring).map((t: XY[]) => (areaOf(t) > 0 ? t : [...t].reverse())).filter((t: XY[]) => areaOf(t) > 2))
  function join(ps: XY[][]): XY[][] {
    for (let i = 0; i < ps.length; i++) next: for (let j = i + 1; j < ps.length; j++) for (let a = 0; a < ps[i].length; a++) for (let b = 0; b < ps[j].length; b++) {
      const A = ps[i], B = ps[j]
      if (!same(A[a], B[(b + 1) % B.length]) || !same(A[(a + 1) % A.length], B[b])) continue
      const m: XY[] = []
      for (let k = 1; k <= A.length; k++) m.push(A[(a + k) % A.length])
      for (let k = 2; k < B.length; k++) m.push(B[(b + k) % B.length])
      if (!m.every((p: XY, k: number) => turnAt(m[(k + m.length - 1) % m.length], p, m[(k + 1) % m.length]) > -1e-6)) continue
      ps[i] = m; ps.splice(j, 1); j = i // look again with the larger piece
      continue next
    }
    return ps
  }
  let pieces: Piece[] = []
  // the ground: slabs of two sizes would only add noise, so one field
  pieces.push({ ring: [[0, 0], [FW, 0], [FW, FH], [0, FH]], c: 'C' })
  for (const line of FIELDS.trim().split('\n')) {
    const [tag, ...pts] = line.split(' '), c = tag[0] as keyof Pal
    if (!hi && tag[1] === '*') continue
    const ring = pts.map((p: string) => p.split(',').map(Number) as XY)
    if (!hi && tag[1] !== '+' && Math.abs(areaOf(ring)) < 11000) continue
    for (const t of convexParts(ring)) {
      const next: Piece[] = []
      for (const p of pieces) {
        let rest = p.ring
        const outer: XY[][] = []
        for (let i = 0; i < t.length && rest.length; i++) { const a = t[i], b = t[(i + 1) % t.length], o = cut(rest, a, b, -1); if (o.length) outer.push(o); rest = cut(rest, a, b, 1) }
        if (!rest.length) next.push(p); else for (const o of outer) next.push({ ring: o, c: p.c })
      }
      next.push({ ring: t, c }); pieces = next
    }
  }
  const map = (p: XY): V3 => f.P(U0 + ((U1 - U0) * p[0]) / FW, Z1 - ((Z1 - Z0) * p[1]) / FH, 0.1)
  for (const c of ['C', 'S', 'D', 'R'] as Array<keyof Pal>)
    for (const ring of join(pieces.filter((p: Piece) => p.c === c).map((p: Piece) => p.ring))) {
      const slim = ring.filter((p: XY, i: number) => turnAt(ring[(i + ring.length - 1) % ring.length], p, ring[(i + 1) % ring.length]) > 1)
      poly(pal[c], (slim.length > 2 ? slim : ring).map(map), f.n)
    }
  // a sand-coloured bed behind, so hairlines between fields never show the core
  poly(pal.C, [f.P(U0, Z0, 0.02), f.P(U1, Z0, 0.02), f.P(U1, Z1, 0.02), f.P(U0, Z1, 0.02)], f.n)
}

if (import.meta.main) {
  // At night the 2010 photo shows the grille and the crown's walls washed from the roof edge.
  const wash = (p: V3) => (p[2] > SLAB[1] + G && p[2] < SOFFIT + G ? 0.55 : p[2] > ROOF ? 0.3 : 0.12)
  for (const detail of [false, true]) {
    const m = build(detail)
    writeModel(`models/dresden-kulturpalast${detail ? '.detail' : ''}.glb`, 'dresden-kulturpalast', [
      { part: m.W, material: { ...finish('white-concrete', 0xf0ede6), floodlight: wash } },
      { part: m.O, material: { ...PALETTE.window, color: 0x6f9ea3 } },
      { part: m.S, material: { ...finish('red-granite', 0x7a493d), floodlight: wash } },
      { part: m.D, material: { ...finish('aubergine-bronze', 0x3a363b), floodlight: wash } },
      { part: m.C, material: { ...finish('sand-copper', 0xb9a288), floodlight: wash } },
      { part: m.R, material: { ...finish('roof-grey', 0x6c7672), floodlight: wash } },
    ])
  }
}
