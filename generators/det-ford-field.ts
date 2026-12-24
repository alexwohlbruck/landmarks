/**
 * Ford Field, Detroit (NFL, Detroit Lions; opened 2002): procedural, CC0-1.0,
 * no textures. Writes the low model and the detail model.
 *   bun generators/det-ford-field.ts
 *
 * Map frame: placed at bearing 154°, the long edges of the OSM outline. +x
 * points WSW to Brush Street and Comerica Park, +y SSE to Adams Street and the
 * old Hudson's warehouse, z up, metres. Anchor -83.0456597, 42.3399946.
 *
 * z = 0 is 183.0 m (NAVD 88), the lowest street at the building (Brush Street
 * by the drum lies at 0.3 m); the map's terrain agrees: its lowest point here
 * is 182.97 m. The streets rise to 1.7 m at the north end of the Brush Street
 * front, 2.8 m on the east side and about 5.5 m at the banks by the north
 * corners. All walls start at z = 0; the ground openings of the two concourse
 * fronts start on the street. The roof hides the sunken field, so `elevation`
 * is 0 and nothing inside is drawn.
 *
 * One building: the vault, its concourses, the north front, the warehouse,
 * the offices, the tower and the atrium all join above ground and lie inside
 * way/110555613, way/110555611 and way/110555614. The footbridge over the
 * east street (way/110558327) is mapped as a building of its own: left out.
 *
 * Evidence
 * - OSM: way/110555613 (building=stadium), the roof way/559288135, the
 *   warehouse way/110555611, the north front way/110555614. Its heights (10
 *   and 30 m) are wrong and not used.
 * - USGS 3DEP lidar USGS_LPC_MI_WayneCo_2017_LAS_2018 (0.5 m grid): every
 *   roof's plan and height, the vault's curve ROOF, its rims and gutters, the
 *   drum's circle, the plant on the roofs.
 * - USGS NAIP aerial of 30 July 2022: the marks on the roof (the script in the
 *   ovals is TRACED from it, the banners measured, the lean of the raised roof
 *   taken out; "FORD FIELD" in the banner reads clearly on the north mark,
 *   faintly on the south one), the spacing of the bays, skylights, plant.
 * - Photos on Wikimedia Commons; the cameras of three were solved against the
 *   lidar and used for heights on the walls:
 *   - Arbitrarily0, "Ford Field from Comerica Park.jpg" (CC BY-SA 3.0, 25 July
 *     2010): the name on the west fascia, square on: letter shapes and size
 *   - powerbooktrance, "Ford Field.jpg" (CC BY 2.0, 26 December 2006): the
 *     drum, its name, bands and doors
 *   - Michael Barera, "Detroit December 2015 09" and "10 (Ford Field).jpg"
 *     (CC BY-SA 4.0): drum and Brush Street front
 *   - Tony Webster, "Ford Field Stadium - Downtown Detroit - Michigan.jpg"
 *     (CC BY 2.0, January 2023): the east side and the name on its fascia
 *   - Andrew McFarlane, "Ford Field Getting Ready for Super Bowl XL
 *     (92648355).jpg" (CC BY 2.0, January 2006): the north front, its sign
 *   - City of Detroit, "Comerica Park - 2026 (215A6096).jpg" (public domain,
 *     8 July 2026): the state shown, the white roof
 *   - Michael Barera, "Detroit December 2025 04 (Ford Field).jpg" (CC BY-SA
 *     4.0): at night, the blue name and the lit fascia; the tower's windows
 *
 * Estimated: every window on the Adams Street, courtyard and east walls of the
 * warehouse and offices (no free photo shows them); the walls' heights on the
 * north front below the lidar's roofs; the glass of the east side's last bays;
 * the thickness of bars and letters; the panel walls' joints (only the strong
 * upright ones are drawn, their spacing estimated).
 * Left out: the field and stands (the stadium is closed), the pictures and
 * banners on the glass and the LED strip on the canopy (they change), the
 * lions on the plaques (plain plates), lamps, flags, barriers and trees.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { triangulate, type XY } from './dc-nationals-park'
import { Pen, strokes, type Pt } from './lettering'

type Parts = Record<'white' | 'silver' | 'brick' | 'stone' | 'glass' | 'blue', Part>
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add3 = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const Z: V3 = [0, 0, 1]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const uni = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
function tri(p: Part, a: V3, b: V3, c: V3) { if (Math.hypot(...crs(sub3(b, a), sub3(c, a))) > 1e-5) p.tri(a, b, c) }
/** Counter-clockwise as seen from the side it faces. */
function quad4(p: Part, a: V3, b: V3, c: V3, d: V3, na?: V3, nb?: V3) {
  // one normal for both halves, or one at each side, so that neighbours share their corners
  const f = crs(sub3(c, a), sub3(d, b)), n = uni(f)
  const [l, r] = na && nb && dot3(na, n) > 0.8 && dot3(nb, n) > 0.8 ? [na, nb] : [n, n]
  for (const [x, y, z, N] of [[a, b, c, [l, r, r]], [a, c, d, [l, r, l]]] as [V3, V3, V3, V3[]][]) if (Math.hypot(...crs(sub3(y, x), sub3(z, x))) > 1e-5) p.tri(x, y, z, undefined, undefined, undefined, N)
}
/** An oriented solid box: centre, axes (unit) and half sizes; `open` lists faces to leave out (0 -u, 1 +u, 2 -v, 3 +v, 4 -w, 5 +w). */
function block(p: Part, c: V3, U: V3, V: V3, W: V3, h: V3, open: number[] = []) {
  if (dot3(crs(U, V), W) < 0) { [U, V] = [V, U]; h = [h[1], h[0], h[2]]; open = open.map((o) => [2, 3, 0, 1, 4, 5][o]) }
  const q = (a: number, b: number, d: number) => add3(add3(add3(c, U, a * h[0]), V, b * h[1]), W, d * h[2])
  const F: [number, V3[]][] = [
    [0, [q(-1, -1, -1), q(-1, -1, 1), q(-1, 1, 1), q(-1, 1, -1)]], [1, [q(1, -1, -1), q(1, 1, -1), q(1, 1, 1), q(1, -1, 1)]],
    [2, [q(-1, -1, -1), q(1, -1, -1), q(1, -1, 1), q(-1, -1, 1)]], [3, [q(-1, 1, -1), q(-1, 1, 1), q(1, 1, 1), q(1, 1, -1)]],
    [4, [q(-1, -1, -1), q(-1, 1, -1), q(1, 1, -1), q(1, -1, -1)]], [5, [q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)]]]
  for (const [k, f] of F) if (!open.includes(k)) quad4(p, f[0], f[1], f[2], f[3])
}
/** An upright box: plan centre, unit direction of its length, half length, half depth, z0, z1. */
const upright = (p: Part, c: XY, e: XY, hl: number, hd: number, z0: number, z1: number, open: number[] = []) =>
  block(p, [c[0], c[1], (z0 + z1) / 2], [e[0], e[1], 0], [-e[1], e[0], 0], Z, [hl, hd, (z1 - z0) / 2], open)
/** A straight solid member between two points; w across (square to `up`), t along `up`. */
function beam(p: Part, a: V3, b: V3, w: number, t: number, up: V3 = Z, open: number[] = []) {
  const D = uni(sub3(b, a)), U = uni(crs(up, D)), W = crs(D, U)
  block(p, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], D, U, W, [Math.hypot(...sub3(b, a)) / 2, w / 2, t / 2], open)
}
/** A polygon extruded from w = 0 to `depth` on a sign face: front and sides. */
function plate(p: Part, poly: Pt[], place: (u: number, v: number, w: number) => V3, depth: number, back = false) {
  let area = 0
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1] })
  const q = area < 0 ? [...poly].reverse() : poly
  const o = place(0, 0, 0), ccw = dot3(crs(sub3(place(1, 0, 0), o), sub3(place(0, 1, 0), o)), sub3(place(0, 0, 1), o)) > 0
  const T = (a: V3, b: V3, c: V3) => (ccw ? tri(p, a, b, c) : tri(p, a, c, b))
  for (const [i, j, k] of triangulate(q)) {
    T(place(...q[i], depth), place(...q[j], depth), place(...q[k], depth))
    if (back) T(place(...q[i], 0), place(...q[k], 0), place(...q[j], 0))
  }
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; T(place(...a, 0), place(...b, 0), place(...b, depth)); T(place(...a, 0), place(...b, depth), place(...a, depth)) })
}

/** A closed solid over a plan polygon, its top a function of the place. */
function slab(poly: XY[], z0: number, top: (q: XY) => number, side: Part, roof: Part, under = false) {
  let area = 0
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1] })
  const q = area < 0 ? [...poly].reverse() : poly
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; quad4(side, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], top(b)], [a[0], a[1], top(a)]) })
  for (const [i, j, k] of triangulate(q)) {
    tri(roof, [...q[i], top(q[i])], [...q[j], top(q[j])], [...q[k], top(q[k])])
    if (under) tri(side, [...q[i], z0], [...q[k], z0], [...q[j], z0])
  }
}


const span = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)
/** Linear through a table [x, y], held at its ends. */
function lin(t: number[][], x: number) {
  if (x <= t[0][0]) return t[0][1]
  for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const f = (x - t[i - 1][0]) / (t[i][0] - t[i - 1][0]); return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * f }
  return t[t.length - 1][1]
}
/** A wall face: a point on it, the direction along it (t) and the one out of it (o); boxes are given as t, o and z ranges. */
type Face = { p: V3; T: V3; O: V3 }
const on = (f: Face, t: number, o: number, z: number): V3 => add3(add3([f.p[0], f.p[1], z], f.T, t), f.O, o)
/** `open`: 0 -t, 1 +t, 2 -o, 3 +o, 4 -z, 5 +z. */
function fbox(p: Part, f: Face, t0: number, t1: number, o0: number, o1: number, z0: number, z1: number, open: number[] = [2]) {
  block(p, on(f, (t0 + t1) / 2, (o0 + o1) / 2, (z0 + z1) / 2), f.T, f.O, Z, [Math.abs(t1 - t0) / 2, (o1 - o0) / 2, (z1 - z0) / 2], open)
}
const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, open: number[] = [4]) =>
  block(p, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [1, 0, 0], [0, 1, 0], Z, [(x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2], open)
/** Outward faces in the four directions; t runs along +y or +x. */
const WEST = (x: number): Face => ({ p: [x, 0, 0], T: [0, 1, 0], O: [1, 0, 0] }), EAST = (x: number): Face => ({ p: [x, 0, 0], T: [0, 1, 0], O: [-1, 0, 0] })
const SOUTH = (y: number): Face => ({ p: [0, y, 0], T: [1, 0, 0], O: [0, 1, 0] }), NORTH = (y: number): Face => ({ p: [0, y, 0], T: [1, 0, 0], O: [0, -1, 0] })

// ---------------------------------------------------------------------------
// The vault (lidar): its roof over y, flat across x.
const ROOF = [[-103.3, 32.4], [-98, 32.8], [-96, 33.4], [-92, 34.6], [-88, 35.7], [-84, 36.8], [-80, 37.8], [-76, 38.8], [-72, 39.8], [-68, 40.6], [-64, 41.5], [-60, 42.3], [-56, 43.1], [-52, 43.9], [-48, 44.6], [-44, 45.2], [-40, 45.8], [-36, 46.4], [-32, 46.9], [-28, 47.4], [-24, 47.8], [-20, 48.2], [-16, 48.6], [-12, 48.9], [-8, 49.2], [-4, 49.45], [0, 49.65], [4, 49.8], [8, 49.95], [12, 50], [20, 50], [24, 49.95], [28, 49.85], [32, 49.75], [36, 49.6], [40, 49.4], [44, 49.15], [48, 48.85], [52, 48.55], [56, 48.2], [60, 47.8], [64, 47.35], [68, 46.8], [72, 46.3], [76, 45.7], [80, 45.1], [84, 44.4], [88, 43.7], [93, 42.8], [97.4, 41.9]]
const roof = (y: number) => lin(ROOF, y)
const X0 = -85.7, X1 = 81.2, YN = -103.3, YS = 97.4, LIPN = 33.1, LIPS = 43.4
/** Top of the raised rim over the two arched sides. */
const rim = (y: number) => (y > 94.9 ? LIPS : y > 90 ? roof(90) + 1 + ((y - 90) / 4.9) * (LIPS - roof(90) - 1) : y < -100.9 ? LIPN : y < -96 ? LIPN + ((y + 100.9) / 4.9) * (roof(-96) + 1 - LIPN) : roof(y) + 1)
const DEEP = 6.2, IN = 1.2 // the white fascia: its depth and how far its foot stands in on the arched sides
const LOWN = -98.6, LOWS = 92.7, WN = -97.6, WS = 91.7 // its foot on the straight sides, and the walls below
const footZ = (y: number) => rim(y) - DEEP

// The drum on Brush Street: a circle through its lidar edge. Angles run from +y towards +x.
const D: XY = [77.46, 81.97], RD = 34.9
const pol = (a: number, r: number, z: number): V3 => [D[0] + r * Math.sin((a * Math.PI) / 180), D[1] + r * Math.cos((a * Math.PI) / 180), z]
const DA0 = 13.6, DA1 = 107.3, DEND = 131

// Bays of the two concourse fronts: 6.95 m, piers at these y (NAIP: the teeth of the roof's edge).
const PIERS = Array.from({ length: 16 }, (_, k) => 57.8 - 6.95 * k)

export function build(detail: boolean): Parts {
  const g: Parts = { white: new Part(), silver: new Part(), brick: new Part(), stone: new Part(), glass: new Part(), blue: new Part() }
  // =========================================================================
  // The vault.
  {
    const ys = detail ? [YN, -101.3, -101.1, -99.4, -99.2, -96, ...ROOF.slice(3, -2).map((q) => q[0]).filter((_, i) => i % 2 === 0 || i > 44), 91, 93.1, 93.3, 95.3, 95.5, YS] : [YN, -96, -84, -72, -60, -48, -36, -24, -12, 0, 12, 20, 32, 44, 56, 68, 80, 88, 94, YS]
    ys.sort((a, b) => a - b)
    const floor = (y: number) => (y < -101.2 ? LIPN : y > 95.4 ? LIPS : detail && y < -99.3 ? 32.1 : detail && y > 93.2 ? 41.2 : detail ? roof(y) : y < -103 ? LIPN : y > 97 ? LIPS : roof(y))
    const nrm = (y: number): V3 => { const d = (roof(y + 2) - roof(y - 2)) / 4; return uni([0, -d, 1]) }
    const lip = 1.5
    for (let i = 0; i + 1 < ys.length; i++) {
      const [a, b] = [ys[i], ys[i + 1]], xa = X0 + lip, xb = X1 - lip
      // the roof, from rim to rim
      p4(g.white, [xa, a, floor(a)], [xb, a, floor(a)], [xb, b, floor(b)], [xa, b, floor(b)], nrm(a), nrm(b))
      // rims and leaning fasciae
      const low = (y: number) => LOWN + ((y - YN) / (YS - YN)) * (LOWS - LOWN), wal = (y: number) => WN + ((y - YN) / (YS - YN)) * (WS - WN)
      for (const s of [-1, 1]) {
        const xe = s > 0 ? X1 : X0, xi = xe - s * lip, xl = xe - s * IN, xw = xl - s * 0.9
        const ra = rim(a), rb = rim(b), la = low(a), lb = low(b), wa = wal(a), wb = wal(b), base = 13
        const q = (p: V3, r: V3, t: V3, u: V3, part: Part) => (s > 0 ? quad4(part, p, r, t, u) : quad4(part, u, t, r, p))
        if (ra - floor(a) > 0.01 || rb - floor(b) > 0.01) q([xi, b, floor(b)], [xi, a, floor(a)], [xi, a, ra], [xi, b, rb], g.white)
        q([xi, a, ra], [xe, a, ra], [xe, b, rb], [xi, b, rb], g.white)
        q([xl, la, footZ(la)], [xl, lb, footZ(lb)], [xe, b, rb], [xe, a, ra], g.white)
        q([xw, wa, footZ(la)], [xw, wb, footZ(lb)], [xl, lb, footZ(lb)], [xl, la, footZ(la)], g.white)
        q([xw, wa, base], [xw, wb, base], [xw, wb, footZ(lb)], [xw, wa, footZ(la)], g.silver)
      }
    }
    // the straight sides
    const xa = X0 + IN, xb = X1 - IN, wa = xa + 0.9, wb = xb - 0.9
    // the long fasciae, in three lengths
    for (const [p, q, P, Q] of detail ? [[xa, -60, X0, -60], [-60, 60, -60, 60], [60, xb, 60, X1]] : [[xa, xb, X0, X1]]) {
      quad4(g.white, [q, LOWS, footZ(LOWS)], [p, LOWS, footZ(LOWS)], [P, YS, LIPS], [Q, YS, LIPS])
      quad4(g.white, [p, LOWN, footZ(LOWN)], [q, LOWN, footZ(LOWN)], [Q, YN, LIPN], [P, YN, LIPN])
    }
    quad4(g.white, [wb, WS, footZ(LOWS)], [wa, WS, footZ(LOWS)], [xa, LOWS, footZ(LOWS)], [xb, LOWS, footZ(LOWS)])
    quad4(g.silver, [wb, WS, 13], [wa, WS, 13], [wa, WS, footZ(LOWS)], [wb, WS, footZ(LOWS)])
    quad4(g.white, [wa, WN, footZ(LOWN)], [wb, WN, footZ(LOWN)], [xb, LOWN, footZ(LOWN)], [xa, LOWN, footZ(LOWN)])
    quad4(g.silver, [wa, WN, 13], [wb, WN, 13], [wb, WN, footZ(LOWN)], [wa, WN, footZ(LOWN)])
    if (detail) {
      const top = (y: number) => footZ(LOWN + ((y - WN) / (WS - WN)) * (LOWS - LOWN))
      for (const f of [WEST(wb), EAST(wa)]) {
        for (const y of span(-94.5, 88.5, 27)) fbox(g.white, f, y - 0.06, y + 0.06, -0.05, 0.1, 24, top(y) + 0.1, [2, 4, 5])
        // lightning rods along the rim
        for (const y of span(-80, 80, 5)) fbox(g.white, f, y - 0.05, y + 0.05, 0.9, 1, rim(y) - 0.1, rim(y) + 1.3, [4])
      }
      // north: louvres under a strip of the panel wall
      for (const z of [21.3, 22, 22.7, 23.4, 24.1]) fbox(g.silver, NORTH(WN), wa + 0.3, wb - 0.3, -0.05, 0.28, z, z + 0.3, [0, 1, 2])
      for (const x of span(wa + 1, wb - 1, 40)) fbox(g.white, NORTH(WN), x - 0.06, x + 0.06, -0.05, 0.1, 24.9, footZ(LOWN) + 0.1, [2, 5])
      fbox(g.white, NORTH(WN), wa, wb, -0.05, 0.12, 24.75, 24.95, [0, 1, 2])
      fbox(g.white, NORTH(WN), wa, wb, -0.05, 0.08, 26.2, 26.3, [0, 1, 2])
      // the joint across the crown
      block(g.white, [(X0 + X1) / 2, 16, 50.02], [1, 0, 0], [0, 1, 0], Z, [(X1 - X0) / 2 - lip, 0.2, 0.09], [0, 1, 4])
    }
    for (const [s, cy] of [[1, -55.5], [-1, 53.8]] as const) mark(g, [-2.3, cy], s, detail, ys)
  }
  // =========================================================================
  // The concourses on both long sides.
  const topW = (q: XY) => 26.25 - (q[0] - 80) * 0.0575, topE = (q: XY) => 26.25 - (-84.5 - q[0]) * 0.0575
  slab([[77, -98.4], [81.2, -98.4], [113.4, -60.4], [118.5, -59.3], [118.5, 71], [77, 71]], 0, topW, g.brick, g.silver)
  slab([[-122.5, 69.5], [-122.5, -59.4], [-117, -60], [-84.5, -98.4], [-82, -98.4], [-82, 69.5]], 0, topE, g.brick, g.silver)
  /** The louvred box over a bay: it leans out as it rises, one step to a slat. */
  const hood = (f: Face, t0: number, t1: number) => {
    const n = detail ? 5 : 1, z0 = 19.6, z1 = 24.85, poly: Pt[] = [[-1, z1], [-1, z0], [0.12, z0]]
    for (let i = 0; i < n; i++) { const o = 0.12 + (1.2 * (i + 1)) / n; if (detail) poly.push([0.12 + (1.2 * i) / n + 0.02, z0 + ((z1 - z0) * (i + 0.88)) / n], [o, z0 + ((z1 - z0) * (i + 0.88)) / n]); poly.push([o, z0 + ((z1 - z0) * (i + 1)) / n]) }
    plate(g.silver, poly, (u, v, w) => on(f, t0 + w, u, v), t1 - t0, true)
  }
  const bayOf = (f: Face, t0: number, t1: number, z0: number) => {
    hood(f, t0, t1)
    if (!detail) {
      for (const [a, b] of [[z0 + 0.6, 5], [7.7, 10.2], [12.8, 15.3]]) fbox(g.glass, f, t0, t1, -0.7, 0.1, a, b)
      return
    }
    const n = t1 - t0 > 8 ? 4 : 2
    for (const [a, b] of [[z0 + 0.4, 5.05], [7.6, 10.25], [12.7, 15.35]]) {
      fbox(g.glass, f, t0, t1, -0.7, -0.42, a, b, [0, 1, 2, 4, 5])
      for (let i = 1; i < n; i++) { const t = t0 + ((t1 - t0) * i) / n; fbox(g.silver, f, t - 0.06, t + 0.06, -0.5, -0.3, a, b, [2, 4, 5]) }
      fbox(g.silver, f, t0, t1, -0.5, -0.32, (a + b) / 2 - 0.05, (a + b) / 2 + 0.05, [0, 1, 2])
    }
    fbox(g.brick, f, t0, t1, -0.7, -0.12, 5.7, 7.1, [0, 1, 2]); fbox(g.brick, f, t0, t1, -0.7, -0.12, 10.8, 12.1, [0, 1, 2]); fbox(g.brick, f, t0, t1, -0.7, -0.12, 15.8, 18.1, [0, 1, 2])
    fbox(g.stone, f, t0 - 0.25, t1 + 0.25, -0.7, 0.22, 5, 5.8)
    for (const [a, b] of [[7, 7.7], [10.2, 10.9], [12, 12.8], [15.3, 15.9], [18, 18.6]]) fbox(g.stone, f, t0, t1, -0.7, -0.03, a, b, [0, 1, 2])
    fbox(g.white, f, t0, t1, -0.7, -0.08, 18.55, 19.7, [0, 1, 2])
  }
  const pier = (f: Face, t0: number, t1: number) => {
    fbox(g.brick, f, t0, t1, -0.75, 0, 0, 24.75, [4])
    if (!detail) return
    for (const z of [20.2, 21.7, 23.2]) fbox(g.stone, f, t0 - 0.08, t1 + 0.08, -0.3, 0.08, z - 0.18, z + 0.18)
    const c = (t0 + t1) / 2, h = Math.min(0.62, (t1 - t0) / 2 - 0.05)
    fbox(g.stone, f, c - h, c + h, -0.2, 0.1, 6.1, 7.7); fbox(g.silver, f, c - h + 0.18, c + h - 0.18, 0, 0.18, 6.35, 7.45)
  }
  const Wf = WEST(119.1), Ef = EAST(-123.1), H = 0.68
  for (const f of [Wf, Ef]) {
    const z0 = f === Wf ? 1 : 2.45, list = f === Wf ? PIERS : PIERS.slice(2)
    list.forEach((y, k) => { pier(f, y - H, y + H); if (k + 1 < list.length) bayOf(f, list[k + 1] + H, y - H, Math.max(0, z0 - (y + 47) / (z0 > 2 ? 57 : 50))) })
    pier(f, -59.3, -57.5); bayOf(f, -57.5, PIERS[15] - H, z0 + 0.4)
  }
  pier(Wf, 69.4, 71.6); bayOf(Wf, PIERS[0] + H, 69.4, 0)
  // the short return beside the drum
  const Rf = SOUTH(71.6)
  pier(Rf, 117.3, 118.4); fbox(g.brick, Rf, 109.2, 110.82, -0.75, 0.06, 0, 24.7, [4]); bayOf(Rf, 110.2, 117.3, 0)
  // the last bays of the east side: banded brick over glass, then a glass wall (photo of 2023)
  const yE = PIERS[2] + H
  fbox(g.stone, Ef, yE, 69.6, -0.7, 0.06, 22.4, 24.8, [])
  fbox(g.glass, Ef, yE + 0.6, 60.4, -0.7, 0.1, 5.2, 14.6)
  if (detail) {
    for (const z of [15.6, 17.4, 19.2, 21]) fbox(g.stone, Ef, yE, 69.6, -0.7, 0.08, z, z + 0.45)
    grid(Ef, yE + 0.6, 60.4, 5.2, 14.6, 5, 5)
  }
  box(g.brick, -123.7, -80, 69.4, 90, 0, 26.2); box(g.brick, -124.2, -122, 69.4, 72.4, 0, 26.9)
  box(g.silver, -123.62, -80.1, 69.5, 89.8, 26, 26.3)
  fbox(g.glass, EAST(-123.7), 72.4, 87.6, -0.5, 0.12, 1, 23.8); fbox(g.stone, EAST(-123.7), 72.4, 88.2, -0.6, 0.2, 23.8, 26.9, [])
  if (detail) grid(EAST(-123.7), 72.4, 87.6, 1, 23.8, 6, 12)
  if (!detail) for (const x of [87.8, -92.4]) for (const [a, b] of [[30, 56], [2, 27.5], [-26, -0.5], [-40, -28], [-59, -47.5]]) box(g.white, x - 2.2, x + 2.2, a, b, 24.5, 29.2)
  // air handlers between the vault and the concourse roofs (lidar, NAIP)
  if (detail) for (const [a, b] of [[43.5, 56], [30, 41], [16.5, 27.5], [2, 13.5], [-12, -0.5], [-26, -14], [-40, -28], [-59, -47.5]]) for (const x of [87.8, -92.4]) {
    box(g.white, x - 2.2, x + 2.2, a, (a + b) / 2 - 0.4, 24.5, 29.2); box(g.white, x - 2.2, x + 1.6, (a + b) / 2 + 0.4, b, 24.5, 28.9)
  }

  // =========================================================================
  // The drum: glass, a band of brick and a flaring cornice of stone, in 20 facets as built.
  {
    const as = detail ? span(DA0, DA1, 20) : span(DA0, DA1, 10), st = (DA1 - DA0) / (detail ? 20 : 10), all = [...as, ...span(DA1 + st, DEND, detail ? 5 : 2)]
    // stations: the plan point at offset d from the glass line
    type S = (d: number, z: number) => V3
    const arc = (a: number): S => (d, z) => pol(a, RD + d, z)
    const c0 = pol(DA0, RD, 0)
    const stations: S[] = [(d, z) => [c0[0] + d, 121.42, z], (d, z) => [c0[0] + d, c0[1] + d, z], ...all.slice(1).map(arc)]
    const prof: [number, number][] = [[0, 0], [0, 19.9], [0.14, 19.9], [0.14, 24.9], [0.24, 24.9], [0.24, 26.05], [0.95, 26.5], [0.95, 26.85], [-0.5, 26.85], [-0.5, 25.6]]
    const paint = [g.glass, g.brick, g.brick, g.stone, g.stone, g.stone, g.stone, g.stone, g.stone]
    const cut = as.length // from here on the drum stands on the concourse roof
    for (let i = 0; i + 1 < stations.length; i++) for (let k = i >= cut ? 2 : 0; k < paint.length; k++) {
      const [A, B] = [stations[i], stations[i + 1]], [p, q] = [prof[k], prof[k + 1]]
      if (k === 0 && i === 0) { quad4(g.brick, A(...p), A(0, 3.4), B(0, 3.4), B(...p)); quad4(g.glass, A(0, 3.4), A(...q), B(...q), B(0, 3.4)); continue }
      quad4(paint[k], A(...p), A(...q), B(...q), B(...p))
    }
    const last = stations[stations.length - 1], e = prof.slice(2)
    for (const [i, j, k] of triangulate(e.map((q): XY => [q[0], q[1]]))) facing(g.stone, last(...e[i]), last(...e[j]), last(...e[k]), [Math.cos((DEND * Math.PI) / 180), -Math.sin((DEND * Math.PI) / 180), 0])
    for (const [i, j, k] of triangulate(e.map((q): XY => [q[0], q[1]]))) facing(g.stone, stations[0](...e[i]), stations[0](...e[j]), stations[0](...e[k]), [0, 1, 0])
    // its roof
    const rim2 = stations.map((s) => s(-0.45, 0)).map((q): XY => [q[0], q[1]])
    slab([...rim2, [73, rim2[rim2.length - 1][1]], [73, 121.42]], 20, () => 26.25, g.stone, g.silver)
    // the curved screen on it
    const sc = span(31, 126, detail ? 12 : 7)
    for (let i = 0; i + 1 < sc.length; i++) for (const [r, z, r1, z1] of [[28.6, 26, 28.6, 29.3], [28.6, 29.3, 28, 29.3], [28, 29.3, 28, 26]]) quad4(g.white, pol(sc[i], r, z), pol(sc[i], r1, z1), pol(sc[i + 1], r1, z1), pol(sc[i + 1], r, z))
    quad4(g.white, pol(31, 28, 26), pol(31, 28, 29.3), pol(31, 28.6, 29.3), pol(31, 28.6, 26)); quad4(g.white, pol(126, 28.6, 26), pol(126, 28.6, 29.3), pol(126, 28, 29.3), pol(126, 28, 26))
    /** A band round the drum between two stations: front, top, underside and ends. */
    const band = (p: Part, i0: number, i1: number, z0: number, z1: number, d0: number, d1: number, back = false) => {
      for (let i = i0; i < i1; i++) { const [A, B] = [stations[i], stations[i + 1]]; for (const [a, b] of [[[d0, z0], [d1, z0]], [[d1, z0], [d1, z1]], [[d1, z1], [d0, z1]], ...(back ? [[[d0, z1], [d0, z0]]] : [])] as [[number, number], [number, number]][]) quad4(p, A(...a), A(...b), B(...b), B(...a)) }
      const [A, B] = [stations[i0], stations[i1]]
      quad4(p, A(d0, z0), A(d0, z1), A(d1, z1), A(d1, z0)); quad4(p, B(d1, z0), B(d1, z1), B(d0, z1), B(d0, z0))
    }
    const nA = as.length
    if (detail) {
      for (const [z, h] of [[18.7, 0.12], [17.5, 0.36], [16.4, 0.36], [15.2, 0.12], [14, 0.12], [12.8, 0.36], [11.75, 0.36], [10.4, 0.12], [9.1, 0.12], [7.9, 0.36], [6.9, 0.36]]) band(g.silver, 0, nA, z - h / 2, z + h / 2, -0.1, h > 0.2 ? 0.2 : 0.12)
      for (const z of [20.35, 21.75, 23.15]) { band(g.stone, 0, 3, z - 0.22, z + 0.22, 0, 0.24); band(g.stone, nA - 2, nA, z - 0.22, z + 0.22, 0, 0.24) }
      for (const a of [95.2, 27.6]) {
        const f: Face = { p: pol(a, RD, 0), T: [Math.cos((a * Math.PI) / 180), -Math.sin((a * Math.PI) / 180), 0], O: [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180), 0] }
        fbox(g.stone, f, -1, 1, 0, 0.3, 21.3, 23.3); fbox(g.silver, f, -0.65, 0.65, 0, 0.4, 21.65, 22.95)
      }
    }
    // gate A: a canopy over four groups of doors between brick piers
    const c1 = detail ? 6 : 3, cEnd = nA
    band(g.white, c1, cEnd, 5.1, 6.3, 3.1, 3.4, true); band(g.white, c1, cEnd, 5.25, 5.5, -0.1, 3.2)
    const gates = [38.1, 55.8, 73.3, 91.4, 104.8]
    gates.forEach((a, i) => {
      const f: Face = { p: pol(a, RD, 0), T: [Math.cos((a * Math.PI) / 180), -Math.sin((a * Math.PI) / 180), 0], O: [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180), 0] }
      fbox(g.brick, f, -0.85, 0.85, -0.6, 1.5, 0, 3, [2, 4])
      if (detail) { fbox(g.stone, f, -0.92, 0.92, -0.6, 1.57, 2.95, 3.15); fbox(g.silver, f, -0.2, 0.2, 0.9, 1.3, 3.1, 5.3, [4, 5]) }
      if (i === gates.length - 1) return
      const b = gates[i + 1], m = (a + b) / 2, w = RD * Math.sin((((b - a) / 2) * Math.PI) / 180) - 0.7, n = detail ? 8 : 1
      const h: Face = { p: pol(m, RD, 0), T: [Math.cos((m * Math.PI) / 180), -Math.sin((m * Math.PI) / 180), 0], O: [Math.sin((m * Math.PI) / 180), Math.cos((m * Math.PI) / 180), 0] }
      const w2 = i === 3 ? 3.6 : w
      fbox(g.silver, h, -w2, w2, -0.9, 0.5, 0, 2.9, [2, 4])
      for (let k = 0; k < n; k++) { const c = -w2 + (2 * w2 * (k + 0.5)) / n, hw = detail ? w2 / n - 0.2 : w2 - 0.3; fbox(g.glass, h, c - hw, c + hw, 0.3, 0.57, detail ? 0.75 : 0.2, 2.6) }
    })
    // the name on the brick band: every letter on its own chord
    if (detail) {
      const cap = 2.35, total = (90.4 - 34.7) * (Math.PI / 180) * (RD + 0.14), k = total / WIDTH
      sign(g, (u, v, w) => { const a = 90.4 - ((u * k) / (RD + 0.14)) * (180 / Math.PI), q = pol(a, RD + 0.1 + w, 0); return [q[0], q[1], 21.35 + v * cap] }, cap, 0.42, 0.84)
    }
  }
  box(g.white, 80.6, 91.4, 96.9, 108.6, 25, 30.5); box(g.white, 83.4, 97, 65.5, 70.5, 25, 29.5)

  // =========================================================================
  // North: the low corners, the glass front between three brick stair blocks.
  coped(g, [100.6, 119, -94.2, -59.5], 18.4, 18.8, detail); coped(g, [77, 101.2, -108, -70], 13.7, 14.1, detail)
  coped(g, [-122.9, -83.4, -110.9, -59.2], 13.7, 14.1, detail); slab([[-111.5, -64], [-113, -76], [-93, -98.2], [-84, -98.2]], 0, () => 18.75, g.brick, g.silver)
  box(g.white, -99.8, -83.3, -107.7, -97.2, 13, 16.6)
  box(g.brick, -83.5, 79.5, -110.1, -96.6, 0, 20.3); box(g.silver, -83.3, 79.3, -110, -97, 20, 20.6)
  const Nf = NORTH(-110.1)
  coped(g, [-77.5, -62, -117.3, -109], 21.2, 21.7, detail); coped(g, [57.5, 73.2, -116.9, -109], 21.2, 21.7, detail); coped(g, [-9.2, 9.2, -122.3, -109], 20.7, 21.2, detail)
  for (const [x0, x1, z0] of [[-59.6, -11.6, 0.5], [11.6, 55.4, 0.5]]) {
    fbox(g.glass, Nf, x0, x1, -0.5, 0.5, z0, 19.7); fbox(g.stone, Nf, x0 - 2.4, x1 + 2.1, -0.5, 0.66, 19.7, 20.9, [])
    for (const [a, b] of [[x0 - 2.4, x0], [x1, x1 + 2.1]]) {
      fbox(g.brick, Nf, a, b, -0.5, 0.6, 0, 19.7, [2, 4])
      if (detail) for (const z of [13.6, 15.4, 17.2]) fbox(g.stone, Nf, a - 0.08, b + 0.08, 0, 0.7, z, z + 0.45)
    }
    if (detail) { grid({ ...Nf, p: [0, -110.6, 0] }, x0, x1, z0, 19.7, 18, 11, 3); fbox(g.silver, Nf, (x0 + x1) / 2 - 8, (x0 + x1) / 2 + 8, 0.3, 0.72, 0.3, 2.9); for (let k = 0; k < 8; k++) { const c = (x0 + x1) / 2 - 7 + k * 2; fbox(g.glass, Nf, c - 0.8, c + 0.8, 0.5, 0.8, 0.5, 2.6) } }
  }
  for (const [x, s] of [[-9.2, -1], [9.2, 1], [-62, 1], [-77.5, -1], [57.5, -1], [73.2, 1]]) {
    const mid = Math.abs(x) < 10, f = s > 0 ? WEST(x) : EAST(x), a = mid ? -118.2 : -115.6, b = mid ? -112.8 : -112.2
    if (x !== -77.5 && x !== 73.2) { fbox(g.glass, f, a, b, -0.4, 0.1, 0.8, mid ? 19.8 : 20.2); if (detail) grid(f, a, b, 0.8, mid ? 19.8 : 20.2, mid ? 3 : 2, 10) }
    // stone bands wrapping the corners
    const y0 = mid ? -122.3 : x < 0 ? -117.3 : -116.9
    if (detail) for (const z of [13.6, 15.5, 17.4]) { fbox(g.stone, f, y0 - 0.1, y0 + 1.2, -0.3, 0.1, z, z + 0.45); fbox(g.stone, NORTH(y0), s > 0 ? x - 1.8 : x - 0.1, s > 0 ? x + 0.1 : x + 1.8, -0.3, 0.1, z, z + 0.45, [2, s > 0 ? 1 : 0]) }
  }
  box(g.white, -7, 6, -116, -110.6, 20, 23.9)
  if (detail) { // the building's own sign on the middle block
    const s = 0.118, f = (dz: number) => (u: number, v: number, w: number): V3 => [u * s, -122.25 - w, 16.9 + dz + v * s]
    plate(g.white, oval(38.2, 14.4, 28), f(0.9), 0.35); plate(g.blue, oval(36, 12.4, 28), f(0.9), 0.45); plate(g.white, SCRIPT, f(0.9), 0.55)
    plate(g.blue, ribbon(1.1), f(0.9), 0.3); plate(g.white, ribbon(-0.9), f(0.9), 0.4)
    banner(g.blue, f(0.9), 0.52, 1.1)
  }

  // =========================================================================
  // South: the Hudson's warehouse, the offices built with the stadium, the glass atrium.
  coped(g, [-125, -17, 87.8, 126.2], 28, 28.5, detail)
  coped(g, [-18.5, 17.2, 90, 139], 27.8, 28.3, detail)
  coped(g, [-29.5, -17, 124, 140], 31.6, 32.1, detail); coped(g, [-40, -17.6, 112.9, 124.6], 32.5, 33, detail)
  coped(g, [-18, 17.5, 138.4, 164.2], 33.4, 34, detail)
  coped(g, [16.9, 86, 124.4, 164.3], 29.2, 29.7, detail, [[16.9, 124.4], [58.4, 124.4], [58.4, 131.9], [85.9, 131.9], [85.9, 164.3], [28.2, 164.3], [28.2, 136.6], [16.9, 136.6]])
  coped(g, [85, 90.3, 131.6, 164.3], 20.9, 21.4, detail)
  // the low brick building along Brush Street and the low block beside the old warehouse
  coped(g, [86, 105.4, 125.5, 161.7], 4.8, 5.2, detail, [[86, 125.5], [105.4, 125.5], [105.4, 146.9], [110.8, 146.9], [110.8, 161.7], [86, 161.7]])
  coped(g, [-96, -62.3, 125, 163], 7.2, 7.7, detail); slab([[-62.6, 125], [-29, 125], [-29, 133], [-62.6, 133]], 0, () => 5.2, g.brick, g.silver)
  slab([[-78, 130], [-70.8, 130], [-70.8, 158], [-78, 158]], 7, () => 15.5, g.brick, g.silver)
  // rooms on the roofs (lidar)
  box(g.white, -119.5, -109, 88.6, 104, 28, 33); coped(g, [-102, -89, 87.7, 101], 33.6, 34.1, detail); box(g.white, -101.5, -95, 100, 110, 28, 31.7); slab([[-88.9, 87.5], [-84.6, 87.5], [-84.6, 93.5], [-88.9, 93.5]], 0, () => 33.7, g.brick, g.silver)
  box(g.silver, -12, 9.5, 113, 123.4, 28, 35.6); box(g.white, 2.2, 13.5, 101.4, 112, 28, 33); box(g.white, 54, 73, 147.5, 158, 29, 34.2); box(g.white, 62.5, 73.5, 137, 146.9, 29, 33.1); box(g.white, 65.9, 69.9, 139, 150, 29, 37.1)
  box(g.silver, 8, 74.4, 90.5, 100.6, 0, 32.7)
  for (const [a, b] of [[-85.4, -64.6], [-48, -32]]) { box(g.white, a - 1.6, b + 1.6, 102.4, 110.4, 28, 30.2); box(g.glass, a, b, 104, 109, 30, 30.9) }

  // the atrium: a gabled glass roof along x between the vault and the offices
  {
    const xe = 74.2, xa = 15.5, sec: Pt[] = [[100.7, 29.6], [100.7, 36.6], [113, 39.5], [124.8, 36.8], [124.8, 29.6]]
    box(g.silver, xa, xe, 98, 126, 0, 29.6, [4])
    plate(g.glass, sec, (u, v, w) => [xa + w, u, v], xe - xa, true)
    box(g.glass, xa - 0.1, 30, 124, 131.6, 28, 35)
    if (detail) {
      for (const x of span(xa + 0.15, xe - 0.15, 12)) for (const [a, b] of [[1, 2], [2, 3]]) beam(g.silver, [x, sec[a][0], sec[a][1]], [x, sec[b][0], sec[b][1]], 0.2, 0.24, Z)
      for (const [y, z] of [[104.8, 37.57], [108.9, 38.53], [113, 39.52], [117, 38.58], [121, 37.67]]) beam(g.silver, [xa + 0.05, y, z], [xe - 0.05, y, z], 0.14, 0.2)
      const f = WEST(xe)
      for (const y of span(100.9, 124.6, 9)) fbox(g.silver, f, y - 0.08, y + 0.08, -0.1, 0.12, 29.5, lin(sec.slice(1, 4), y) + 0.05, [2, 4])
      for (const z of [31.4, 33.2, 35, 36.7]) fbox(g.silver, f, 100.8, 124.7, -0.1, 0.09, z - 0.06, z + 0.06)
      for (const z of [26.6, 27.4, 28.2, 29]) fbox(g.silver, f, 100.8, 121.4, -0.1, 0.14, z, z + 0.35)
    }
  }
  // the brick tower on Brush Street, its screen of plant on top
  {
    const [x0, x1, y0, y1] = [58.2, 85.8, 121.5, 132.1]
    box(g.brick, x0, x1, y0, y1, 0, 43.1); box(g.silver, x0 + 1.5, x1 - 1.3, y0 + 1.3, y1 - 1.6, 43, 47)
    const cols: [Face, number[], number, number][] = [[WEST(x1), [124.4, 129.2], 6, 40.2], [NORTH(y0), [77.6, 82.4], 27.4, 40.2], [NORTH(y0), [61.6, 67, 72.4], 38.6, 40.2], [SOUTH(y1), [62.4, 67.2, 72, 76.8, 81.6], 30.4, 40.2]]
    for (const [f, ts, z0, z1] of cols) for (const t of ts) {
      if (z1 - z0 < 3 || !detail) { fbox(g.glass, f, t - 1.3, t + 1.3, -0.3, 0.1, z0, z1); continue }
      fbox(g.glass, f, t - 1.3, t + 1.3, -0.3, 0.08, z0, z1)
      for (let z = 40.2 - 4.2 * Math.floor((40.2 - z0) / 4.2); z < z1 - 1; z += 4.2) if (z > z0 - 0.2) fbox(g.stone, f, t - 1.34, t + 1.34, -0.3, 0.16, Math.max(z0 - 0.08, z - 0.45), z + 0.45)
      for (const k of [-0.3, 0.3]) fbox(g.silver, f, t + k - 0.06, t + k + 0.06, -0.2, 0.24, z0 + 0.08, z1 - 0.08)
    }
    if (detail) {
      slab([[x0 - 0.14, y0 - 0.14], [x1 + 0.14, y0 - 0.14], [x1 + 0.14, y1 + 0.14], [x0 - 0.14, y1 + 0.14]], 42.7, () => 43.3, g.stone, g.silver, true)
      for (const [f, a, b] of [[WEST(x1), y0, y1], [EAST(x0), y0, y1], [NORTH(y0), x0, x1], [SOUTH(y1), x0, x1]] as [Face, number, number][]) fbox(g.stone, f, a - 0.1, b + 0.1, -0.2, 0.1, 40.9, 41.3)
      for (const [f, a, b] of [[WEST(x1 - 1.3), y0 + 1.3, y1 - 1.6], [EAST(x0 + 1.5), y0 + 1.3, y1 - 1.6], [NORTH(y0 + 1.3), x0 + 1.5, x1 - 1.3], [SOUTH(y1 - 1.6), x0 + 1.5, x1 - 1.3]] as [Face, number, number][]) for (const t of span(a + 0.3, b - 0.3, b - a > 12 ? 8 : 3)) fbox(g.white, f, t - 0.1, t + 0.1, -0.1, 0.12, 43.2, 46.9)
    }
  }
  /** Rows of windows in a brick wall, with their stone sills. */
  const wins = (f: Face, a: number, b: number, n: number, zs: number[], h = 2.4, frac = 0.62, sills = false) => {
    for (let i = 0; i < n; i++) {
      const c = a + ((b - a) * (i + 0.5)) / n, w = ((b - a) / n) * frac * 0.5
      if (!detail) { fbox(g.glass, f, c - w, c + w, -0.3, 0.1, zs[0], zs[zs.length - 1] + h); continue }
      for (const z of zs) {
        fbox(g.glass, f, c - w, c + w, -0.3, 0.08, z, z + h); if (sills) fbox(g.stone, f, c - w - 0.15, c + w + 0.15, -0.3, 0.16, z - 0.3, z)
        if (sills) fbox(g.silver, f, c - 0.05, c + 0.05, -0.2, 0.15, z, z + h, [2, 4, 5])
      }
    }
  }
  const seven = [2.2, 6.3, 10.4, 14.5, 18.6, 22.7]
  wins(WEST(90.3), 132.4, 163.6, 6, [6.6, 10.4, 14.2, 18], 2.4, 0.62, true); wins(WEST(86), 133, 163.6, 6, [22.3, 25.9], 2.4, 0.7, true)
  wins(SOUTH(164.3), 29.2, 89.6, 11, [1.6, 5.8, 9.9, 14, 18]); wins(SOUTH(164.3), 29.2, 85.4, 10, [22.6, 26], 2.2)
  wins(SOUTH(164.2), -17.2, 16.7, 6, [...seven, 27.4]); wins(WEST(17.5), 139.6, 163.6, 4, seven); wins(EAST(28.2), 139.6, 163.6, 4, seven.slice(0, 5)); wins(EAST(-18), 141, 163.6, 4, [...seven, 27.4])
  wins(SOUTH(126.2), -65, -30.4, 6, [6.9, 11, 15.1, 19.2, 23.6]); wins(SOUTH(126.2), -99.6, -84, 3, [11, 15.1, 19.2, 23.6]); wins(SOUTH(126.2), -124, -101.2, 4, [2.2, 6.6, 11, 15.1, 19.2, 23.6])
  wins(EAST(-125), 91, 125, 6, [2.2, 6.6, 11, 15.1, 19.2, 23.6])
  wins(SOUTH(163), -95, -63.4, 5, [3.4], 2)
  // stone piers and doors of the low front on Brush Street
  wins(WEST(110.8), 148, 161, 3, [0.9], 2.6); wins(WEST(105.4), 127, 146, 4, [0.9], 2.6)

  // the name on both arched sides
  if (detail) for (const s of [1, -1]) {
    const xe = s > 0 ? X1 : X0, x0 = s > 0 ? 0.5 : 32.5, cap = 3.3, k = 32 / WIDTH
    sign(g, (u, v, w) => {
      const y = x0 + s * u * k, z = 45.55 + v * cap + (rim(y) - rim(16)) * 0.6, d = ((rim(y) - z) / DEEP) * IN
      return [xe - s * (d - w), y, z]
    }, cap, 0.5)
  }
  return g

  /** Glazing bars proud of a sheet of glass: n bays, m rows; `heavy` marks every so many posts. */
  function grid(f: Face, a: number, b: number, z0: number, z1: number, n: number, m: number, heavy = 99) {
    for (let i = 0; i <= n; i++) { const t = a + 0.15 + ((b - a - 0.3) * i) / n, h = i % heavy === 0 && i > 0 && i < n ? 0.13 : 0.06; fbox(g.silver, f, t - h, t + h, 0.02, 0.24, z0 + 0.08, z1 - 0.08, [2]) }
    for (let j = 1; j < m; j++) { const z = z0 + ((z1 - z0) * j) / m; fbox(g.silver, f, a + 0.1, b - 0.1, 0.02, 0.19, z - 0.05, z + 0.05, [0, 1, 2]) }
  }
}
/** Four corners of a roof strip with one normal at each end, so neighbours share them. */
function p4(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3) {
  const n = uni(crs(sub3(c, a), sub3(d, b)))
  if (dot3(na, n) < 0.995 || dot3(nb, n) < 0.995) { quad4(p, a, b, c, d); return }
  p.tri(a, b, c, undefined, undefined, undefined, [na, na, nb]); p.tri(a, c, d, undefined, undefined, undefined, [na, nb, nb])
}
/** A brick block with a stone coping under a flat roof. */
function coped(g: Parts, [x0, x1, y0, y1]: number[], z: number, top: number, detail: boolean, poly: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) {
  if (!detail) { slab(poly, 0, () => top, g.brick, g.silver); return }
  slab(poly, 0, () => z, g.brick, g.silver)
  const o = 0.14, n = poly.length
  const grown = poly.map((q, i): XY => {
    const a = poly[(i + n - 1) % n], b = poly[(i + 1) % n], u = uni([q[0] - a[0], q[1] - a[1], 0]), v = uni([b[0] - q[0], b[1] - q[1], 0])
    return [q[0] + (u[1] + v[1]) * o, q[1] - (u[0] + v[0]) * o]
  })
  slab(grown, z - 0.35, () => top, g.stone, g.silver, true)
}
/** A triangle wound to face along `want`. */
function facing(p: Part, a: V3, b: V3, c: V3, want: V3) { if (dot3(crs(sub3(b, a), sub3(c, a)), want) > 0) tri(p, a, b, c); else tri(p, a, c, b) }

// ---------------------------------------------------------------------------
// The marks on the roof and the letters.
const oval = (a: number, b: number, n: number): Pt[] => Array.from({ length: n }, (_, i) => [a * Math.cos((2 * Math.PI * i) / n), b * Math.sin((2 * Math.PI * i) / n)])
/** The script in the oval, traced from the NAIP orthophoto of 30 July 2022: metres from the oval's centre, the counters joined by cuts. */
const SCRIPT: Pt[] = [[22.43, 5.3], [20.93, 5.4], [20.05, 4.78], [17.18, 0.5], [14.02, 1.25], [12.27, 0.65], [10.68, -1.05], [9.98, -0.95], [9.35, 0.62], [8.33, 1.2], [7.27, 1.2], [5.88, 0.25], [3.98, 1.25], [2.68, 1.25], [1.02, -0.4], [0.18, -0.55], [-0.67, 0.4], [-2.17, 0.2], [-2.42, -0.85], [-2.15, -1.68], [-2.55, -3.82], [-3.62, -5.15], [-4.92, -5.7], [-5.75, -5.48], [-6.05, -4.38], [-4.95, -2.07], [-2.82, -0.7], [-2.42, -0.85], [-2.17, 0.2], [-2.85, 0.78], [-2.25, 1.32], [-2.45, 1.97], [-1.4, 4.03], [-1.45, 5.12], [-3.38, 5.35], [-5.12, 2.9], [-6.07, 3.1], [-6.1, 3.47], [-4.92, 4.85], [-4.27, 4.85], [-2.82, 6.5], [-1.27, 6.85], [0.93, 6.1], [7.08, 5.25], [10.88, 6.55], [12.1, 7.98], [11.77, 8.85], [10.27, 9], [6.43, 8.3], [3.12, 8.4], [-0.98, 8.8], [-3.98, 9.6], [-10.57, 9.7], [-15.32, 7.95], [-16.6, 6.72], [-17.75, 4.32], [-17.4, 2.88], [-16.27, 1.55], [-14.02, 1.1], [-13.52, 1.45], [-13.23, 0.2], [-12.57, 0.05], [-11.42, 0.6], [-11.2, 2.43], [-9.85, 4.62], [-10.05, 5.62], [-11.02, 5.9], [-11.62, 4.9], [-13.57, 3.95], [-14.35, 4.28], [-14.5, 4.93], [-13.23, 7], [-11.57, 7.7], [-7.82, 8.1], [-5.73, 7.9], [-4.85, 7.32], [-9.48, 2.65], [-11.2, 2.43], [-11.42, 0.6], [-11.25, -0.07], [-15.02, -3.8], [-16.92, -5], [-18.17, -4.95], [-18.95, -4.27], [-18.65, -1.88], [-16.95, -0.57], [-17.12, 0.4], [-18.77, 0.55], [-20.58, -0.7], [-21.75, -2.32], [-22, -4.98], [-20.88, -7.05], [-18.07, -8.4], [-15.57, -7.55], [-13.52, -6.2], [-10.85, -3.57], [-7.77, 1.05], [-4.38, 1.6], [-3.8, 1.28], [-3.95, 0.82], [-6.95, -0.82], [-10.65, -5.93], [-10.75, -6.57], [-10.12, -7.2], [-8.77, -6.55], [-7.17, -8.1], [-5.17, -8.25], [-3.62, -7.65], [1.93, -1.8], [2.58, -1.75], [2.6, -2.43], [1.1, -4.93], [-0.05, -5.93], [-0.4, -7.12], [-0.07, -7.6], [1.52, -7.95], [2.43, -7.45], [4.05, -4.88], [5.23, -4.4], [6.73, -5.1], [6.88, -3.15], [6.75, -2.62], [6.7, -2.18], [7.18, -2.1], [8.05, -2.68], [6.88, -3.15], [6.73, -5.1], [7.98, -4.95], [8.75, -6.88], [10.12, -8.05], [11.62, -7.9], [12.83, -6.9], [12.62, -5.15], [11.5, -5.18], [11.25, -4.48], [12.15, -2.77], [13.58, -1.1], [14.68, -1.05], [14.95, -1.62], [14.2, -3.73], [12.62, -5.15], [12.83, -6.9], [14.43, -7.55], [16.27, -7.6], [18.88, -6.2], [21.35, -3.68], [20.72, -2.75], [19.98, -2.75], [17.32, -5.4], [16.5, -4.98], [23, 4.78]]
/** The banner under the oval, from NAIP: the panel with its arched edges, and the two tails. */
const PANEL: Pt[] = [[-31, -22.2], [-21, -20.5], [-10.5, -19.3], [0, -18.9], [10.5, -19.3], [21, -20.5], [31, -22.2], [23.1, -31.4], [11.5, -29.8], [0, -29.2], [-11.5, -29.8], [-23.1, -31.4], [-31, -22.2]]
const TAILS: Pt[][] = [1, -1].map((s) => [[s * 26, -20.5], [s * 46.2, -20.5], [s * 40.2, -27], [s * 27.6, -27]])
/** The banner as one closed shape, grown by d, for the small sign. */
const ribbon = (d: number): Pt[] => [[-31 - d, -21.6 + d], [-10.5, -19 + d], [10.5, -19 + d], [31 + d, -21.6 + d], [23.6 + d, -31.6 - d], [0, -29.2 - d], [-23.6 - d, -31.6 - d]]
/** FORD FIELD in thin strokes along the banner's arch; the reader sees u to the right. */
function banner(p: Part, place: (u: number, v: number, w: number) => V3, depth: number, width: number) {
  const L: [number, (q: Pen) => void][] = [
    [-21, (q) => q.moveTo([0, 0]).lineTo([0, 3.6]).lineTo([2.6, 3.6]).moveTo([0, 1.9]).lineTo([2.1, 1.9])], [-14.9, (q) => q.circle([0.4, 1.8], 1.9, 1.75, 10)],
    [-10.4, (q) => q.moveTo([0, 0]).lineTo([0, 3.6]).lineTo([1.7, 3.6]).lineTo([2.4, 3]).lineTo([2.4, 2.4]).lineTo([1.7, 1.8]).lineTo([0, 1.8]).moveTo([1.2, 1.8]).lineTo([2.7, 0])], [-5.2, (q) => q.moveTo([0, 0]).lineTo([0, 3.6]).lineTo([1.5, 3.6]).lineTo([2.7, 2.6]).lineTo([2.7, 1]).lineTo([1.5, 0]).lineTo([0, 0])],
    [2.6, (q) => q.moveTo([0, 0]).lineTo([0, 3.6]).lineTo([2.6, 3.6]).moveTo([0, 1.9]).lineTo([2.1, 1.9])], [7.6, (q) => q.moveTo([0, 0]).lineTo([0, 3.6])], [10.2, (q) => q.moveTo([2.6, 0]).lineTo([0, 0]).lineTo([0, 3.6]).lineTo([2.6, 3.6]).moveTo([0, 1.9]).lineTo([2.1, 1.9])],
    [15, (q) => q.moveTo([0, 3.6]).lineTo([0, 0]).lineTo([2.6, 0])], [19.4, (q) => q.moveTo([0, 0]).lineTo([0, 3.6]).lineTo([1.5, 3.6]).lineTo([2.7, 2.6]).lineTo([2.7, 1]).lineTo([1.5, 0]).lineTo([0, 0])]]
  for (const [u0, draw] of L) { const q = new Pen(); draw(q); strokes(p, q.paths, { width, depth, place: (u, v, w) => { const x = u0 + u; return place(x, v - 26 - 1.9 * (x / 22) ** 2, w) } }) }
}
/** One oval with its banner, laid on the vault; s = -1 turns it round to be read from the south. */
function mark(g: Parts, [cx, cy]: XY, s: 1 | -1, detail: boolean, ys: number[]) {
  const strips = ys.map((y) => [y, roof(y)])
  const at = (u: number, v: number, w: number): V3 => { const y = cy + s * v; return [cx + s * u, y, lin(strips, y) + w] }
  const cuts = ys.map((y) => (y - cy) / s).filter((v) => Math.abs(v) < 40).sort((a, b) => a - b)
  drape(g.blue, oval(35.5, 11.9, detail ? 32 : 20), at, 0.12, cuts)
  if (!detail) return
  drape(g.white, SCRIPT, at, 0.2, cuts)
  strokes(g.blue, [[...oval(37.6, 14, 32), oval(37.6, 14, 32)[0]]], { width: 0.7, depth: 0.14, place: at })
  strokes(g.blue, [PANEL], { width: 1.7, depth: 0.24, place: at }); strokes(g.blue, TAILS, { width: 1, depth: 0.2, place: at })
  banner(g.blue, at, 0.2, 0.75)
}
/** A flat shape laid on the curved roof: cut along lines v = const so that it follows the roof's strips. */
function drape(p: Part, poly: Pt[], at: (u: number, v: number, w: number) => V3, h: number, cuts: number[]) {
  const side = (q: Pt[], v: number, up: number) => {
    const out: Pt[] = []
    q.forEach((a, i) => { const b = q[(i + 1) % q.length], da = (a[1] - v) * up, db = (b[1] - v) * up; if (da >= 0) out.push(a); if (da * db < 0) out.push([a[0] + ((b[0] - a[0]) * da) / (da - db), v]) })
    return out
  }
  const lim = [-1e3, ...cuts, 1e3]
  for (const t of triangulate(poly)) for (let i = 0; i + 1 < lim.length; i++) {
    const vs = t.map((k) => poly[k][1])
    if (Math.max(...vs) <= lim[i] || Math.min(...vs) >= lim[i + 1]) continue
    const q = side(side(t.map((k) => poly[k]), lim[i], 1), lim[i + 1], -1)
    for (let k = 1; k + 1 < q.length; k++) facing(p, at(...q[0], h), at(...q[k], h), at(...q[k + 1], h), Z)
  }
  let area = 0
  poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length]; area += a[0] * b[1] - b[0] * a[1] })
  poly.forEach((a, i) => {
    let b = poly[(i + 1) % poly.length], c = a
    if (area < 0) [c, b] = [b, c]
    const ts = [0, ...cuts.map((v) => (v - c[1]) / (b[1] - c[1])).filter((t) => t > 0.001 && t < 0.999).sort((x, y) => x - y), 1], m = (t: number): Pt => [c[0] + (b[0] - c[0]) * t, c[1] + (b[1] - c[1]) * t]
    for (let k = 0; k + 1 < ts.length; k++) { const [q, r] = [m(ts[k]), m(ts[k + 1])]; quad4(p, at(...q, 0), at(...r, 0), at(...r, h), at(...q, h)) }
  })
}
/** The name's slab-serif capitals, cap height 1, traced from the photo of the west side of 25 July 2010: x of the left edge, outline, counters. */
const F: Pt[] = [[0, 0], [0.42, 0], [0.42, 0.09], [0.35, 0.13], [0.35, 0.4], [0.64, 0.4], [0.7, 0.33], [0.76, 0.33], [0.76, 0.69], [0.7, 0.69], [0.64, 0.6], [0.35, 0.6], [0.35, 0.82], [0.8, 0.82], [0.88, 0.68], [0.95, 0.68], [0.95, 1], [0, 1], [0, 0.91], [0.07, 0.87], [0.07, 0.13], [0, 0.09]]
const Dd: Pt[] = [[0, 0], [0.6, 0], [0.85, 0.08], [1.02, 0.27], [1.07, 0.5], [1.02, 0.73], [0.85, 0.92], [0.6, 1], [0, 1], [0, 0.91], [0.08, 0.87], [0.08, 0.13], [0, 0.09]], DdIn: Pt[] = [[0.36, 0.2], [0.56, 0.2], [0.7, 0.28], [0.77, 0.5], [0.7, 0.72], [0.56, 0.8], [0.36, 0.8]]
const E: Pt[] = [[0, 0], [0.98, 0], [0.98, 0.34], [0.91, 0.34], [0.83, 0.2], [0.35, 0.2], [0.35, 0.42], [0.64, 0.42], [0.7, 0.35], [0.76, 0.35], [0.76, 0.68], [0.7, 0.68], [0.64, 0.61], [0.35, 0.61], [0.35, 0.82], [0.8, 0.82], [0.88, 0.68], [0.95, 0.68], [0.95, 1], [0, 1], [0, 0.91], [0.07, 0.87], [0.07, 0.13], [0, 0.09]]
const I: Pt[] = [[0, 0], [0.45, 0], [0.45, 0.09], [0.38, 0.13], [0.38, 0.87], [0.45, 0.91], [0.45, 1], [0, 1], [0, 0.91], [0.07, 0.87], [0.07, 0.13], [0, 0.09]]
const Ll: Pt[] = [[0, 0], [0.96, 0], [0.96, 0.36], [0.89, 0.36], [0.81, 0.2], [0.36, 0.2], [0.36, 0.87], [0.43, 0.91], [0.43, 1], [0, 1], [0, 0.91], [0.07, 0.87], [0.07, 0.13], [0, 0.09]]
const Rr: Pt[] = [[0, 0], [0.42, 0], [0.42, 0.09], [0.35, 0.13], [0.35, 0.36], [0.5, 0.36], [0.72, 0], [1.1, 0], [1.1, 0.09], [1.02, 0.12], [0.82, 0.4], [0.97, 0.52], [1.01, 0.7], [0.95, 0.88], [0.78, 0.98], [0.65, 1], [0, 1], [0, 0.91], [0.07, 0.87], [0.07, 0.13], [0, 0.09]], RrIn: Pt[] = [[0.35, 0.57], [0.6, 0.57], [0.7, 0.68], [0.6, 0.8], [0.35, 0.8]]
const Oo = oval(0.57, 0.52, 14).map(([u, v]): Pt => [u + 0.57, v + 0.5]), OoIn = oval(0.27, 0.29, 12).map(([u, v]): Pt => [u + 0.57, v + 0.5])
const NAME: [number, Pt[], Pt[]?][] = [[0, F], [1.1, Oo, OoIn], [2.38, Rr, RrIn], [3.6, Dd, DdIn], [5.24, F], [6.33, I], [6.92, E], [8.02, Ll], [9.11, Dd, DdIn]]
const WIDTH = 10.18
/** The name: blue faces in white frames. `place` takes letter units along and up, metres out; `wide` narrows each letter about its middle. */
function sign(g: Parts, place: (u: number, v: number, w: number) => V3, cap: number, depth: number, wide = 1) {
  for (const [x, outer, inner] of NAME) {
    const c = x + Math.max(...outer.map((q) => q[0])) / 2, a = place(c - 0.01, 0, 0), b = place(c + 0.01, 0, 0), o = place(c, 0, 0), t = uni(sub3(b, a)), up = uni(sub3(place(c, 1, 0), o)), n = uni(sub3(place(c, 0, 1), o)), k = Math.hypot(...sub3(b, a)) / 0.02
    // each letter is flat, on the tangent at its middle
    const at = (u: number, v: number, w: number): V3 => add3(add3(add3(o, t, (u + x - c) * k * wide), up, v * cap), n, w)
    // white rims standing out round the blue, as built: a grown letter in white, the blue face on it
    plate(g.white, letter(outer, inner, 0.045), (u, v, w) => at(u, v, w - 0.25), depth + 0.25); plate(g.blue, letter(outer, inner, -0.01), (u, v, w) => at(u, v, w + depth - 0.05), 0.13)
  }
}
/** A letter's outline moved out by d (its counter moved in), the mitres capped. */
function letter(outer: Pt[], inner: Pt[] | undefined, d: number): Pt[] {
  const grow = (q: Pt[], s: number) => q.map((p, i): Pt => {
    const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], u = uni([p[0] - a[0], p[1] - a[1], 0]), v = uni([b[0] - p[0], b[1] - p[1], 0]), k = (d * s) / Math.max(0.6, 1 + u[0] * v[0] + u[1] * v[1])
    return [p[0] + (u[1] + v[1]) * k, p[1] - (u[0] + v[0]) * k]
  })
  return inner ? holed(grow(outer, 1), grow(inner, -1)) : grow(outer, 1)
}
/** An outline with one counter, joined by a cut at their nearest points. */
function holed(a: Pt[], b: Pt[]): Pt[] {
  const area = (q: Pt[]) => q.reduce((s, p, i) => s + p[0] * q[(i + 1) % q.length][1] - q[(i + 1) % q.length][0] * p[1], 0)
  const A = area(a) < 0 ? [...a].reverse() : a, B = area(b) > 0 ? [...b].reverse() : b
  let best = [9, 0, 0]
  A.forEach((p, i) => B.forEach((q, j) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < best[0]) best = [d, i, j] }))
  const [, i, j] = best
  return [...A.slice(0, i + 1), ...B.slice(j), ...B.slice(0, j + 1), ...A.slice(i)]
}

/** After dark: the white fascia and the blue letters are lit, the roof and its marks are not. */
const lit = (p: V3) => (p[2] > 32 && (p[0] > X1 - 1.4 || p[0] < X0 + 1.4) ? 0.55 : 0), litBlue = (p: V3) => (p[0] > X1 - 2 || p[0] < X0 + 2 || p[2] < 30 ? 1 : 0)
export const materials = (g: Parts) => [
  { part: g.white, material: { ...finish('ford-white', 0xf2f3f2), floodlight: lit } },
  { part: g.silver, material: finish('ford-silver', 0xb9bfc0) },
  { part: g.brick, material: finish('ford-brick', 0x9c5a49) },
  { part: g.stone, material: finish('ford-stone', 0xcfc3aa) },
  { part: g.glass, material: windowVariant(2, 0x4d6470) },
  { part: g.blue, material: { ...finish('ford-blue', 0x2f5ea8), floodlight: litBlue } },
]

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = materials(build(detail)).filter(({ part }) => part.triangles), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Ford Field', parts, {
      license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
      bearing: 154, osm: 'way/110555613', height: 52.3,
    })
    console.log(parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join('  '))
    const [maxT, maxB] = detail ? [40000, 1500000] : [5000, 250000]
    const out = new URL(`../models/det-ford-field${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
    await Bun.write(out, glb)
    if (triangles > maxT || glb.length > maxB) console.error('BUDGET')
  }
}
