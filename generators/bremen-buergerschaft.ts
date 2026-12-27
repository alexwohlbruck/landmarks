/**
 * Haus der Bürgerschaft, Bremen: the state parliament on the Marktplatz, by
 * Wassili Luckhardt, 1962-1966. A market block under a folded copper roof, a
 * square plenary block with a big rooflight towards the cathedral, a glazed
 * link between them, a low stair block on the south-east and a small brick
 * house by the garden steps.
 *
 * Frame: origin 53.07536 N 8.80768 E, bearing 39.5: +y (north) is the side
 * to the Domshof and the town hall (compass 39.5), -x is the market front.
 *
 * Sources
 *   OpenStreetMap (ODbL): way/164227999 and its parts (relations 3355037/38,
 *     3376217-3376230, ways 247310747/54): outline, the 8 and 7 bays, the
 *     recessed ground floor and every column; way/227603595, the glass bridge.
 *   LoD2 building model, Landesamt GeoInformation Bremen, CC BY 4.0 (2026):
 *     https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *   DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0:
 *     https://geodienste.bremen.de/wms_dop20_2023
 * Photos (evidence)
 *   Haus der Bürgerschaft Bremen 2026-02-01 01.jpg, 02.jpg: Leonhard Lenz, CC0
 *     https://commons.wikimedia.org/wiki/File:Haus_der_B%C3%BCrgerschaft_Bremen_2026-02-01_01.jpg
 *     https://commons.wikimedia.org/wiki/File:Haus_der_B%C3%BCrgerschaft_Bremen_2026-02-01_02.jpg
 *   2018-12-30-Haus-der-Buergerschaft.jpg: Gunnar Klack, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2018-12-30-Haus-der-Buergerschaft.jpg
 *   2019 - Bremische Bürgerschaft.jpg: JoachimKohler-HB, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2019_-_Bremische_B%C3%BCrgerschaft.jpg
 *   Grasmarkt Bürgerschaft.jpg, Domstufen Bürgerschaft.JPG: Ulamm, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Grasmarkt_B%C3%BCrgerschaft.jpg
 *     https://commons.wikimedia.org/wiki/File:Domstufen_B%C3%BCrgerschaft.JPG
 *   Bürgerschaft 2007-2.JPG: Jaggele25, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:B%C3%BCrgerschaft_2007-2.JPG
 *   689Skulpturengarten Bremen.jpg: Ulamm, CC BY-SA 3.0 (the garden side)
 *     https://commons.wikimedia.org/wiki/File:689Skulpturengarten_Bremen.jpg
 *   Bremische bürgerschaft 02.JPG: Rami Tarawneh, CC BY 2.5 (the reliefs)
 *     https://commons.wikimedia.org/wiki/File:Bremische_b%C3%BCrgerschaft_02.JPG
 *   Bremen bei Nacht - Marktplatz Bürgerschaft bis Rathaus.jpg: Godewind,
 *     CC BY-SA 3.0 de (night: no floodlit walls)
 *     https://commons.wikimedia.org/wiki/File:Bremen_bei_Nacht_-_Marktplatz_B%C3%BCrgerschaft_bis_Rathaus.jpg
 *
 * Measured (LoD2): roof heights: fold 17.7 to 18.6 m, eaves 18.1, attic 19.7,
 *   rooflight 20.5, units to 20.9, link 16.5/17.2, stair block 16.3, garden
 *   house 13.1. Measured (OSM): plan, bays (3.33 m and 3.35 m), columns.
 * Scaled from photos: soffit 4.15, reliefs 4.05-5.65, glazing to 16.65,
 *   parapet band 8.5-10.15, brick panels to 16.4, bridge 8.1-10.7.
 * Estimated: depths of frames and recesses, the ground-floor glazing of the
 *   sides, the link's garden side (mirrored from the Domshof side).
 * Not photographed: the south-east wall of the stair block, kept plain brick.
 * The reliefs (Bernhard Heiliger) are abstract stand-ins, not copies.
 * Left out: the lettering on the brick panel, the gilt of the reliefs' pebbles
 *   (six materials), the flag, floodlights on the eaves, the market steps.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, windowVariant } from './palette'

export type XY = [number, number]

// ===== Triangulation ========================================================
// Ear clipping; holes are joined by bridges tested against the ring as it
// grows, so many holes never leave a gap. Fails loudly.
const crossP = (o: XY, a: XY, b: XY) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
const ringArea = (r: XY[]) => r.reduce((s: number, p: XY, i: number) => { const q = r[(i + 1) % r.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0) / 2
export const orient = (r: XY[], ccw: boolean) => ((ringArea(r) > 0) === ccw ? r : [...r].reverse())
function segX(a: XY, b: XY, c: XY, d: XY) {
  const d1 = crossP(c, d, a), d2 = crossP(c, d, b), d3 = crossP(a, b, c), d4 = crossP(a, b, d)
  return d1 * d2 < -1e-12 && d3 * d4 < -1e-12
}
const onSeg = (p: XY, a: XY, b: XY) => {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (l < 1e-12 || Math.abs(crossP(a, b, p)) / l > 1e-7) return false
  const t = ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (l * l)
  return t > 1e-9 && t < 1 - 1e-9
}
export function triangulate(outer: XY[], holes: XY[][] = []): XY[][] {
  let ring = orient(outer, true).slice()
  const hs = holes.map((h: XY[]) => orient(h, false)).sort((a: XY[], b: XY[]) => Math.max(...b.map((p: XY) => p[0])) - Math.max(...a.map((p: XY) => p[0])))
  hs.forEach((h: XY[], hi: number) => {
    const others = hs.slice(hi + 1)
    let best: [number, number, number] | null = null
    for (let i = 0; i < h.length; i++) for (let j = 0; j < ring.length; j++) {
      const a = h[i], b = ring[j], d = Math.hypot(a[0] - b[0], a[1] - b[1])
      if (best && d >= best[2]) continue
      let ok = true
      for (const r of [ring, h, ...others]) for (let k = 0; k < r.length && ok; k++) {
        const c = r[k], e = r[(k + 1) % r.length]
        if (c === a || e === a || c === b || e === b) continue
        if ((c[0] === b[0] && c[1] === b[1]) || (e[0] === b[0] && e[1] === b[1])) continue
        if (segX(a, b, c, e)) ok = false
      }
      const pv = ring[(j + ring.length - 1) % ring.length], nx = ring[(j + 1) % ring.length]
      const l1 = crossP(pv, b, a) > 1e-12, l2 = crossP(b, nx, a) > 1e-12
      if (crossP(pv, b, nx) > 0 ? !(l1 && l2) : !(l1 || l2)) ok = false
      if (ok) for (const r of [ring, h, ...others]) for (const q of r) if (ok && q !== a && q !== b && !(q[0] === b[0] && q[1] === b[1]) && onSeg(q, a, b)) ok = false
      if (ok) best = [i, j, d]
    }
    if (!best) throw new Error('no bridge')
    const [i, j] = best as [number, number, number]
    ring = [...ring.slice(0, j + 1), ...h.slice(i), ...h.slice(0, i), h[i], ring[j], ...ring.slice(j + 1)]
  })
  const idx = ring.map((_: XY, i: number) => i), tris: XY[][] = []
  const inTri = (p: XY, a: XY, b: XY, c: XY) => crossP(a, b, p) > 1e-9 && crossP(b, c, p) > 1e-9 && crossP(c, a, p) > 1e-9
  while (idx.length > 3) {
    let cut = false
    for (let k = 0; k < idx.length; k++) {
      const a = ring[idx[(k + idx.length - 1) % idx.length]], b = ring[idx[k]], c = ring[idx[(k + 1) % idx.length]]
      if (crossP(a, b, c) <= 1e-9) continue
      let empty = true
      for (const m of idx) {
        const p = ring[m]
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue
        if (inTri(p, a, b, c) || onSeg(p, c, a)) { empty = false; break }
      }
      if (!empty) continue
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break
    }
    if (!cut) {
      const k = idx.findIndex((_: number, k2: number) => Math.abs(crossP(ring[idx[(k2 + idx.length - 1) % idx.length]], ring[idx[k2]], ring[idx[(k2 + 1) % idx.length]])) <= 1e-9)
      if (k < 0) throw new Error('triangulate: stuck')
      idx.splice(k, 1)
    }
  }
  if (idx.length === 3 && crossP(ring[idx[0]], ring[idx[1]], ring[idx[2]]) > 1e-9) tris.push(idx.map((i: number) => ring[i]))
  return tris
}

// ===== Primitives ===========================================================
/** A convex polygon, wound to face `out`. */
export function poly(part: Part, q: V3[], out: V3) {
  let n: V3 = [0, 0, 0]
  q.forEach((a: V3, i: number) => {
    const b = q[(i + 1) % q.length]
    n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
  })
  const pts = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...q].reverse() : q
  for (let i = 1; i < pts.length - 1; i++) {
    const [a, b, c] = [pts[0], pts[i], pts[i + 1]]
    const cr = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]
    if (Math.hypot(cr[0], cr[1], cr[2]) > 1e-6) part.tri(a, b, c)
  }
}
/** A wall frame from a to b: s along it, d out of it (right of travel), h up. */
export function face(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, h: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, h]
  return { a, b, L, t, o, P, N: [o[0], o[1], 0] as V3 }
}
export type Face = ReturnType<typeof face>
/** The same face shifted out by d (s unchanged). */
export const shift = (F: Face, d: number): Face => face([F.a[0] + F.o[0] * d, F.a[1] + F.o[1] * d], [F.b[0] + F.o[0] * d, F.b[1] + F.o[1] * d])
export const rect = (s0: number, s1: number, h0: number, h1: number): XY[] => [[s0, h0], [s1, h0], [s1, h1], [s0, h1]]
/** A flat polygon with no holes on a face at depth d. */
export function flat(part: Part, F: Face, pts: XY[], d: number, side = 1) {
  for (const t of triangulate(pts)) poly(part, t.map(([s, h]: XY) => F.P(s, h, d)), [F.N[0] * side, F.N[1] * side, 0])
}
/** A box on a face: s0..s1, h0..h1, d0..d1 out. `skip`: f(ront) k(back) l r t b. */
export function fbox(part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d0: number, d1: number, skip = 'k') {
  const P = F.P, N = F.N, T: V3 = [F.t[0], F.t[1], 0]
  if (!skip.includes('f')) poly(part, [P(s0, h0, d1), P(s1, h0, d1), P(s1, h1, d1), P(s0, h1, d1)], N)
  if (!skip.includes('k')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h1, d0), P(s0, h1, d0)], [-N[0], -N[1], 0])
  if (!skip.includes('l')) poly(part, [P(s0, h0, d0), P(s0, h0, d1), P(s0, h1, d1), P(s0, h1, d0)], [-T[0], -T[1], 0])
  if (!skip.includes('r')) poly(part, [P(s1, h0, d0), P(s1, h0, d1), P(s1, h1, d1), P(s1, h1, d0)], T)
  if (!skip.includes('t')) poly(part, [P(s0, h1, d0), P(s1, h1, d0), P(s1, h1, d1), P(s0, h1, d1)], [0, 0, 1])
  if (!skip.includes('b')) poly(part, [P(s0, h0, d0), P(s1, h0, d0), P(s1, h0, d1), P(s0, h0, d1)], [0, 0, -1])
}
/** An axis-aligned box; skip: s(outh) n w e t b. */
export function box(part: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, skip = '') {
  fbox(part, face([x0, y0], [x1, y0]), 0, x1 - x0, z0, z1, -(y1 - y0), 0, skip.replace(/[nsew]/g, (c: string) => ({ s: 'f', n: 'k', w: 'l', e: 'r' })[c] as string))
}
/** A thick plate: outline `pts` in the face plane, from depth d0 to d1. */
export function plate(part: Part, F: Face, pts0: XY[], d0: number, d1: number, back = false) {
  const pts = orient(pts0, true)
  flat(part, F, pts, d1)
  if (back) flat(part, F, pts, d0, -1)
  pts.forEach((p: XY, i: number) => {
    const q = pts[(i + 1) % pts.length], ds = q[0] - p[0], dh = q[1] - p[1]
    if (Math.hypot(ds, dh) < 1e-6) return
    poly(part, [F.P(p[0], p[1], d0), F.P(q[0], q[1], d0), F.P(q[0], q[1], d1), F.P(p[0], p[1], d1)], [F.t[0] * dh, F.t[1] * dh, -ds])
  })
}

const N_FACE = (y: number, x0: number, x1: number): Face => face([x1, y], [x0, y])
const S_FACE = (y: number, x0: number, x1: number): Face => face([x0, y], [x1, y])
const W_FACE = (x: number, y0: number, y1: number): Face => face([x, y1], [x, y0])
const E_FACE = (x: number, y0: number, y1: number): Face => face([x, y0], [x, y1])

// ===== The building =========================================================
const SOFFIT = 4.15, BRICKTOP = 16.4, PANETOP = 16.52, FRAMETOP = 16.65
const MARKET = Array.from({ length: 8 }, (_: unknown, i: number) => 14 - 3.33 * i)
const PLENAR = Array.from({ length: 7 }, (_: unknown, i: number) => -3.3 + 3.35 * i)

function build(detail: boolean) {
  const brick = new Part(), slate = new Part(), win = new Part(), alu = new Part(), green = new Part(), cast = new Part()

  const RB = 0.42 // where a relief or parapet panel leaves its dark backing
  /** One cast relief: a rough slab with a cluster of upright ribs and a few discs. */
  function relief(F: Face, s: number, k: number) {
    const w = 1.42, h0 = 4.05, h1 = 5.65
    if (!detail) {
      fbox(cast, F, s - w, s + w, h0, h1, RB, 0.6, '')
      const c = s + [-0.7, 0.35, 0.8, -0.8, -0.1, 0.3, -0.55, 0.55][k % 8]
      fbox(cast, F, c - 0.26, c + 0.26, h0 - 0.06, h1 + 0.12, 0.6, 0.72)
      return
    }
    const q0 = k + (F.N[1] > 0.5 ? 8 : 0) // the two fronts differ
    const rnd = (n: number) => { const v = Math.sin((q0 + 1) * 12.9898 + n * 78.233) * 43758.5453; return v - Math.floor(v) }
    const bump = (x: number, r: number) => Math.max(0, 1 - (x / r) ** 2)
    // a slab whose face swells and folds, split by a bundle of deep-cut upright ribs
    const c = [-0.7, 0.3, 0.85, -0.85, -0.05, 0.5, -0.45, 0.65][k % 8] + (rnd(1) - 0.5) * 0.2, n = 4 + Math.floor(rnd(2) * 3), pitch = 0.15
    const c2 = c > 0 ? -1.12 + rnd(3) * 0.25 : 1.12 - rnd(3) * 0.25 // a lone rib on the plain side
    const cols: { x: number; rib: number }[] = []
    for (let i = 0; i <= 2 * n; i++) cols.push({ x: c + (i / 2 - n / 2) * pitch, rib: i % 2 ? 1 : -1 })
    cols.push({ x: c2 - 0.12, rib: 0 }, { x: c2, rib: 0.7 }, { x: c2 + 0.12, rib: 0 })
    for (let i = 0; i <= 8; i++) { const x = -w + (i * w) / 4; if (i % 8 === 0 || cols.every((o: { x: number }) => Math.abs(o.x - x) > 0.13)) cols.push({ x, rib: 0 }) }
    const line = cols.filter((o: { x: number }) => Math.abs(o.x) <= w + 1e-6).sort((a: { x: number }, b: { x: number }) => a.x - b.x)
    const m1 = 0.35 + rnd(4) * 0.35, m2 = m1 + (rnd(5) - 0.5) * 0.35, rows = 7
    const grid = line.map((o: { x: number; rib: number }, i: number): V3[] => {
      const edge = i === 0 || i === line.length - 1, r = (a: number) => rnd(20 + i * 9 + a)
      const top = h1 + (edge ? 0 : o.rib > 0 ? 0.06 + r(0) * 0.2 : o.rib < 0 ? -0.05 : (r(0) - 0.5) * 0.12), low = h0 + (edge ? 0 : o.rib > 0 ? -r(1) * 0.1 : (r(1) - 0.4) * 0.08)
      return Array.from({ length: rows + 1 }, (_: unknown, j: number): V3 => {
        const v = j / rows, ridge = m1 + ((m2 - m1) * (o.x + w)) / (2 * w) + 0.05 * Math.sin(o.x * 3 + q0)
        let d = 0.62 + 0.13 * bump(v - ridge, 0.2) + (r(j + 2) - 0.5) * 0.05
        if (o.rib > 0) d = 0.78 + r(j + 2) * 0.1 - (o.rib < 1 ? 0.08 : 0) - 0.16 * bump(v - 0.2 - r(8) * 0.6, 0.16)
        if (o.rib < 0) d = 0.5 + r(j + 2) * 0.04
        return F.P(s + o.x, low + (top - low) * v, j === 0 || j === rows || edge ? Math.min(d, 0.7) : d)
      })
    })
    const deep = (p: V3): V3 => { const a = (p[0] - F.P(0, 0, RB)[0]) * F.N[0] + (p[1] - F.P(0, 0, RB)[1]) * F.N[1]; return [p[0] - F.N[0] * a, p[1] - F.N[1] * a, p[2]] }
    for (let i = 0; i + 1 < grid.length; i++) {
      const A = grid[i], B = grid[i + 1]
      for (let j = 0; j < rows; j++) { poly(cast, [A[j], B[j], B[j + 1]], F.N); poly(cast, [A[j], B[j + 1], A[j + 1]], F.N) }
      poly(cast, [A[rows], B[rows], deep(B[rows])], [0, 0, 1]); poly(cast, [A[rows], deep(B[rows]), deep(A[rows])], [0, 0, 1])
      poly(cast, [A[0], B[0], deep(B[0])], [0, 0, -1]); poly(cast, [A[0], deep(B[0]), deep(A[0])], [0, 0, -1])
      poly(cast, [deep(A[0]), deep(B[0]), deep(B[rows]), deep(A[rows])], [-F.N[0], -F.N[1], 0])
    }
    for (const [G, g] of [[grid[0], -1], [grid[grid.length - 1], 1]] as [V3[], number][]) for (let j = 0; j < rows; j++) poly(cast, [G[j], G[j + 1], deep(G[j + 1]), deep(G[j])], [F.t[0] * g, F.t[1] * g, 0])
    // pebbles gathered at the ribs, a few larger ones on the plain part
    const disc = (q: number, h: number, r: number, d: number) => plate(cast, F, Array.from({ length: 7 }, (_: unknown, i: number): XY => [q + r * Math.cos((i * Math.PI) / 3.5), h + r * (0.85 + 0.3 * rnd(i)) * Math.sin((i * Math.PI) / 3.5)]), 0.6, d)
    for (let i = 0; i < 5; i++) disc(s + Math.max(-1.25, Math.min(1.25, c + (rnd(100 + i) - 0.5) * 0.75)), h0 + 0.35 + rnd(110 + i) * 0.9, 0.055 + rnd(120 + i) * 0.045, 0.95)
    for (let i = 0; i < 3; i++) disc(s + (c > 0 ? -1 : 1) * (0.15 + rnd(130 + i) * 0.75), h0 + 0.3 + rnd(140 + i) * 0.95, 0.07 + rnd(150 + i) * 0.1, 0.87)
  }

  /** One window bay on a dark wall face: metal frame, glass, parapet band. */
  function bay(F: Face, s: number, k: number, garden = false) {
    const w = 1.37, lo = 5.65, b0 = 8.5, b1 = 10.15
    if (garden) { fbox(slate, F, s - 1.36, s + 1.36, 4.05, lo, 0, RB); fbox(alu, F, s - 1.42, s + 1.42, 4.05, lo, RB, 0.6, ''); if (detail) for (let i = 0; i < 9; i++) fbox(alu, F, s - 1.28 + i * 0.32 - 0.04, s - 1.28 + i * 0.32 + 0.04, 4.12, lo - 0.07, 0.6, 0.66) }
    else { fbox(slate, F, s - 1.36, s + 1.36, 4.05, lo, 0, RB, 'k'); relief(F, s, k) }
    if (!detail) {
      fbox(slate, F, s - w, s + w, lo, FRAMETOP, 0, 0.36, 'fkb'); fbox(alu, F, s - w, s + w, lo, FRAMETOP, 0.36, 0.5, 'kb')
      for (const [a, b] of [[lo + 0.02, b0], [b1, PANETOP]]) for (const g of [-1, 1]) flat(win, F, rect(Math.min(s + g * 0.07, s + g * 1.24), Math.max(s + g * 0.07, s + g * 1.24), a, b), 0.56)
      flat(slate, F, rect(s - 1.24, s + 1.24, b0 + 0.1, b1 - 0.1), 0.56)
      for (let i = 0; i < 6; i++) { const q = s - 1.24 + ((i + 0.5) * 2.48) / 6; flat(alu, F, rect(q - 0.08, q + 0.08, b0 + 0.1, b1 - 0.1), 0.62) }
      return
    }
    const j = w - 0.13
    fbox(slate, F, s - w, s + w, lo, FRAMETOP, 0, 0.36, 'fkb')
    fbox(alu, F, s - w, s - j, lo, FRAMETOP, 0.26, 0.5, 'kblt'); fbox(alu, F, s + j, s + w, lo, FRAMETOP, 0.26, 0.5, 'kbrt'); fbox(alu, F, s - w, s + w, lo, FRAMETOP, 0.36, 0.5, 'fktb')
    fbox(alu, F, s - j, s + j, PANETOP, FRAMETOP, 0.26, 0.5, 'klrt'); fbox(alu, F, s - w, s + w, PANETOP, FRAMETOP, 0.36, 0.5, 'fklrb')
    flat(win, F, rect(s - j, s + j, lo, PANETOP), 0.26)
    const m = [-j / 2, 0, j / 2]
    for (const q of m) { fbox(slate, F, s + q - 0.035, s + q + 0.035, lo, b0, 0.26, 0.38, 'kbt'); fbox(slate, F, s + q - 0.035, s + q + 0.035, b1, PANETOP, 0.26, 0.38, 'kbt') }
    // dark transoms: low sashes in the two middle lights, long lights outside
    const tr = (l: number, h: number) => { const a = s - j + (l * j) / 2 + (l ? 0.035 : 0), b = s - j + ((l + 1) * j) / 2 - (l < 3 ? 0.035 : 0); fbox(slate, F, a, b, h - 0.05, h + 0.05, 0.26, 0.34, 'klr') }
    for (const l of [1, 2]) { tr(l, 7.35); tr(l, 11.75); tr(l, 15.25) }
    for (const l of [0, 3]) tr(l, 13.1)
    // the parapet band: upright bars before a dark ground, with two rails
    fbox(slate, F, s - j, s + j, b0, b1, 0.26, 0.33, 'klr')
    for (const h of [b0, b1 - 0.1]) fbox(alu, F, s - j, s + j, h, h + 0.1, 0.33, 0.45, 'klr')
    for (let i = 0; i < 13; i++) { const q = s - j + ((i + 0.5) * 2 * j) / 13; fbox(alu, F, q - 0.032, q + 0.032, b0 + 0.1, b1 - 0.1, 0.33, 0.43, 'ktb') }
  }
  /** Dark strips between the bays, with their raised middle. */
  function between(F: Face, cs: number[], h1: number) {
    if (detail) for (let i = 0; i < cs.length - 1; i++) { const s = (cs[i] + cs[i + 1]) / 2; fbox(slate, F, s - 0.16, s + 0.16, SOFFIT, h1, 0, 0.12); for (const h of [5.6, 8.5, 10.1, 13.3]) fbox(slate, F, s - 0.29, s + 0.29, h - 0.04, h + 0.04, 0, 0.17, 'k') }
  }
  /** Columns under an upper storey: slabs across the face, on the real ground. */
  const column = (x: number, y: number, dx: number, dy: number) => box(slate, x - dx, x + dx, y - dy, y + dy, 0, SOFFIT, 'tb')
  /** Framed glass on the dark ground floor. */
  function shopfront(F: Face, s0: number, s1: number, h0: number, h1: number, n: number, mat = alu) {
    if (!detail) { flat(win, F, rect(s0, s1, h0, h1), 0.06); return }
    flat(win, F, rect(s0, s1, h0, h1), 0.06)
    for (let i = 0; i <= n; i++) { const q = s0 + ((s1 - s0) * i) / n; fbox(mat, F, q - 0.05, q + 0.05, h0, h1, 0, 0.14) }
    for (const h of [h0, h1]) fbox(mat, F, s0 - 0.05, s1 + 0.05, h - 0.05, h + 0.05, 0, 0.16)
  }

  // ----- market block -----------------------------------------------------------
  {
    const X = -23.05, XB = -11.2, Y0 = -11.0, Y1 = 15.8, RX0 = -24.3, RX1 = -11.05, RY0 = -11.85, RY1 = 16.65
    const F = W_FACE(X, Y0, Y1), S = (y: number) => Y1 - y, V = 17.7, PK = 18.65
    const prof: XY[] = [[RY1, V], [15.75, V]] // the folds, from the Domshof end
    MARKET.forEach((c: number, i: number) => { prof.push([c, PK]); if (i < 7) prof.push([c - 1.515, V], [c - 1.815, V]) })
    prof.push([MARKET[7] - 1.75, V], [RY0, V])
    // dark core up to the underside of the folds
    const T = 0.6, inner = prof.filter((p: XY) => p[0] < Y1 && p[0] > Y0)
    const top: XY[] = [[S(Y0), V - T], ...inner.map(([y, h]: XY): XY => [S(y), h - T]).reverse(), [0, V - T]]
    plate(slate, F, [[0, SOFFIT], [S(Y0), SOFFIT], ...top], -(XB - X), 0, true)
    // soffit
    box(alu, -23.3, XB - 0.08, Y0 - 0.32, Y1 + 0.32, SOFFIT - 0.06, SOFFIT + 0.06, '')
    for (const [a, b] of [[Y1 - 0.05, 16.22], [-11.42, Y0 + 0.05]]) { // brick side panels, bay end piers
      box(brick, -23.75, -12.9, a, b, SOFFIT - 0.14, BRICKTOP, '')
      box(brick, -11.75, -10.95, a - 0.3, b - 0.35, 0, BRICKTOP, 'b')
    }
    MARKET.forEach((c: number, i: number) => bay(F, S(c), i))
    between(F, MARKET.map(S), 16.75)
    // folded roof: pale fascia and soffit, copper on top
    const cu = 0.16, R = W_FACE(RX0, RY0, RY1), Q = (y: number) => RY1 - y, D = RX1 - RX0
    for (let i = 0; i < prof.length - 1; i++) {
      const [a, ha] = prof[i], [b, hb] = prof[i + 1], sa = Q(a), sb = Q(b), up: V3 = [0, 0, 1], P = R.P
      poly(alu, [P(sa, ha - T, -D), P(sb, hb - T, -D), P(sb, hb - T, 0), P(sa, ha - T, 0)], [0, 0, -1])
      poly(alu, [P(sa, ha - T, 0), P(sb, hb - T, 0), P(sb, hb - cu, 0), P(sa, ha - cu, 0)], R.N)
      poly(alu, [P(sa, ha - T, -D), P(sb, hb - T, -D), P(sb, hb - cu, -D), P(sa, ha - cu, -D)], [1, 0, 0])
      poly(green, [P(sa, ha, 0.08), P(sb, hb, 0.08), P(sb, hb, -D - 0.05), P(sa, ha, -D - 0.05)], up)
      poly(green, [P(sa, ha - cu, 0.08), P(sb, hb - cu, 0.08), P(sb, hb, 0.08), P(sa, ha, 0.08)], R.N)
      poly(green, [P(sa, ha - cu, -D - 0.05), P(sb, hb - cu, -D - 0.05), P(sb, hb, -D - 0.05), P(sa, ha, -D - 0.05)], [1, 0, 0])
      poly(green, [P(sa, ha - cu, 0), P(sb, hb - cu, 0), P(sb, hb - cu, 0.08), P(sa, ha - cu, 0.08)], [0, 0, -1])
      if (detail && Math.abs(ha - hb) > 0.1) for (let k = 0; k < 11; k++) { // standing seams
        const d = -0.7 - k * 1.2, l = Math.hypot(sb - sa, hb - ha), e = (0.07 * l) / Math.abs(sb - sa)
        const q = (s: number, h: number, dd: number, g: number): V3 => P(s, h + g, dd)
        poly(green, [q(sa, ha, d, e), q(sb, hb, d, e), q(sb, hb, d - 0.09, e), q(sa, ha, d - 0.09, e)], up)
        poly(green, [q(sa, ha, d, 0), q(sb, hb, d, 0), q(sb, hb, d, e), q(sa, ha, d, e)], R.N)
        poly(green, [q(sa, ha, d - 0.09, 0), q(sb, hb, d - 0.09, 0), q(sb, hb, d - 0.09, e), q(sa, ha, d - 0.09, e)], [1, 0, 0])
        const open = (j: number) => !prof[j] || !prof[j + 1] || Math.abs(prof[j][1] - prof[j + 1][1]) <= 0.1 // close the seam where no other goes on
        if (open(i - 1)) poly(green, [q(sa, ha, d, 0), q(sa, ha, d - 0.09, 0), q(sa, ha, d - 0.09, e), q(sa, ha, d, e)], [-R.t[0], -R.t[1], 0].map((v: number) => v * Math.sign(sb - sa)) as V3)
        if (open(i + 1)) poly(green, [q(sb, hb, d, 0), q(sb, hb, d - 0.09, 0), q(sb, hb, d - 0.09, e), q(sb, hb, d, e)], [R.t[0], R.t[1], 0].map((v: number) => v * Math.sign(sb - sa)) as V3)
      }
    }
    for (const [y, n] of [[RY1, 1], [RY0, -1]]) {
      const h = V, out: V3 = [0, n, 0], y2 = y + 0.08 * n
      poly(alu, [[RX0, y, h - T], [RX1, y, h - T], [RX1, y, h - cu], [RX0, y, h - cu]], out)
      poly(green, [[RX0 - 0.08, y2, h - cu], [RX1 + 0.05, y2, h - cu], [RX1 + 0.05, y2, h], [RX0 - 0.08, y2, h]], out)
      poly(green, [[RX0 - 0.08, y, h], [RX1 + 0.05, y, h], [RX1 + 0.05, y2, h], [RX0 - 0.08, y2, h]], [0, 0, 1])
      poly(green, [[RX0 - 0.08, y, h - cu], [RX1 + 0.05, y, h - cu], [RX1 + 0.05, y2, h - cu], [RX0 - 0.08, y2, h - cu]], [0, 0, -1])
      poly(green, [[RX0 - 0.08, y, h - cu], [RX0 - 0.08, y2, h - cu], [RX0 - 0.08, y2, h], [RX0 - 0.08, y, h]], [-1, 0, 0])
      poly(green, [[RX1 + 0.05, y, h - cu], [RX1 + 0.05, y2, h - cu], [RX1 + 0.05, y2, h], [RX1 + 0.05, y, h]], [1, 0, 0])
    }
    // open ground floor: nine columns, a dark core and the glazed hall
    box(slate, -21.7, XB, -9.7, 14.5, 0, SOFFIT, 'tb')
    for (let i = 0; i < 9; i++) column(-22.75, 15.42 - 3.27 * i, 0.42, 0.18)
    const H = W_FACE(-21.7, -9.7, 14.5), hs = (y: number) => 14.5 - y
    shopfront(H, hs(10.1), hs(5.3), 0.75, 3.9, 2); shopfront(H, hs(-0.9), hs(-5.3), 0.75, 3.9, 2)
    shopfront(H, hs(5.0), hs(2.25), 0.75, 3.1, 2, cast); shopfront(H, hs(2.1), hs(-0.65), 0.75, 3.1, 2, cast)
    if (detail) { flat(win, H, rect(hs(5.0), hs(-0.65), 3.25, 3.9), 0.06) }
    shopfront(N_FACE(14.5, -21.7, XB), 1.1, 9.6, 1.65, 3.9, 4)
    shopfront(S_FACE(-9.7, -21.7, XB), 7.4, 10.0, 1.9, 3.9, 1)
  }

  // ----- glazed link --------------------------------------------------------------
  {
    const x0 = -11.3, x1 = -5.1
    box(slate, x0, x1, -9.7, 14.5, 0, 16.5, 'bew'); box(slate, x0, x1, -5.95, 7.45, 16.5, 17.2, 'bew')
    for (const [F, g] of [[N_FACE(14.5, -10.95, -5.7), 0.7], [S_FACE(-9.7, -10.95, -5.7), 1.5]] as [Face, number][]) {
      const n = 4, w = F.L / n, fl = [g, 4.1, 8.4, 12.5, 16.2]
      for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) flat(win, F, rect(i * w + 0.08, (i + 1) * w - 0.08, fl[k] + (k ? 0.12 : 0), fl[k + 1] - 0.12), 0.06)
      for (let i = 1; i < n; i++) fbox(alu, F, i * w - 0.05, i * w + 0.05, g, 16.35, 0, 0.18)
      fbox(alu, F, 0, F.L, 16.3, 16.62, -0.3, 0.22, '')
    }
    // white louvre row behind the folded roof
    box(slate, -10.6, -7.9, -4.85, 5.95, 17.2, 17.65, 'b')
    const n = detail ? 9 : 5; for (let i = 0; i < n; i++) { const y = -4.85 + ((i + 0.5) * 10.8) / n, h = 10.8 / n * 0.3; box(alu, -10.45, -8.05, y - h, y + h, 17.65, 17.95, 'b') }
  }

  // ----- plenary block --------------------------------------------------------------
  {
    const X0 = -5.15, X1 = 18.75, Y0 = -12.3, Y1 = 17.1
    box(slate, X0, X1, Y0, Y1, SOFFIT, 17.45, 'tb')
    box(alu, -5.5, 19.1, Y0 - 0.28, Y1 + 0.28, SOFFIT - 0.06, SOFFIT + 0.06, '')
    for (const [a, b] of [[-5.7, X0 + 0.05], [X1 - 0.05, 19.3]]) box(brick, a, b, Y0 - 0.6, Y1 + 0.6, SOFFIT - 0.14, BRICKTOP, '')
    const N = N_FACE(Y1, X0, X1), S = S_FACE(Y0, X0, X1)
    PLENAR.forEach((c: number, i: number) => { bay(N, X1 - c, 6 - i + 1); bay(S, c - X0, i, true) })
    between(N, PLENAR.map((c: number) => X1 - c).reverse(), 17.4); between(S, PLENAR.map((c: number) => c - X0), 17.4)
    // eaves slab
    const E = [-6.2, 19.8, -13.4, 18.25]
    box(alu, E[0], E[1], E[2], E[3], 17.45, 17.96, 't'); box(green, E[0] - 0.08, E[1] + 0.08, E[2] - 0.08, E[3] + 0.08, 17.96, 18.12, '')
    // copper attic, its rim and the shallow roof up to the rooflight
    const A = [-5.6, 19.2, -10.35, 15.05], C = [-0.95, 13.95, -5.0, 10.1]
    box(green, A[0], A[1], A[2], A[3], 18.12, 19.4, 'tb'); box(green, A[0] - 0.12, A[1] + 0.12, A[2] - 0.12, A[3] + 0.12, 19.4, 19.58, 't')
    const ring = (q: number[], g: number, z: number): V3[] => [[q[0] - g, q[2] - g, z], [q[1] + g, q[2] - g, z], [q[1] + g, q[3] + g, z], [q[0] - g, q[3] + g, z]]
    const lo = ring(A, 0.12, 19.58), hi = ring(C, 0, 19.95)
    for (let i = 0; i < 4; i++) poly(green, [lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]], [0, 0, 1])
    if (detail) { // standing seams on the attic front
      for (const F of [N_FACE(A[3], A[0], A[1]), S_FACE(A[2], A[0], A[1]), W_FACE(A[0], A[2], A[3])]) { const n = Math.round(F.L / 1.2); for (let i = 1; i < n; i++) fbox(green, F, (F.L * i) / n - 0.05, (F.L * i) / n + 0.05, 18.12, 19.4, 0, 0.07, 'ktb') }
      // hips and seams of the roof
      for (const [y0, y1] of [[A[2] + 0.1, C[2] - 0.15], [C[3] + 0.15, A[3] - 0.1]]) for (let i = 1; i < 12; i++) { const x = C[0] + ((C[1] - C[0]) * i) / 12, z = (y: number) => y < 0 ? 19.58 + 0.37 * (y - A[2] + 0.12) / (C[2] - A[2] + 0.12) : 19.58 + 0.37 * (A[3] + 0.12 - y) / (A[3] + 0.12 - C[3]), P = (dx: number, y: number, g: number): V3 => [x + dx, y, z(y) + g]
        poly(green, [P(-0.05, y0, 0.07), P(0.05, y0, 0.07), P(0.05, y1, 0.07), P(-0.05, y1, 0.07)], [0, 0, 1]); poly(green, [P(-0.05, y0, 0), P(-0.05, y1, 0), P(-0.05, y1, 0.07), P(-0.05, y0, 0.07)], [-1, 0, 0]); poly(green, [P(0.05, y0, 0), P(0.05, y1, 0), P(0.05, y1, 0.07), P(0.05, y0, 0.07)], [1, 0, 0])
        for (const [y, g] of [[y0, -1], [y1, 1]]) poly(green, [P(-0.05, y, 0), P(0.05, y, 0), P(0.05, y, 0.07), P(-0.05, y, 0.07)], [0, g, 0]) }
    }
    // rooflight: a kerb and a low glass ridge with its bars
    const yr = (C[2] + C[3]) / 2, ze = 20.28, zr = 20.65
    box(alu, C[0], C[1], C[2], C[3], 19.85, 20.18, 'b')
    const a = C[0] + 0.3, b = C[1] - 0.3, c = C[2] + 0.3, d = C[3] - 0.3
    for (const g of [-1, 1]) {
      const y = g < 0 ? c : d
      poly(win, [[a, y, ze], [b, y, ze], [b, yr, zr], [a, yr, zr]], [0, 0, 1]); poly(win, [[a, y, 20.18], [b, y, 20.18], [b, y, ze], [a, y, ze]], [0, g, 0])
      const nb = detail ? 10 : 4, hw = detail ? 0.07 : 0.13, at = (x: number, t: number, e: number): V3 => [x, y + (yr - y) * t, ze + (zr - ze) * t + e]
      for (let i = 0; i <= nb; i++) { const x = a + hw + ((b - a - 2 * hw) * i) / nb, e = 0.08; poly(alu, [at(x - hw, 0, e), at(x + hw, 0, e), at(x + hw, 1, e), at(x - hw, 1, e)], [0, 0, 1]); for (const q of [-1, 1]) poly(alu, [at(x + q * hw, 0, 0), at(x + q * hw, 1, 0), at(x + q * hw, 1, e), at(x + q * hw, 0, e)], [q, 0, 0]); poly(alu, [at(x - hw, 0, 0), at(x + hw, 0, 0), at(x + hw, 0, e), at(x - hw, 0, e)], [0, g, 0]) }
      for (const t of detail ? [0.33, 0.67] : [0.5]) { const e = 0.07, u = hw / Math.abs(yr - y); poly(alu, [at(a, t - u, e), at(b, t - u, e), at(b, t + u, e), at(a, t + u, e)], [0, 0, 1]); poly(alu, [at(a, t - u, 0), at(b, t - u, 0), at(b, t - u, e), at(a, t - u, e)], [0, g, 0]); poly(alu, [at(a, t + u, 0), at(b, t + u, 0), at(b, t + u, e), at(a, t + u, e)], [0, -g, 0]) }
    }
    for (const [x, g] of [[a, -1], [b, 1]]) poly(win, [[x, c, 20.18], [x, d, 20.18], [x, d, ze], [x, yr, zr], [x, c, ze]], [g, 0, 0])
    box(alu, a - 0.02, b + 0.02, yr - 0.12, yr + 0.12, 20.6, 20.78, 'b')
    // roof units, LoD2
    for (const [x0, x1, y0, y1, z] of [[14.7, 18, -5.75, -3.45, 20.3], [14.7, 16.8, -2.75, -0.35, 20.9], [14.7, 16.8, 5.25, 7.5, 20.9], [14.7, 18, 8.15, 10.95, 20.3], [-4.9, -1.5, 8.1, 10.65, 20.3], [-3.7, -1.5, 5.7, 8.1, 20.9], [-3.7, -1.5, -3.6, -0.55, 20.9], [-4.9, -1.5, -5.85, -3.6, 20.3], [1.15, 2.6, 10.5, 12, 20.3], [10.4, 11.9, 10.5, 12, 20.3], [11.2, 12.6, -7.05, -5.6, 20.3], [1.4, 2.9, -7.05, -5.6, 20.3]]) {
      box(slate, x0, x1, y0, y1, 19.5, z, 'b'); if (detail) box(alu, x0 - 0.08, x1 + 0.08, y0 - 0.08, y1 + 0.08, z, z + 0.1, '')
    }
    if (detail) box(alu, 7.13, 7.27, 11.9, 12.04, 19.6, 25.2, 'b') // flagpole
    // ground floor
    const gy = (x: number) => 0.75 + (x + 5) * 0.02
    box(slate, -5.6, 19.4, -10.2, 15.2, 0, SOFFIT, 'tb')
    for (let i = 0; i < 8; i++) { column(-4.95 + 3.34 * i, 16.75, 0.18, 0.42); column(-4.95 + 3.34 * i, -11.95, 0.18, 0.42) }
    const G = N_FACE(15.2, -5.6, 19.4), B = S_FACE(-10.2, -5.6, 19.4)
    PLENAR.forEach((c2: number, i: number) => {
      const g = gy(c2)
      if (i === 2) { shopfront(G, 19.4 - c2 - 0.95, 19.4 - c2 + 0.95, g + 0.45, 3.05, 2, cast); if (detail) flat(win, G, rect(19.4 - c2 - 1.35, 19.4 - c2 + 1.35, 3.2, 3.9), 0.06) }
      else shopfront(G, 19.4 - c2 - 1.38, 19.4 - c2 + 1.38, g + 0.75, 3.9, 3)
      shopfront(B, c2 + 5.6 - 1.38, c2 + 5.6 + 1.38, 1.5, 3.9, 3)
    })
  }

  // ----- stair block with its glazed ends, and the glass bridge -----------------------
  {
    const x0 = 18.9, x1 = 23.9, xe = 24.7
    box(brick, x0, xe - 0.3, -9.4, 14.3, 0, 15.95, 'b'); box(slate, x0, xe - 0.32, -9.42, 14.32, 15.95, 16.08, 'b')
    box(brick, x1, xe, -10.1, -1.85, 0, 16.5, 'b'); box(brick, x1, xe, 6.65, 15, 0, 16.5, 'b')
    for (const [a, b] of [[-10.1, -1.85], [6.65, 15]]) box(alu, x1 - 0.07, xe + 0.07, a - 0.07, b + 0.07, 16.5, 16.66, '')
    for (const [F, g] of [[N_FACE(14.3, 19.35, x1), 1.3], [S_FACE(-9.4, 19.35, x1), 1.6]] as [Face, number][]) {
      const n = 4, w = F.L / n, fl = [g, 4.2, 8.2, 12.2, 15.75]
      fbox(slate, F, 0, F.L, 0, 16, 0, 0.12)
      for (let k = 0; k < 4; k++) for (let i = 0; i < n; i++) flat(win, F, rect(i * w + 0.08, (i + 1) * w - 0.08, fl[k] + (k ? 0.1 : 0), fl[k + 1] - 0.1), 0.18)
      for (let i = 1; i < n; i++) fbox(alu, F, i * w - 0.05, i * w + 0.05, g, 15.85, 0.12, 0.3)
      fbox(alu, F, 0.08, F.L - 0.08, 15.85, 16.15, -0.3, 0.32, '')
    }
    for (const [a, b] of [[7.25, 12.15], [-7.85, -2.65]]) { box(slate, 21.3, 23.7, a - 0.2, b + 0.2, 16, 16.4, 'b'); box(alu, 21.9, 23.6, a, b, 16.4, 17.6, 'b') }
    const y0 = 9.05, y1 = 11.1, X = 31.2 // to the Börsenhof, stopping short of its wall
    box(slate, xe - 0.1, X, y0, y1, 8.05, 8.3, ''); box(slate, xe - 0.1, X, y0, y1, 10.55, 10.75, '')
    box(win, xe - 0.1, X - 0.08, y0 + 0.12, y1 - 0.12, 8.3, 10.55, 'tb')
    const n = detail ? 5 : 3
    for (let i = 1; i <= n; i++) { const x = xe + ((X - 0.08 - xe) * i) / n; for (const y of [y0 + 0.1, y1 - 0.1]) box(alu, x - 0.05, x + 0.05, y - 0.08, y + 0.08, 8.3, 10.55, 'tb') }
  }

  // ----- small brick house by the garden steps -------------------------------------------
  box(brick, -18.7, -10.6, -16.9, -13.5, 0, 12.95, 'b'); box(alu, -18.8, -10.5, -17, -13.4, 12.95, 13.12, '')
  box(brick, -15.9, -12.7, -13.6, -9.6, 0, 12.25, 'b'); box(alu, -16, -12.6, -13.4, -11.3, 12.25, 12.4, '')

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    S(brick, finish('brick-dark', 0x6a5d56)),
    S(slate, finish('slate-dark', 0x535c66)),
    S(win, windowVariant(2, 0x7690a0)),
    S(alu, finish('aluminium', 0xd9dbd8)),
    S(green, finish('copper-green', 0x98bfab)),
    S(cast, finish('cast-relief', 0xa0957f)),
  ]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail)
    const n = parts.reduce((s: number, p: { part: Part }) => s + p.part.triangles, 0)
    const glb = writeGlb('bremen-buergerschaft', parts)
    const f = new URL(`../models/bremen-buergerschaft${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    await Bun.write(f, glb)
    console.log(f, n, 'tris', glb.length, 'bytes', parts.map((p: { part: Part; material: MaterialSpec }) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
