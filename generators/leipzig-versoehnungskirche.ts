/**
 * Versöhnungskirche, Leipzig-Gohlis (Hans Heinrich Grotjahn, 1930-1932), New Objectivity, all in white plaster.
 *
 * Plan frame: x east, y north, z up, metres, turned 9.08 degrees clockwise on the map; the entrance front faces -y (south), the tower stands at the north-west corner.
 *
 * MEASURED
 * - Plan, eaves, ridges and the tower's two heights: LoD2, surface and terrain model and orthophoto of Saxony (GeoSN, dl-de/by-2-0). OpenStreetMap way/31072467 and its two tower parts (ODbL) fix the place; they draw the front block 2 m too narrow and the tower 2 to 3 m too far south, so the shape follows the survey.
 * - Tower: walls 38.8 m and 32.3 m above the lowest ground in the surface model, tip of the cross 43.0 m (43 m on Wikipedia; the 1 m cells miss the thin cross).
 * - Entrance front: every bar of the cross window, the doors and the roofs over them were scaled from the straight-on photo of Colomen.
 * PHOTOS (Wikimedia Commons)
 * - Leipzig-Gohlis, Versöhnungskirche 1.jpg and 2.jpg, Colomen, CC BY-SA 4.0: front, colours
 * - Ansicht von der Franz-Mehring-Straße aus.jpg, Andreas Wolf 01, CC BY-SA 4.0: tower from the south-west
 * - Versoehnungskirche Leipzig Gohlis.jpg, Versoehnungskirche Leipzig-Gohlis 2006.jpg, Versoehnungskirche Leipzig-Gohlis.jpg, Appaloosa, CC BY-SA 3.0: front and west side
 * - Versöhnungskirche mit Friedhof.jpg, Martin Geisler, CC BY-SA 4.0: tower
 * - Fotothek df roe-neg 0006258 001, 002 and 003, Roger and Renate Rössing, CC BY-SA 3.0 de: front and tower about 1950
 * - AHW Baustelle Versoehnungskirche Leipzig 1932.jpg, Atelier Hermann Walter, public domain: tower in scaffolding
 * Look-only photos: none.
 *
 * ESTIMATED: the west windows behind trees and scaffolding (number and heights), the low annex at the tower's foot (only its height and place are measured).
 * INVENTED, for want of any photo of the north and east sides: the plain windows of the east arm, the nave's east windows (mirrored from the west), the louvres on the bell slab's east and north sides, the clock on the north and east faces (an old photo shows marks standing out on the east edge).
 *
 * The forecourt in front of the cross window lies about 2 m below the street. A model cannot cut into the map's ground, so the window ends at the lowest drawn ground and the sunken court is missing. y = 0 is the lowest ground (126.4 m), the street in front is about 1 m higher.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { cullHidden, fill, plain, plate, quad, rect, reveal, tri, walls, type Contour, type Facet, type XY } from './leipzig-thomaskirche'

const ID = 'leipzig-versoehnungskirche'
type Parts = { wh: Part; st: Part; rf: Part; gl: Part; br: Part; go: Part }
const parts0 = (): Parts => ({ wh: new Part(), st: new Part(), rf: new Part(), gl: new Part(), br: new Part(), go: new Part() })

// ---------------------------------------------------------------- small tools
const facet = (a: XY, b: XY): Facet => walls([a, b])[0]
/** A closed box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, floor = true) {
  const q = (z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
  p.loft([q(z0), q(z1)]); p.cap(q(z1), true); if (floor) p.cap(q(z0), false)
}
/** A bar standing on a wall from depth d0 to d1, its back left open (it stands on something). */
function bar(p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number) {
  const r = rect(s0, s1, z0, z1); fill(p, f, r, d1); reveal(p, f, r, d0, r, d1)
}
/** A window set back in the wall: glass, an optional frame round it and bars. Returns its hole. */
function win(P: Parts, f: Facet, s0: number, s1: number, z0: number, z1: number, d: number, o: { bars?: number; cross?: number; glass?: Part; side?: Part; frame?: Part } = {}): Contour {
  const r = rect(s0, s1, z0, z1), g = o.glass ?? P.gl, side = o.side ?? P.wh, n = o.bars ?? 0, m = o.cross ?? 0
  reveal(side, f, r, 0, r, -d); fill(g, f, r, -d)
  if (o.frame) {
    const w = 0.07, e = -d + 0.07, I = rect(s0 + w, s1 - w, z0 + w, z1 - w); plate(o.frame, f, r, [I], e); reveal(o.frame, f, I, e, I, -d)
    for (let i = 1; i <= n; i++) { const s = s0 + ((s1 - s0) * i) / (n + 1); bar(o.frame, f, s - 0.035, s + 0.035, z0 + w, z1 - w, -d, e) }
    for (let i = 1; i <= m; i++) { const z = z0 + ((z1 - z0) * i) / (m + 1); bar(o.frame, f, s0 + w, s1 - w, z - 0.03, z + 0.03, -d, e - 0.01) }
  }
  return r
}
/** A flat roof behind a low rim, with a thin metal edge. */
function flat(P: Parts, x0: number, x1: number, y0: number, y1: number, z: number) {
  const o = 0.07, t = 0.14, q = (k: number, h: number): V3[] => [[x0 - k, y0 - k, h], [x1 + k, y0 - k, h], [x1 + k, y1 + k, h], [x0 - k, y1 + k, h]]
  P.rf.loft([q(-0.02, z - 0.1), q(o, z - 0.1), q(o, z), q(-0.3, z), q(-0.3, z - t)]); P.rf.cap(q(-0.3, z - t), true)
}

// ---------------------------------------------------------------- measured plan
const C0 = -0.35 // the church's axis
const FX = 10.55, FS = -15.7, FN = -8.3, FT = 14.85 // front block: half width, south and north wall, eaves
const NX = 7.55, NE = 12.15, NR = 14.6 // nave: half width, eaves, ridge
const AE = 14.8, AS = 6.9, AN = 17.45 // east arm
const T = { x0: -13.9, x1: -10.4, y0: 9.5, y1: 13.2, z: 38.8 } // clock slab
const L = { x0: -13.9, x1: -7.5, y0: 13.2, y1: 17.6, z: 32.3 } // bell slab

// ---------------------------------------------------------------- front
function front(P: Parts, hi: boolean) {
  const f = facet([C0 - FX, FS], [C0 + FX, FS]), X = (d: number) => FX + d, string = 13.65, top = 4.75
  // the white wall, cut out from below for the great window
  const notch: XY[] = [[2.93, 0], [2.93, 9.4], [1.52, 9.4], [1.52, 10.25], [0.99, 10.25], [0.99, 10.45], [0.5, 10.45]]
  const L0 = notch.map(([d, z]): XY => [X(-d), z]), R0 = notch.map(([d, z]): XY => [X(d), z]).reverse(), N: XY[] = [...L0, ...R0]
  plate(P.wh, f, [[X(-3.85), 0], ...N, [X(3.85), 0], [X(3.85), top], [2 * FX, top], [2 * FX, string], [0, string], [0, top], [X(-3.85), top]])
  const B = -0.35; for (let i = 0; i < N.length - 1; i++) quad(P.wh, f.at(...N[i], B), f.at(...N[i], 0), f.at(...N[i + 1], 0), f.at(...N[i + 1], B))
  fill(P.gl, f, [[X(-2.93), 0], [X(2.93), 0], [X(2.93), 9.4], [X(-2.93), 9.4]], B); fill(P.gl, f, [[X(-1.52), 9.4], [X(1.52), 9.4], [X(1.52), 10.45], [X(-1.52), 10.45]], B)
  // the cross: its glass stands forward in a white frame
  const G = 0.06, D = 0.55, E = 0.46, K = 0.34
  fill(P.gl, f, [[X(-0.34), 0], [X(0.34), 0], [X(0.34), 10.8], [X(-0.34), 10.8]], G); for (const k of [-1, 1]) { const a = X(k * 0.34), b = X(k * 3.68); fill(P.gl, f, rect(Math.min(a, b), Math.max(a, b), 6.73, 7.33), G) }
  const pb = (k: number, d0: number, d1: number, z0: number, z1: number, e0: number, e1: number, p = P.wh) => bar(p, f, X(k > 0 ? d0 : -d1), X(k > 0 ? d1 : -d0), z0, z1, e0, e1)
  bar(P.wh, f, X(-0.62), X(0.62), 10.8, 11.05, 0, D + 0.02); bar(P.br, f, X(-0.66), X(0.66), 10.985, 11.1, 0, D + 0.08)
  for (const k of [-1, 1]) {
    pb(k, 0.34, 0.62, 0, 6.73, B, D); pb(k, 0.34, 0.62, 7.33, 10.8, B, D) // beside the upright
    pb(k, 0.62, 3.95, 6.47, 6.73, B, D); pb(k, 0.62, 3.95, 7.33, 7.6, B, D); pb(k, 3.68, 3.95, 6.73, 7.33, 0, D) // round the arms
    pb(k, 0.99, 1.24, 8.2, 11.75, B, E); pb(k, 0.99, 3.95, 7.92, 8.2, B, E) // upper angle
    pb(k, 0.99, 1.24, 0, 5.74, B, E); pb(k, 0.99, 3.95, 5.74, 6.0, B, E) // lower angle
    pb(k, 1.52, 1.79, 8.2, 10.97, B, K); pb(k, 1.52, 1.79, 0, 5.74, B, K); pb(k, 2.93, 3.2, 8.2, 10.45, 0, K)
    for (const [a, b, z, e] of [[0.99, 1.24, 11.75, E], [1.52, 1.79, 10.97, K], [2.93, 3.2, 10.45, K], ...(hi ? [[1.28, 3.95, 8.2, E], [1.28, 3.95, 6.0, E], [1.28, 3.95, 7.6, D]] : [])]) pb(k, a - 0.04, b + 0.04, z - 0.065, z + 0.05, 0, e + 0.06, P.br) // sheet on the stepped tops
    pb(k, 1.24, 1.52, 10.25, 10.5, B, 0.1); pb(k, 1.79, 2.93, 9.4, 9.65, B, 0.1)
    for (const d of [1.52, 2.93]) { pb(k, d, d + 0.27, 7.6, 7.92, B, 0.1); pb(k, d, d + 0.27, 6.0, 6.47, B, 0.1) }
    pb(k, 2.93, 3.2, 0, 5.74, 0, K)
    pb(k, 1.79, 2.93, 2.0, 2.14, B, B + 0.12, P.st); pb(k, 1.24, 1.52, 2.0, 2.14, B, B + 0.12, P.st)
    if (hi) { // leading: pale lines in the dark glass, drawn larger and fewer than they are
      const v = (d0: number, d1: number, z0: number, z1: number, e: number, nx: number, nz: number) => { for (let i = 1; i <= nx; i++) { const d = d0 + ((d1 - d0) * i) / (nx + 1); pb(k, d - 0.011, d + 0.011, z0, z1, e, e + 0.066, P.st) } for (let i = 1; i <= nz; i++) { const z = z0 + ((z1 - z0) * i) / (nz + 1); pb(k, d0, d1, z - 0.011, z + 0.011, e, e + 0.061, P.st) } }
      v(1.79, 2.93, 2.14, 5.74, B, 1, 5); v(1.79, 2.93, 0, 2.0, B, 1, 1); v(1.79, 2.93, 8.2, 9.4, B, 1, 2); v(0.34, 3.68, 6.73, 7.33, G, 5, 0); v(1.24, 1.52, 2.14, 5.74, B, 0, 5); v(1.24, 1.52, 8.2, 10.25, B, 0, 3)
    }
  }
  bar(P.st, f, X(-0.34), X(0.34), 2.0, 2.14, G, G + 0.08)
  if (hi) { for (const d of [0]) bar(P.st, f, X(d - 0.011), X(d + 0.011), 0, 10.8, G, G + 0.066); for (let z = 1.34; z < 10.7; z += 0.72) if (Math.abs(z - 2) > 0.1) bar(P.st, f, X(-0.34), X(0.34), z - 0.011, z + 0.011, G, G + 0.061) }
  // the two entrances: stone, two double doors each, and the flat roof that turns the corner
  for (const k of [-1, 1]) {
    const S = (d: number) => X(k * d), r = (a: number, b: number, z0: number, z1: number): Contour => rect(Math.min(S(a), S(b)), Math.max(S(a), S(b)), z0, z1), H: Contour[] = []
    for (const [a, b] of [[5.05, 6.9], [7.65, 9.5]] as const) {
      const d = 0.5, o = r(a, b, 2.02, 4.6), c = (S(a) + S(b)) / 2; reveal(P.st, f, o, 0, o, -d); fill(P.rf, f, o, -d); H.push(o)
      bar(P.br, f, c - 0.055, c + 0.055, 2.06, 4.56, -d, -d + 0.08); bar(P.br, f, c - 0.42, c + 0.42, 3.14, 3.26, -d, -d + 0.14); if (hi) bar(P.br, f, c - 0.24, c + 0.24, 3.08, 3.36, -d, -d + 0.11)
      for (const m of [-1, 1]) { const g = (u0: number, u1: number, z0: number, z1: number) => bar(P.br, f, Math.min(c + m * u0, c + m * u1), Math.max(c + m * u0, c + m * u1), z0, z1, -d, -d + 0.065); g(0.06, 0.88, 2.06, 2.42); g(0.62, 0.88, 4.05, 4.56); if (hi) g(0.74, 0.88, 2.42, 2.72) }
    }
    plate(P.st, f, r(3.85, FX, 0, top), H)
    { const l = r(7.17, 7.38, 3.75, 4.35); fill(P.wh, f, l, 0.14); reveal(P.wh, f, l, 0, l, 0.14) } // lamp between the doors
    const x = (d: number) => C0 + k * d, bx = (p: Part, a: number, b: number, y0: number, y1: number, z0: number, z1: number) => box(p, Math.min(x(a), x(b)), Math.max(x(a), x(b)), y0, y1, z0, z1)
    bx(P.wh, 3.7, 11.05, FS - 1.0, FS + 0.02, 4.72, 5.08); bx(P.wh, FX - 0.02, 11.05, FS + 0.02, -12.2, 4.72, 5.08); bx(P.rf, 3.64, 11.11, FS - 1.06, FS + 0.1, 5.06, 5.18); bx(P.rf, FX - 0.1, 11.11, FS + 0.1, -12.14, 5.06, 5.18)
    // platform, steps and their cheeks
    const Z = 2.0, yp = -20.2
    bx(P.st, 4.2, FX, yp, FS, 0, Z); for (let i = 1; i <= 4; i++) bx(P.st, 6.7, 10.0, yp - 0.34 * i, yp - 0.34 * (i - 1), 0, Z - 0.2 * i)
    bx(P.st, 10.0, 10.55, yp - 1.6, yp, 0, 1.75); bx(P.st, 6.1, 6.7, yp - 1.6, yp, 0, 1.75); bx(P.st, 4.2, 6.7, yp, yp + 0.35, Z, 2.35); bx(P.st, 4.2, 4.55, yp + 0.35, FS - 0.02, Z, 2.35); bx(P.st, 10.2, 10.55, yp, FS - 0.02, Z, 2.35)
    if (hi) { // railings
      const post = (d: number, y: number, z0: number) => bx(P.rf, d - 0.03, d + 0.03, y - 0.03, y + 0.03, z0 - 0.02, z0 + 0.72)
      for (const d of [4.375, 10.375]) { for (let i = 0; i < 4; i++) post(d, yp + 0.18 + i * 1.3, 2.35); for (const z of [2.68, 3.05]) bx(P.rf, d - 0.035, d + 0.035, yp + 0.14, yp + 4.2, z, z + 0.06) }
      for (const d of [5.5, 6.55]) post(d, yp + 0.175, 2.35); for (const z of [2.68, 3.05]) bx(P.rf, 4.4, 6.6, yp + 0.14, yp + 0.21, z + 0.005, z + 0.055)
    }
  }
  // the sides, the row of small windows under the eaves
  const R: XY[] = [[C0 - FX, FN], [C0 - FX, FS], [C0 + FX, FS], [C0 + FX, FN]], F = walls(R)
  F.forEach((g, i) => {
    const n = i === 1 ? 14 : 5, H: Contour[] = []
    for (let j = 0; j < n; j++) { const c = (g.w * (j + 0.5)) / n; H.push(win(P, g, c - 0.47, c + 0.47, 13.8, 14.42, 0.3, { bars: 1, frame: hi ? P.br : undefined })) }
    plate(P.wh, g, [[0, string], [g.w, string], [g.w, FT], [0, FT]], H); bar(P.wh, g, 0, g.w, string - 0.07, string + 0.05, 0, 0.1)
    if (i !== 1) { const w = i ? [0.7, 3.1] : [g.w - 3.1, g.w - 0.7]; plate(P.wh, g, [[0, 0], [g.w, 0], [g.w, string], [0, string]], [win(P, g, w[0], w[1], 2.75, 4.6, 0.35, { bars: 3, frame: P.st })]) }
  })
  plain(P.wh, facet([C0 + FX, FN], [C0 - FX, FN]), 0, FT)
  // low hipped roof on a thin dark eaves slab
  const o = 0.18, e = (z: number): V3[] => [[C0 - FX - o, FS - o, z], [C0 + FX + o, FS - o, z], [C0 + FX + o, FN + o, z], [C0 - FX - o, FN + o, z]], q = e(FT + 0.13), m = (FS + FN) / 2, a: V3 = [C0 - 6.9, m, 15.85], b: V3 = [C0 + 6.9, m, 15.85]
  P.rf.loft([e(FT), q]); P.rf.cap(e(FT), false); quad(P.rf, q[0], q[1], b, a); tri(P.rf, q[1], q[2], b); quad(P.rf, q[2], q[3], a, b); tri(P.rf, q[3], q[0], a)
}

// ---------------------------------------------------------------- nave, arm and their roofs
function nave(P: Parts, hi: boolean) {
  const xw = C0 - NX, xe = C0 + NX
  /** A tall pair of slits with a white blade between and beside them that runs on over the head. */
  const slits = (f: Facet, c: number, z0: number, z1: number): Contour[] => {
    const H = [-1, 1].map((k) => win(P, f, c + k * 0.33 - 0.2, c + k * 0.33 + 0.2, z0, z1, 0.35, hi ? { cross: 7, frame: P.br } : {}))
    bar(P.wh, f, c - 0.1, c + 0.1, z0 - 0.05, z1 + 0.5, 0, 0.3); for (const k of [-1, 1]) bar(P.wh, f, c + k * 0.62 - 0.08, c + k * 0.62 + 0.08, z0 - 0.05, z1 + 0.12, 0, 0.2); return H
  }
  const W = facet([xw, T.y0], [xw, FN]), sw = (y: number) => T.y0 - y
  plate(P.wh, W, [[0, 0], [W.w, 0], [W.w, NE], [0, NE]], [...[4.0, 0, -4.0].flatMap((y) => slits(W, sw(y), 3.2, 9.5)), ...[8.9, 8.1].flatMap((y) => [win(P, W, sw(y) - 0.2, sw(y) + 0.2, 6.4, 10.1, 0.35, hi ? { cross: 4, frame: P.br } : {}), win(P, W, sw(y) - 0.2, sw(y) + 0.2, 3.1, 5.0, 0.35, hi ? { cross: 2, frame: P.br } : {})])])
  const O = facet([xe, FN], [xe, AS]); plate(P.wh, O, [[0, 0], [O.w, 0], [O.w, NE], [0, NE]], [4.0, 0, -4.0].flatMap((y) => slits(O, y - FN, 3.2, 9.5)))
  // wall between tower and nave: four slits over four short ones
  const V = facet([T.x1, T.y0 + 0.02], [xw, T.y0 + 0.02]); plate(P.wh, V, [[0, 0], [V.w, 0], [V.w, NE], [0, NE]], [0, 1, 2, 3].flatMap((i) => { const s = 0.42 + i * 0.55; return [win(P, V, s - 0.17, s + 0.17, 6.4, 10.1, 0.35, hi ? { cross: 4, frame: P.br } : {}), win(P, V, s - 0.17, s + 0.17, 3.1, 5.0, 0.35, hi ? { cross: 2, frame: P.br } : {})] }))
  box(P.rf, T.x1 - 0.05, xw - 0.1, T.y0 - 0.15, L.y0 + 0.05, NE, NE + 0.14) // flat roof between tower and nave
  // east arm
  const A = walls([[xe, AS], [AE, AS], [AE, AN], [L.x1, AN]]), two = (f: Facet, cs: number[], w = 1.1): Contour[] => cs.flatMap((s) => [win(P, f, s - w / 2, s + w / 2, 2.6, 4.2, 0.25, { bars: 1, frame: hi ? P.wh : undefined }), win(P, f, s - w / 2, s + w / 2, 7.2, 8.8, 0.25, { bars: 1, frame: hi ? P.wh : undefined })])
  plate(P.wh, A[0], [[0, 0], [A[0].w, 0], [A[0].w, NE], [0, NE]], two(A[0], [1.5, 3.8, 6.1])); plate(P.wh, A[1], [[0, 0], [A[1].w, 0], [A[1].w, NE], [0, NE]], two(A[1], [1.8, 4.2, 6.6, 9.0])); plate(P.wh, A[2], [[0, 0], [A[2].w, 0], [A[2].w, NE], [0, NE]], two(A[2], [1.6, 4.0, 6.4]))
  // one roof over all: nave ridge, hipped to the north, a lower ridge over the arm
  const o = 0.3, x0 = xw - o, x1 = AE + o, yn = AN + o, ys = AS - o, z = NE + 0.13, rn = 9.5, ra = 12.25, kn = (NR - z) / (yn - rn), zr = z + (yn - ra) * kn, kx = (NR - z) / (NX + o), xv = C0 + (NR - zr) / kx
  const N: V3 = [C0, rn, NR], V0: V3 = [xv, ra, zr], E0: V3 = [9.8, ra, zr], S: V3 = [C0, FN - 0.1, NR], a: V3 = [x0, FN - 0.1, z], b: V3 = [x0, yn, z], c: V3 = [x1, yn, z], d: V3 = [x1, ys, z], g: V3 = [xe + o, ys, z], h: V3 = [xe + o, FN - 0.1, z]
  quad(P.rf, b, a, S, N); tri(P.rf, c, b, N); tri(P.rf, c, N, V0); tri(P.rf, c, V0, E0); tri(P.rf, d, c, E0); quad(P.rf, g, d, E0, V0); tri(P.rf, h, g, V0); tri(P.rf, h, V0, N); tri(P.rf, h, N, S)
  const ed: V3[] = [a, h, g, d, c, b]; for (let i = 1; i < 5; i++) { const p = ed[i], q = ed[i + 1], lo = (v: V3): V3 => [v[0], v[1], NE]; quad(P.rf, lo(p), lo(q), q, p) } { const lo = (v: V3): V3 => [v[0], v[1], NE]; quad(P.rf, lo(b), lo(a), a, b) }
  for (const [p, q, r, s] of [[[x0, FN], [xw + 0.05, FN], [xw + 0.05, yn], [x0, yn]], [[xe - 0.05, FN], [xe + o, FN], [xe + o, ys], [xe - 0.05, ys]], [[xe - 0.05, ys], [x1, ys], [x1, AS + 0.05], [xe - 0.05, AS + 0.05]], [[AE - 0.05, AS], [x1, AS], [x1, yn], [AE - 0.05, yn]], [[xw, AN - 0.05], [AE, AN - 0.05], [AE, yn], [xw, yn]]] as XY[][]) quad(P.rf, [...s, NE] as V3, [...r, NE] as V3, [...q, NE] as V3, [...p, NE] as V3)
  // stair head on the arm's north-east corner
  const B: XY[] = [[11.5, 14.1], [AE + 0.03, 14.1], [AE + 0.03, AN + 0.03], [11.5, AN + 0.03]]; for (const w of walls(B, true)) plain(P.wh, w, NE - 0.15, 14.75); flat(P, 11.5, AE + 0.03, 14.1, AN + 0.03, 14.85)
}

// ---------------------------------------------------------------- tower
function tower(P: Parts, hi: boolean) {
  /** A deep slot in the wall with a shaded ground; in it the small stacked openings of the stairs, in groups between the landings. */
  const strip = (f: Facet, s: number, z0: number, z1: number): Contour => {
    const w = 0.54, v = hi ? 0.34 : 0.24, d = 0.55, r = rect(s - w / 2, s + w / 2, z0, z1); reveal(P.wh, f, r, 0, r, -d); fill(P.rf, f, r, -d)
    for (const k of [-1, 1]) { const a = s + (k * v) / 2, b = s + (k * w) / 2; bar(P.st, f, Math.min(a, b), Math.max(a, b), z0, z1, -d, -d + 0.1) }
    if (hi) { for (let z = z1 - 0.28, i = 0; z > z0; z -= 0.406, i++) { const gap = i % 8 === 7; bar(P.st, f, s - v / 2, s + v / 2, Math.max(z0, z - (gap ? 0.5 : 0.09)), z + 0.09, -d, -d + 0.1) } }
    else for (let z = z1 - 3.1; z > z0; z -= 3.25) bar(P.st, f, s - v / 2, s + v / 2, z - 0.3, z + 0.3, -d, -d + 0.1)
    return r
  }
  /** A tall bell opening with slanting ochre louvres. */
  const louvre = (f: Facet, s: number, w: number, z0: number, z1: number): Contour => {
    const d = 0.5, r = rect(s - w / 2, s + w / 2, z0, z1), n = hi ? 14 : 5, h = (z1 - z0) / n; reveal(P.wh, f, r, 0, r, -d); fill(P.rf, f, r, -d)
    for (let i = 0; i < n; i++) { const a = z0 + i * h, u = s - w / 2, v = s + w / 2, t = a + h * 0.72; quad(P.go, f.at(u, a, -0.14), f.at(v, a, -0.14), f.at(v, t, -0.42), f.at(u, t, -0.42)); quad(P.go, f.at(u, t, -0.42), f.at(v, t, -0.42), f.at(v, a, -0.14), f.at(u, a, -0.14)) }
    return r
  }
  const small = (f: Facet, s: number, z: number) => win(P, f, s - 0.18, s + 0.18, z, z + 0.95, 0.25, hi ? { cross: 1, frame: P.br } : {})
  const clock = (f: Facet, s: number) => {
    const z = 36.5, bat = (t: number, r0: number, r1: number, w: number, d0: number, d1: number) => { const u: XY = [Math.sin(t), Math.cos(t)], n: XY = [u[1], -u[0]], p = (r: number, k: number): XY => [s + u[0] * r + n[0] * k * w, z + u[1] * r + n[1] * k * w], c = [p(r0, 1), p(r1, 1), p(r1, -1), p(r0, -1)]; fill(P.rf, f, c, d1); reveal(P.rf, f, c, d0, c, d1) }
    for (let i = 0; i < 12; i++) bat((i * Math.PI) / 6, 1.12, 1.68, i % 3 ? 0.07 : 0.085, 0, 0.14)
    bat(2.62, -0.25, 0.95, 0.075, 0.1, 0.24); bat(0.35, -0.3, 1.5, 0.055, 0.1, 0.32); bar(P.rf, f, s - 0.13, s + 0.13, z - 0.13, z + 0.13, 0, 0.27)
  }
  const TF = walls([[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1], [T.x0, T.y1]], true) // south, east, north, west
  const zt = T.z - 0.05, zb = L.z - 0.05
  plate(P.wh, TF[0], [[0, 0], [TF[0].w, 0], [TF[0].w, zt], [0, zt]], [0.75, 1.75, 2.75].map((s) => strip(TF[0], s, 11.0, 31.4)))
  plain(P.wh, TF[1], 0, zt); plain(P.wh, TF[2], 30, zt)
  plate(P.wh, TF[3], [[0, 0], [TF[3].w, 0], [TF[3].w, zt], [0, zt]], [0.8, 1.85, 2.9].map((s) => strip(TF[3], s, 11.0, 31.4))); for (const f of TF) clock(f, f.w / 2)
  flat(P, T.x0, T.x1, T.y0, T.y1, T.z)
  const LF = walls([[T.x1, L.y0], [L.x1, L.y0], [L.x1, L.y1], [L.x0, L.y1], [L.x0, L.y0]]) // south beside the slab, east, north, west
  const lev = [13.4, 16.4, 19.4, 22.4], bell: [number, number] = [26.2, 30.6]
  plate(P.wh, LF[0], [[0, 0], [LF[0].w, 0], [LF[0].w, zb], [0, zb]], [...[0.5, 1.4, 2.3].map((s) => louvre(LF[0], s, 0.46, ...bell)), ...lev.flatMap((z) => [small(LF[0], 0.45, z), small(LF[0], 1.0, z)])])
  plate(P.wh, LF[1], [[0, 0], [LF[1].w, 0], [LF[1].w, zb], [0, zb]], [0.75, 1.7, 2.7, 3.65].map((s) => louvre(LF[1], s, 0.46, ...bell)))
  plate(P.wh, LF[2], [[0, 0], [LF[2].w, 0], [LF[2].w, zb], [0, zb]], [0.8, 1.76, 2.72, 3.68, 4.64, 5.6].map((s) => louvre(LF[2], s, 0.46, ...bell)))
  plate(P.wh, LF[3], [[0, 0], [LF[3].w, 0], [LF[3].w, zb], [0, zb]], [...[0.75, 1.7, 2.7, 3.65].map((s) => louvre(LF[3], s, 0.46, ...bell)), ...[22.4].flatMap((z) => [small(LF[3], 1.9, z), small(LF[3], 2.45, z)])])
  flat(P, L.x0, L.x1, L.y0, L.y1, L.z)
  // closed balcony low on the south side, its underside slanting back
  { const x0 = -13.0, x1 = -9.9, y0 = 8.55, y1 = T.y0, q = (y: number, z: number): V3[] => [[x0, y, z], [x1, y, z]], a = q(y0, 11.05), b = q(y0, 12.3), c = q(y1, 12.3), d = q(y1, 10.45)
    quad(P.wh, a[0], a[1], b[1], b[0]); quad(P.rf, b[0], b[1], c[1], c[0]); quad(P.wh, d[0], d[1], a[1], a[0]); quad(P.wh, d[0], a[0], b[0], c[0]); quad(P.wh, a[1], d[1], c[1], b[1]); bar(P.rf, facet([x0, y0], [x1, y0]), 0, x1 - x0, 12.2, 12.36, 0, 0.07) }
  // cross on its small plinth
  const x = (T.x0 + T.x1) / 2, y = (T.y0 + T.y1) / 2; box(P.rf, x - 0.5, x + 0.5, y - 0.5, y + 0.5, T.z - 0.16, T.z + 0.3); box(P.go, x - 0.12, x + 0.12, y - 0.12, y + 0.12, T.z + 0.28, 43.0); box(P.go, x - 0.8, x - 0.12, y - 0.12, y + 0.12, 41.75, 41.99); box(P.go, x + 0.12, x + 0.8, y - 0.12, y + 0.12, 41.75, 41.99)
  // low flat annex at the tower's foot
  const F = walls([[-15.5, 16.0], [L.x0, 16.0]]), A = walls([[L.x0, 20.3], [-15.5, 20.3], [-15.5, 16.0]]); plain(P.wh, F[0], 0, 5.05); plain(P.wh, A[0], 0, 5.05); plain(P.wh, facet([L.x0, L.y1], [L.x0, 20.3]), 0, 5.05)
  const w = A[1], o = rect(2.9, 3.9, 1.0, 3.2); reveal(P.wh, w, o, 0, o, -0.25); fill(P.rf, w, o, -0.25); plate(P.wh, w, [[0, 0], [w.w, 0], [w.w, 5.05], [0, 5.05]], [o, win(P, w, 0.9, 2.1, 2.2, 3.4, 0.25, { bars: 1, frame: hi ? P.br : undefined })]); flat(P, -15.5, L.x0, 16.0, 20.3, 5.15)
}

export function build(hi: boolean) {
  const P = parts0(); front(P, hi); nave(P, hi); tower(P, hi)
  return [
    { part: P.wh, material: finish('white-plaster', 0xf0ede5) },
    { part: P.st, material: finish('shell-limestone', 0xc1b8a6) },
    { part: P.rf, material: finish('roof-sheet', 0x54585b) },
    { part: P.gl, material: { ...PALETTE.window, color: 0x46535f } },
    { part: P.br, material: finish('grey-metal', 0x9a9c9d) },
    { part: P.go, material: finish('ochre-paint', 0xa8834c) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY, draft = !!process.env.DRAFT
  for (const [hi, file, maxTris, maxBytes] of [[false, `${ID}.glb`, 6400, 239.5e3], [true, `${ID}.detail.glb`, 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t0 = n(), gone = draft ? 0 : cullHidden(parts, hi ? 0.2 : 0.3), b0 = writeGlb(ID, parts).length
    if (!draft) closeUp(parts, roomFor(n(), maxTris, b0, maxBytes))
    const glb = writeGlb(ID, parts, { license: 'CC0-1.0' } as never); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t0, 'drawn,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
