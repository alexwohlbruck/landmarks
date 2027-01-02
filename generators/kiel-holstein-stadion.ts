/**
 * Holstein-Stadion, Westring 501, Kiel. Low and detail GLB.
 *
 *   bun generators/kiel-holstein-stadion.ts
 *
 * State shown: the stadium before the rebuilding whose ground was broken on 29 October 2026.
 * That is its last complete state, with four stands (the east stand of 2019 included), as in the
 * orthophoto and the photos of 2019 and 2021. The north stand was taken down between mid-May and
 * early August 2026 to clear the site (de.wikipedia), so this is the stadium up to spring 2026.
 * NORTH = false below leaves that stand out.
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM way/53639424 and the
 * ways under it (ODbL); de.wikipedia for dates, seats and published sizes; Wikimedia Commons:
 *   "Holstein-Stadion Luftbild 2019.jpg", Ichwarsnur, CC BY-SA 4.0 (all roofs, east stand, main stand)
 *   "Holstein-Stadion am 20.2.2021.jpg", Christian Alexander Otto, CC BY 4.0 (inside, main measure)
 *   "Holstein-Stadion Osttribüne Blick.jpg", Allmightyjonny and Patrick Nawe, CC BY-SA 4.0 (2019)
 *   "Holstein-Stadion 2019 Baustelle Ostribüne.jpg", Allmightyjonny, CC BY-SA 4.0 (from the east)
 *   "Holstein-Stadion Panorama Spielfeld 2017.jpg", Allmightyjonny, CC BY-SA 3.0 de
 *   "Holstein-Stadion Panorama Eingang.jpg", Allmightyjonny, CC BY-SA 3.0 (street front of the main stand)
 *
 * Measured from LoD2 and DOP20: every roof's plan and height, the masts' places. Measured on two
 * solved photos (about +-0.5 m): tiers, parapets, columns, letters, panels, scoreboards.
 * Published: east stand 22 m high and 77 m wide, north 107 m and west 79 m long (seating), masts 40.3 m.
 * Estimated: row counts, thicknesses, roof trusses, the street front's window levels (one panorama).
 * Invented: the rear wall of the east stand; no licensed photo shows it.
 * Doubts: the street front is from a photo before 2015, and its render was repaired in 2022.
 *
 * Features: west and north stands with pitched white roofs, grey sheet backs on open posts and
 * dark terraces; the tall east stand with KSV in white seats, red aisles and blue parapets; the
 * concrete main stand of 1950 with its thirteen barrel-roofed bays, brick street front and
 * lettering; the red restaurant wing; the roofed side stand of 2018; ticket boxes under it; two
 * dugouts; four masts with lamps and boards; two scoreboards.
 * Left out: the pitch (the map's ground), advertisements (they change; the boards stay plain),
 * fences, kiosks, the marquee and dome behind the main stand and the dark container house
 * (separate buildings), Holstein-Halle.
 * Night: lit windows and lamps; photos of 2016 and 2019 show the masts lit. No other floodlight.
 *
 * Frame: x along the pitch, bearing -37.1 (322.9), anchor 10.12376 E 54.34921 N.
 */
import { Part, type V3 } from './mesh'
import { FLOODLIGHT, PALETTE, finish } from './palette'
import { type Face, type Hole, type P2, bar, box, circle, finishModel, ngon, plate, profile, pt, rect, solid, wall } from './kiel-nikolaikirche'
import { from, rod } from './kiel-schloss'
import { Pen, type Pt, strokes } from './lettering'

const NORTH = true // the north stand stood until spring 2026
const B = -2.8 // the model's y = 0 in LoD2 heights: the street's level at the main stand's east end
const G = 0.1 // just under the pitch side ground
const PITCH: P2 = [-6, -5]

// ---- letters: centre-lines, cap height 1
const L: Record<string, [Pt[][], number]> = (() => {
  const p = () => new Pen(), o: Record<string, [Pt[][], number]> = {}
  o.K = [p().moveTo([0, 0]).lineTo([0, 1]).moveTo([0.62, 1]).lineTo([0, 0.42]).moveTo([0.2, 0.6]).lineTo([0.66, 0]).paths, 0.62]
  o.V = [p().moveTo([0, 1]).lineTo([0.36, 0]).lineTo([0.72, 1]).paths, 0.72]
  o.S = [p().moveTo([0.6, 0.82]).quadTo([0.5, 1], [0.3, 1], 2).quadTo([0.03, 1], [0.03, 0.76], 3).quadTo([0.03, 0.55], [0.32, 0.5], 3).quadTo([0.62, 0.45], [0.62, 0.24], 3).quadTo([0.62, 0], [0.32, 0], 3).quadTo([0.08, 0], [0, 0.2], 2).paths, 0.62]
  o.H = [p().moveTo([0, 0]).lineTo([0, 1]).moveTo([0.6, 0]).lineTo([0.6, 1]).moveTo([0, 0.5]).lineTo([0.6, 0.5]).paths, 0.6]
  o.o = [p().circle([0.27, 0.33], 0.27, 0.33, 10).paths, 0.54]
  o.l = [p().moveTo([0, 0]).lineTo([0, 1.02]).paths, 0]
  o.i = [p().moveTo([0, 0]).lineTo([0, 0.68]).moveTo([0, 0.86]).lineTo([0, 1.02]).paths, 0]
  o.t = [p().moveTo([0.14, 0.9]).lineTo([0.14, 0.12]).lineTo([0.34, 0]).moveTo([0, 0.66]).lineTo([0.34, 0.66]).paths, 0.34]
  o.s = [p().moveTo([0.4, 0.58]).lineTo([0.2, 0.68]).lineTo([0.02, 0.55]).lineTo([0.08, 0.38]).lineTo([0.36, 0.28]).lineTo([0.42, 0.12]).lineTo([0.2, 0]).lineTo([0, 0.1]).paths, 0.42]
  o.e = [p().moveTo([0.02, 0.35]).lineTo([0.5, 0.35]).quadTo([0.5, 0.68], [0.26, 0.68], 3).quadTo([0, 0.68], [0, 0.34], 3).quadTo([0, 0], [0.28, 0], 3).lineTo([0.46, 0.08]).paths, 0.5]
  o.n = [p().moveTo([0, 0]).lineTo([0, 0.68]).moveTo([0, 0.5]).quadTo([0.1, 0.68], [0.25, 0.68], 2).quadTo([0.44, 0.68], [0.44, 0.45], 3).lineTo([0.44, 0]).paths, 0.44]
  o.a = [p().moveTo([0.04, 0.6]).quadTo([0.4, 0.8], [0.42, 0.45], 3).lineTo([0.42, 0]).moveTo([0.42, 0.38]).quadTo([0, 0.4], [0, 0.17], 2).quadTo([0.02, -0.06], [0.42, 0.1], 3).paths, 0.42]
  o.d = [p().circle([0.24, 0.33], 0.24, 0.33, 10).moveTo([0.5, 0]).lineTo([0.5, 1.02]).paths, 0.5]
  o['-'] = [p().moveTo([0, 0.36]).lineTo([0.3, 0.36]).paths, 0.3]
  return o
})()
const word = (t: string, gap: number): [Pt[][], number] => { let u = 0; const r: Pt[][] = []; for (const c of t) { const [q, w] = L[c]; for (const a of q) r.push(a.map(([x, y]) => [x + u, y] as Pt)); u += w + gap } return [r, u - gap] }
/** How far a point lies from any stroke. */
const near = (paths: Pt[][], x: number, y: number) => Math.min(...paths.flatMap((q) => q.slice(1).map((b, i) => { const a = q[i], d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1] || 1))); return Math.hypot(x - a[0] - t * d[0], y - a[1] - t * d[1]) })))

function build(detail: boolean) {
  const white = new Part(), sheet = new Part(), dark = new Part(), blue = new Part(), red = new Part(), glass = new Part(), lens = new Part()

  /** Rows of a terrace from (d0,z0) back to (d1,z1), as profile points; a plain slope in the low model. */
  const rows = (d0: number, z0: number, d1: number, z1: number, n: number): P2[] => {
    if (!detail) return [[d0, z0], [d1, z1]]
    const r: P2[] = [], td = (d1 - d0) / n, rh = (z1 - z0) / n
    for (let i = 0; i < n; i++) r.push([d0 + i * td, z0 + i * rh], [d0 + i * td, z0 + (i + 1) * rh])
    return [...r, [d1, z1]]
  }
  /** One run of seats: front, top and back, on a step. */
  const seats = (p: Part, f: Face, s0: number, s1: number, d: number, z: number) => {
    const q = (a: P2, b: P2) => p.quad(pt(f, s0, a[1], a[0]), pt(f, s1, a[1], a[0]), pt(f, s1, b[1], b[0]), pt(f, s0, b[1], b[0]))
    const r: P2[] = [[d + 0.18, z - 0.02], [d + 0.18, z + 0.38], [d - 0.12, z + 0.42], [d - 0.16, z + 0.8], [d - 0.24, z + 0.8], [d - 0.24, z - 0.02]]
    for (let i = 0; i < 5; i++) q(r[i], r[i + 1])
    for (const [s, k] of [[s0, 0], [s1, 1]]) { const e = [r[0], r[1], r[2], r[5]].map(([a, b]) => pt(f, s, b, a)), h = [r[2], r[3], r[4], r[5]].map(([a, b]) => pt(f, s, b, a)); for (const c of [e, h]) if (k) p.quad(c[3], c[2], c[1], c[0]); else p.quad(c[0], c[1], c[2], c[3]) }
  }
  /** Seat rows over a slope. In the low model the slope itself is painted, so nothing is drawn. */
  const block = (f: Face, s0: number, s1: number, d0: number, z0: number, d1: number, z1: number, n: number, from = 0) => {
    if (!detail) return
    for (let i = from; i < n; i++) seats(blue, f, s0 + 0.1, s1 - 0.1, d0 + ((d1 - d0) * (i + 0.55)) / n, z0 + ((z1 - z0) * (i + 1)) / n)
  }
  /** A barrier: two posts and a rail. */
  const barrier = (f: Face, s0: number, s1: number, d: number, z: number, h = 1.05) => {
    rod(sheet, pt(f, s0, z - 0.05, d), pt(f, s0, z + h, d), 0.045); rod(sheet, pt(f, s1, z - 0.05, d), pt(f, s1, z + h, d), 0.045); rod(sheet, pt(f, s0, z + h, d), pt(f, s1, z + h, d), 0.045)
  }
  /** A box that stands free, closed at the back too. */
  const cube = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d1: number, d0: number) => { box(p, f, s0, s1, z0, z1, d1, d0); p.quad(pt(f, s1, z0, d0), pt(f, s0, z0, d0), pt(f, s0, z1, d0), pt(f, s1, z1, d0)) }
  /** A straight beam in the plane of `f`, closed on both sides. */
  const beam = (p: Part, f: Face, a: P2, b: P2, w: number, h: number) => { bar(p, f, a, b, w, h, 0); bar(p, { o: f.o, u: [-f.u[0], -f.u[1], 0], n: [-f.n[0], -f.n[1], 0] }, [-b[0], b[1]], [-a[0], a[1]], w, h, 0) }
  const post = (p: Part, x: number, y: number, z0: number, z1: number, r: number) => solid(p, [ngon(x, y, z0, r, detail ? 8 : 4), ngon(x, y, z1, r, detail ? 8 : 4)], true, false)

  // ------------------------------------------------------------------ west and north stands
  /** A low stand: length, depth, eaves at the back and front, front columns, seat blocks. */
  const low = (f: Face, len: number, D: number, zb: number, zf: number, cols: number[], blocks: [number, number, boolean][], boards: [number, number, Part][]) => {
    const top = (d: number) => zf + ((zf - zb) * d) / D // d runs from 0 at the front to -D
    // the roof: white sheet above, shaded steel below
    profile(white, f, -0.15, len + 0.15, [[-D - 0.35, top(-D - 0.35) - 0.3], [0, zf - 0.3], [0, zf], [-D - 0.35, top(-D - 0.35)]], (i) => (i === 0 ? sheet : white))
    box(white, f, -0.15, len + 0.15, zf - 1.3, zf + 0.12, 0.14, -0.12) // the board along its edge
    // back wall of sheet, open below on posts
    cube(sheet, f, 0.14, len - 0.14, 3.5, zb - 0.05, -D + 0.14, -D)
    for (const s of [0, len - 0.14]) profile(sheet, f, s, s + 0.14, [[-D + 0.14, 3.5], [-D + 5.6, 3.5], [-D + 5.6, G], [-2.2, G], [-2.2, top(-2.2) - 0.2], [-D + 0.14, top(-D + 0.14) - 0.2]])
    const step = detail ? 3.2 : 9.6, n = Math.round(len / step)
    for (let i = 0; i <= n; i++) { const s = 0.25 + ((len - 0.5) * i) / n; cube(dark, f, s - 0.09, s + 0.09, -0.3, 3.62, -D + 0.32, -D + 0.14 + 0.02) }
    if (detail) for (let i = 1; i < 9; i++) box(dark, f, (len * i) / 9 - 0.06, (len * i) / 9 + 0.06, 3.5, zb - 0.1, -D - 0.08, -D) // panel joints
    // terraces
    const N = 16, d0 = -1.1, z0 = 1.55, d1 = -D + 1.5, z1 = 6.1
    for (const [a, b, seat] of blocks) {
      const t = rows(d0, z0, d1, z1, N), k = t.length
      const ring: P2[] = [[-0.9, G], [-0.9, 2.35], [d0, 2.35], ...t, [d1, z1 - 0.35], [-3.4, 1.0], [-3.4, G]]
      profile(dark, f, a, b, ring, (i) => (i > 2 && i < k + 2 && seat && !detail ? blue : dark))
      const m = Math.max(1, Math.round((b - a) / (seat ? 13 : 9.6)))
      for (let i = 1; i < m; i++) { const s = a + ((b - a) * i) / m, u = (d: number, e: number) => pt(f, s + e, z0 + ((z1 - z0) * (d - d0)) / (d1 - d0) + (detail ? 0.45 : 0.14), d) // aisles
        const p = seat ? sheet : red, q = d0 - 0.7, r = d1 + (seat ? 1 : 7)
        p.quad(u(q, -0.6), u(q, 0.6), u(r, 0.6), u(r, -0.6)); const v = (d: number, e: number): V3 => { const c = u(d, e); return [c[0], c[1], c[2] - 0.5] }
        p.quad(v(q, -0.6), v(q, 0.6), u(q, 0.6), u(q, -0.6)); p.quad(v(r, -0.6), v(q, -0.6), u(q, -0.6), u(r, -0.6)); p.quad(v(q, 0.6), v(r, 0.6), u(r, 0.6), u(q, 0.6)); p.quad(v(r, 0.6), v(r, -0.6), u(r, -0.6), u(r, 0.6)) }
      if (seat) for (let i = 0; i < m; i++) block(f, a + ((b - a) * i) / m + 0.65, a + ((b - a) * (i + 1)) / m - 0.65, d0, z0, d1, z1, N)
      else if (detail) for (const r of [1, 5, 9, 13]) for (let i = 0; i < m; i++) for (const e of [0.16, 0.56]) {
        const w = (b - a) / m, s = a + w * (i + e + (r % 4 === 1 && r % 8 === 5 ? 0.06 : 0)), d = d0 + ((d1 - d0) * (r + 0.5)) / N
        barrier(f, s, s + w * 0.28, d, z0 + ((z1 - z0) * (r + 1)) / N)
      }
    }
    // the front: a blue base under plain boards
    box(blue, f, 0, len, G, 1.35, -0.82, -0.9)
    for (const [a, b, p] of boards) box(p, f, a, b, 1.35, 2.35, -0.74, -0.9)
    for (const s of cols) { const c = pt(f, s, 0, -3); post(dark, c[0], c[1], G, top(-3) - 0.25, 0.16) }
    // rafters under the roof
    if (detail) for (let i = 0; i <= 12; i++) { const s = 0.4 + ((len - 0.8) * i) / 12; beam(dark, { o: pt(f, s, 0, 0), u: [-f.n[0], -f.n[1], 0], n: f.u }, [0.2, zf - 0.42], [D - 0.2, top(-D + 0.2) - 0.42], 0.3, 0.07) }
  }
  const WF = from([-63.6, -45.4], [-63.6, 35.6])
  low(WF, 81, 17.5, 8.41, 11.45, [13, 40.5, 68], [[0.14, 80.86, false]], [[0, 23, red], [23, 52, white], [52, 81, sheet]])
  if (NORTH) low(from([-63.3, 33.2], [53.3, 33.2]), 116.6, 17.2, 8.9, 11.75, [30.3, 61.1, 88.8], [[0.14, 33.4, false], [33.4, 86, true], [86, 116.46, false]], [[0, 33.4, red], [33.4, 86, white], [86, 116.6, red]])
  // the scoreboard behind the west roof's edge
  { const s = 45.4 + 20.5; cube(dark, WF, s, s + 4.1, 7.3, 10.2, -1, -1.35); box(glass, WF, s + 0.2, s + 3.9, 7.5, 10, -0.93, -1.05); for (const e of [0.4, 3.6]) cube(dark, WF, s + e - 0.08, s + e + 0.08, 10.1, 11.2, -1.1, -1.25) }

  // ------------------------------------------------------------------ east stand
  { const X = 54.6, y0 = 34, len = 76.6, D = 36.9, f = from([X, y0], [X, y0 - len]), Z = 21.94
    const roof = (z0: number, z1: number, o: number) => cube(white, f, -o, len + o, z0, z1, o, -D - o)
    roof(Z - 0.8, Z, 0.12)
    // the sheet box: two sides and the back, with their frames
    for (const s of [0, len - 0.2]) profile(sheet, f, s, s + 0.2, [[-D, -0.3], [-0.3, -0.3], [-0.3, Z - 0.75], [-D, Z - 0.75]])
    cube(sheet, f, 0.2, len - 0.2, -0.3, Z - 0.75, -D + 0.2, -D)
    if (detail) {
      for (const s of [0, len]) { const g: Face = s ? { o: pt(f, len, 0, 0), u: [-f.n[0], -f.n[1], 0], n: f.u } : { o: pt(f, 0, 0, 0), u: f.n, n: [-f.u[0], -f.u[1], 0] }
        for (let i = 0; i <= 6; i++) { const d = 0.5 + (i * (D - 1)) / 6, c = s ? d : -d; box(dark, g, c - 0.07, c + 0.07, -0.3, Z - 0.85, 0.08, 0) } }
      for (let i = 1; i < 12; i++) box(dark, from([X + D, y0 - len], [X + D, y0]), (len * i) / 12 - 0.07, (len * i) / 12 + 0.07, -0.3, Z - 0.85, 0.08, 0)
      // roof trusses, seen from the pitch
      for (let i = 0; i <= 8; i++) {
        const s = 0.6 + ((len - 1.2) * i) / 8, zt = Z - 0.85, zl = (d: number) => zt - 1.0 - 1.1 * Math.min(1, d / 9)
        rod(dark, pt(f, s, zt - 0.95, -0.4), pt(f, s, zl(9), -9), 0.13); rod(dark, pt(f, s, zl(9), -9), pt(f, s, zl(9), -D + 0.3), 0.13)
        for (let k = 0; k < 8; k++) { const a = 0.4 + k * 4.4, b = a + 2.2, c = a + 4.4; rod(dark, pt(f, s, zl(a) + 0.05, -a), pt(f, s, zt, -b), 0.09); rod(dark, pt(f, s, zt, -b), pt(f, s, zl(c) + 0.05, -c), 0.09) }
      }
      rod(dark, pt(f, 0.2, Z - 1.8, -0.4), pt(f, len - 0.2, Z - 1.8, -0.4), 0.11)
    }
    const aisle = [11.5, 29.4, 48.2, 66], ends = [0.2, ...aisle, len - 0.2]
    const LO = { d0: -0.35, z0: 1.25, d1: -11.2, z1: 6.4, n: 13 }, UP = { d0: -11.6, z0: 7.3, d1: -34.6, z1: 18.1, n: 24 }
    const strip = (o: typeof LO, s: number, w: number) => { // a red aisle up the slope
      const lift = detail ? 0.5 : 0.16, z = (d: number) => o.z0 + ((o.z1 - o.z0) * (d - o.d0)) / (o.d1 - o.d0) + lift, a = o.d0 - 0.5, b = o.d1 + 0.3, u = (d: number, e: number, k = 0) => pt(f, s + e * w / 2, z(d) - k, d)
      red.quad(u(a, -1), u(a, 1), u(b, 1), u(b, -1)); red.quad(u(a, -1, 0.7), u(a, 1, 0.7), u(a, 1), u(a, -1)); red.quad(u(b, -1, 0.7), u(a, -1, 0.7), u(a, -1), u(b, -1)); red.quad(u(a, 1, 0.7), u(b, 1, 0.7), u(b, 1), u(a, 1)); red.quad(u(b, 1, 0.7), u(b, -1, 0.7), u(b, -1), u(b, 1))
    }
    // lower tier: standing rows of grey steel
    { const t = rows(LO.d0, LO.z0, LO.d1, LO.z1, LO.n)
      profile(sheet, f, 0.2, len - 0.2, [[0.25, G], [0.25, 1.95], [LO.d0, 1.95], ...t, [LO.d1, G]])
      box(blue, f, 0.2, len - 0.2, G + 0.6, 1.3, 0.34, 0.25); box(white, f, 0.2, len - 0.2, 1.3, 2.05, 0.42, 0.25)
      for (const s of aisle) strip(LO, s, 1.7)
      if (detail) for (const r of [2, 5, 8, 11]) for (let i = 0; i < 5; i++) { const a = ends[i] + 1.4, w = ends[i + 1] - 1.4 - a, m = Math.round(w / 5)
        for (let k = 0; k < m; k++) { const s = a + (w * (k + (r % 2 ? 0.1 : 0.3))) / m; barrier(f, s, s + (w / m) * 0.55, LO.d0 + ((LO.d1 - LO.d0) * (r + 0.5)) / LO.n, LO.z0 + ((LO.z1 - LO.z0) * (r + 1)) / LO.n) } }
    }
    // upper tier: blue seats, KSV in white ones
    { const t = rows(UP.d0, UP.z0, UP.d1, UP.z1, UP.n)
      profile(dark, f, 0.2, len - 0.2, [[UP.d0 + 0.45, LO.z1 - 0.4], [UP.d0 + 0.45, 7.95], [UP.d0, 7.95], ...t, [UP.d1, UP.z1 - 0.5], [UP.d0 - 1, LO.z1 - 0.4]], (i) => (!detail && i === 3 ? blue : dark))
      box(blue, f, 0.2, len - 0.2, 6.5, 7.95, UP.d0 + 0.6, UP.d0 + 0.45)
      box(red, f, 7, 28, 7.45, 8.0, UP.d0 + 0.7, UP.d0 + 0.45); box(white, f, 28, 66, 7.65, 8.0, UP.d0 + 0.68, UP.d0 + 0.45)
      const slope = Math.hypot(UP.d1 - UP.d0, UP.z1 - UP.z0), c = -(UP.d1 - UP.d0) / slope, q = (UP.z1 - UP.z0) / slope
      const H = 15.2, V0 = 3.2, wd = 2.1, letters: [string, number][] = [['K', 16.6], ['S', 34.2], ['V', 51.2]]
      const paths = letters.flatMap(([k, s]) => L[k][0].map((r) => r.map(([u, v]) => [s + u * 13.2, V0 + v * H] as Pt)))
      if (!detail) strokes(white, paths, { width: wd, depth: 1, place: (u, v, w) => { const e = w * 0.22 - 0.02; return pt(f, u, UP.z0 + v * q + e * c, UP.d0 - v * c + e * q) } })
      else for (let i = 1; i < UP.n; i++) for (let k = 0; k < 5; k++) {
        const a = ends[k] + (k ? 1 : 0.15), b = ends[k + 1] - (k < 4 ? 1 : 0.15), n = Math.round((b - a) / 0.55), w = (b - a) / n
        const d = UP.d0 + ((UP.d1 - UP.d0) * (i + 0.55)) / UP.n, z = UP.z0 + ((UP.z1 - UP.z0) * (i + 1)) / UP.n, v = (slope * (i + 0.5)) / UP.n
        const on = (j: number) => near(paths, a + (j + 0.5) * w, v) < wd / 2
        for (let j = 0; j < n;) { let e = j + 1; while (e < n && on(e) === on(j)) e++; seats(on(j) ? white : blue, f, a + j * w, a + e * w, d, z); j = e }
      }
      for (const s of aisle) strip(UP, s, 1.7)
      // the ways out through the rows, dark boxes with a rail
      for (const s of [4.5, 25.6, 44.6, 62.2, 72.6]) box(dark, f, s - 1.3, s + 1.3, 7.2, 8.7, UP.d0 + 0.75, UP.d0 - 2.6)
    }
    for (const s of [7, 28, 47.7, 68]) { const c = pt(f, s, 0, -10.6); post(sheet, c[0], c[1], 5.8, Z - (detail ? 2.85 : 0.75), 0.28) }
    // the scoreboard under the roof's edge
    cube(dark, f, 38.2, 43.8, 18.0, 21, -0.6, -1); box(glass, f, 38.45, 43.55, 18.25, 20.75, -0.53, -0.65)
  }

  // ------------------------------------------------------------------ main stand
  const XE = 19.5, XW = -33, YB = -66.4, BAY = (XE - XW) / 13
  const N = from([72, 0], [-62, 0]), Sx = (x: number) => 72 - x // faces the pitch; d is y
  const nb = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => cube(p, N, Sx(x1), Sx(x0), z0, z1, y1, y0)
  const np = (p: Part, x0: number, x1: number, r: P2[], mat?: (i: number) => Part | null) => profile(p, N, Sx(x1), Sx(x0), r, mat)
  { // lower terrace, uncovered
    const T0 = -46.7, T1 = -53, z0 = 0.95, z1 = 2.75, n = 7
    const part = (x0: number, x1: number, kind: Part) => {
      const t = rows(T0, z0, T1, z1, n)
      np(sheet, x0, x1, [[T0 + 0.2, G - 0.3], [T0 + 0.2, z0], ...t, [-55.2, z1], [-55.2, G - 0.3]], (i) => (!detail && kind === blue && i === 2 ? blue : sheet))
      if (kind === blue) block(N, Sx(x1) + 0.3, Sx(x0) - 0.3, T0, z0, T1, z1, n)
    }
    for (const [a, b, p] of [[-62, -50.5, sheet], [-50.5, -37, blue], [-37, -36, sheet], [-36, -8.5, blue], [-4.5, 14, blue], [14, 21, sheet]] as [number, number, Part][]) part(a, b, p)
    nb(dark, -8.5, -4.5, -56, -54.6, G - 0.3, 2.6) // the players' way out
    nb(white, -7.6, -5.4, -54.6, -47.4, 2.55, 2.7) // its cover
    for (const x of [-7.5, -5.5]) nb(white, x - 0.08, x + 0.08, -47.6, -47.44, G, 2.6)
    if (detail) { for (const x of [-62, -50.4, -36.5, 20.9]) rod(sheet, pt(N, Sx(x), z0 + 1.1, T0), pt(N, Sx(x), z1 + 1.1, T1), 0.05)
      for (let x = -60; x < -52; x += 3.4) for (const r of [1, 4]) barrier(N, Sx(x + 2.4), Sx(x), T0 - (r + 0.5) * 0.9, z0 + ((r + 1) * (z1 - z0)) / n) }
  }
  { // upper deck, body and roof
    const F0 = -55, F1 = -62.4, z0 = 5.0, z1 = 8.6, n = 9, U = rows(F0 - 0.35, z0, F1, z1, n)
    np(red, XW + 0.1, XE - 0.1, [[F0, 2.5], [F0, 5.9], [F0 - 0.35, 5.9], ...U, [F1, 2.5]], (i) => (!detail && i === 3 ? blue : red))
    box(white, N, Sx(XE - 7), Sx(XW + 7.5), 5.05, 6.05, F0 + 0.1, F0 - 0.02); box(blue, N, Sx(XE - 7), Sx(XW + 7.5), 4.5, 5.05, F0 + 0.1, F0 - 0.02) // parapet boards
    const gaps = [XW, -20.5, -6.8, 7, XE]
    for (let i = 0; i < 4; i++) block(N, Sx(gaps[i + 1]) + 0.6, Sx(gaps[i]) - 0.6, F0 - 0.35, z0, F1, z1, n)
    if (!detail) for (const x of [-20.5, -6.8, 7]) { const e = 0.14, a = Sx(x) - 0.5, b = Sx(x) + 0.5; sheet.quad(pt(N, a, z0 + e, F0 - 0.35), pt(N, b, z0 + e, F0 - 0.35), pt(N, b, z1 + e, F1), pt(N, a, z1 + e, F1)) }
    for (const [a, b] of [[-32.6, -26.4], [13.2, 19]]) { // the blocks that reach down to the gangway
      const t = rows(-53.6, 3.6, F0 - 0.02, 4.5, 2); np(sheet, a, b, [[-53.4, 2.6], [-53.4, 3.6], ...t, [F0 - 0.02, 2.6]], (i) => (!detail && i === 2 ? blue : sheet)); block(N, Sx(b) + 0.1, Sx(a) - 0.1, -53.6, 3.6, F0 - 0.02, 4.5, 2) }
    if (detail) for (const x of [-24.6, -14, 1.5, 11]) { // stairs from the gangway
      np(sheet, x - 0.8, x + 0.8, [[-52.9, 2.7], ...rows(-52.9, 2.75, F0, 4.95, 8), [F0, 2.7]])
      for (const e of [-0.85, 0.85]) rod(white, pt(N, Sx(x + e), 3.7, -52.9), pt(N, Sx(x + e), 5.95, F0), 0.045) }
    nb(dark, XW + 0.2, XE - 0.2, -57.4, -57.2, B + 0.1, 2.6) // closes the space under the deck
    // back wall above the seats, with its windows
    const inner: Hole[] = Array.from({ length: 13 }, (_, i) => ({ ring: rect(Sx(XE - i * BAY) + 0.6, Sx(XE - (i + 1) * BAY) - 0.6, 9.2, 10.3), depth: detail ? 0.1 : 0, side: white, back: glass }))
    wall(sheet, N, rect(Sx(XE), Sx(XW), 8.4, 10.95), inner, -62.5)
    nb(sheet, XW + 0.1, XE - 0.1, YB + 0.1, -62.7, 2.5, 8.4)
    // ends: brick below, sheet beside the seats
    for (const x of [XW, XE - 0.3]) {
      np(red, x, x + 0.3, [[YB + 0.01, B], [-57, B], [-57, 2.56], [-62.4, 2.56], [-62.4, 6], [YB + 0.01, 6]]); np(sheet, x, x + 0.3, [[YB + 0.01, 6], [-62.45, 6], [-62.45, 8.7], [-58, 6.55], [-56.2, 11.9], [YB + 0.01, 9.85]]); }
    // thirteen shallow barrels
    const zAt = (y: number) => 12.3 + ((12.3 - 10.1) * (y + 55.5)) / 11.4, K = detail ? 5 : 2, yF = -55.5, yR = -66.9
    for (let i = 0; i < 13; i++) {
      const x = XW + i * BAY, c = (k: number, y: number): V3 => [x + (BAY * k) / K, y, zAt(y) + 0.5 * Math.sin((Math.PI * k) / K)]
      for (let k = 0; k < K; k++) { sheet.quad(c(k, yR), c(k + 1, yR), c(k + 1, yF), c(k, yF))
        const lo = (j: number, y: number): V3 => [x + (BAY * j) / K, y, zAt(y) - 0.3]
        sheet.quad(lo(k + 1, yF), lo(k, yF), c(k, yF), c(k + 1, yF)); sheet.quad(lo(k, yR), lo(k + 1, yR), c(k + 1, yR), c(k, yR)) }
      if (detail) cube(sheet, { o: [x, 0, 0], u: [0, 1, 0], n: [1, 0, 0] }, yR + 0.6, yF - 0.1, zAt(yR) - 0.55, zAt(yR) - 0.25, 0.12, i ? -0.12 : 0.01)
    }
    const e = (x: number, y: number, d = 0): V3 => [x, y, zAt(y) - 0.3 + d]
    dark.quad(e(XW, yF), e(XE, yF), e(XE, yR), e(XW, yR))
    sheet.quad(e(XE, yR), e(XE, yF), e(XE, yF, 0.3), e(XE, yR, 0.3)); sheet.quad(e(XW, yF), e(XW, yR), e(XW, yR, 0.3), e(XW, yF, 0.3))
    if (detail) for (let i = 0; i <= 13; i += 1) { const x = Math.min(XE - 0.2, Math.max(XW + 0.2, XW + i * BAY)); beam(sheet, { o: [x, 0, 0], u: [0, 1, 0], n: [1, 0, 0] }, [-62.5, zAt(-62.5) - 0.5], [yF - 0.2, zAt(yF - 0.2) - 0.4], 0.35, 0.1) }

    // the street front: brick, a jutting storey between white piers, two bands of windows
    const S = from([XW, YB], [XE, YB]), LEN = XE - XW, holes: Hole[] = []
    const opening = (a: number, b: number, z0: number, z1: number, d = 0.12): Hole => ({ ring: rect(a, b, z0, z1), depth: detail ? d : 0, side: white, back: glass })
    for (let i = 0; i < 13; i++) {
      const a = i * BAY, m = a + BAY / 2
      if (i < 2 || i > 8) holes.push(opening(a + 0.45, a + BAY - 0.45, -1.05, 0.65)) // shops
      else if (i === 6) holes.push({ ring: rect(m - 1.4, m + 1.4, -1.3, 0.75), depth: detail ? 0.15 : 0, side: dark, back: dark })
      else if (i !== 5 && i !== 7) for (const k of detail ? [-1.15, 0, 1.15] : [0]) holes.push(detail ? opening(m + k - 0.48, m + k + 0.48, -0.75, 0.45) : opening(m - 1.65, m + 1.65, -0.75, 0.45))
    }
    holes.push({ ring: rect(7 * BAY + 0.5, 7 * BAY + 1.5, -1.3, 0.7), depth: detail ? 0.12 : 0, side: dark, back: dark })
    wall(red, S, rect(0, LEN, B, 1.1), holes)
    box(white, S, -0.1, LEN + 0.1, 1.0, 1.7, 0.6, -0.05) // the ledge
    const up: Hole[] = []
    for (let i = 0; i < 13; i++) { const a = i * BAY + 0.3, b = (i + 1) * BAY - 0.3; up.push(opening(a, b, 4.3, 6.1, 0.1), opening(a, b, 6.8, 9.5, 0.1)) }
    wall(red, S, rect(0, LEN, 1.7, 4.3 - 0.0), [], 0.35)
    wall(dark, S, rect(0, LEN, 4.3, 9.85), up.map((h) => ({ ...h, ring: h.ring.map(([s, z]) => [s, z === 4.3 ? 4.4 : z] as P2) })), 0.35)
    for (const [s, k] of [[0, -1], [LEN, 1]]) { const g = (z: number, d: number) => pt(S, s, z, d); if (k > 0) sheet.quad(g(1.7, 0.35), g(1.7, 0), g(9.85, 0), g(9.85, 0.35)); else sheet.quad(g(1.7, 0), g(1.7, 0.35), g(9.85, 0.35), g(9.85, 0)) }
    for (let i = 0; i <= 13; i++) { const s = Math.min(LEN - 0.14, Math.max(0.14, i * BAY)); box(white, S, s - 0.2, s + 0.2, 1.65, 9.95, 0.6, 0.35) }
    box(white, S, 0.1, LEN - 0.1, 9.6, 9.9, 0.43, 0.3)
    if (detail) for (let i = 0; i < 13; i++) for (let k = 1; k < 6; k++) { const s = i * BAY + 0.3 + (k * (BAY - 0.6)) / 6; for (const [a, b] of [[4.4, 6.1], [6.8, 9.5]]) box(white, S, s - 0.03, s + 0.03, a, b, 0.33, 0.25) }
    // name and crest, as in the panorama
    const [w, wl] = word('Holstein-Stadion', 0.2), h = 1.5, s0 = 5 * BAY + 0.3, ww = 2.8 * BAY
    if (detail) { strokes(white, w, { width: 0.15, depth: 0.12, place: (u, v, d) => pt(S, s0 + u * (ww / wl), 2.1 + v * h, 0.62 + d) }) }
    const cx = 6.5 * BAY, n2 = detail ? 24 : 10
    plate(blue, S, circle(cx, 7.45, 1.95, n2), 0.66, 0.3); plate(white, S, circle(cx, 7.45, 1.2, n2), 0.74, 0.66)
    if (detail) { plate(blue, S, circle(cx, 7.45, 1.05, n2), 0.8, 0.74); plate(white, S, [[cx - 0.6, 8.05], [cx - 0.6, 7.3], [cx, 6.65], [cx + 0.6, 7.3], [cx + 0.6, 8.05]].reverse() as P2[], 0.86, 0.8); plate(red, S, [[cx - 0.4, 7.88], [cx - 0.4, 7.4], [cx, 6.95], [cx + 0.4, 7.4], [cx + 0.4, 7.88]].reverse() as P2[], 0.92, 0.86) }
  }
  { // the restaurant wing: red upper storey over glass, dark at the pitch side
    const x0 = 25.6, x1 = 72, y0 = -66.3, y1 = -56.7, z1 = 8.3
    nb(dark, XE, x0, -66, -55, B, 9.0)
    const S = from([x0, y0], [x1, y0]), R = from([x1, y0], [x1, y1]), P = from([x1, y1], [x0, y1]), LN = x1 - x0, w: Hole[] = [], g: Hole[] = []
    for (let i = 0; i < 7; i++) { const a = 1.2 + i * 6.4; w.push({ ring: rect(a, a + 4.6, 5.1, 6.7), depth: detail ? 0.12 : 0, side: dark, back: glass }) }
    for (let i = 0; i < 9; i++) { const a = 0.6 + i * 5.05; g.push({ ring: rect(a, a + 4.3, -1.15, 0.95), depth: detail ? 0.12 : 0, side: dark, back: glass }) }
    wall(red, S, rect(0, LN, 1.3, z1), w, 0.25); wall(dark, S, rect(0, LN, B, 1.35), g)
    red.quad(pt(S, 0, 1.3, -0.05), pt(S, LN, 1.3, -0.05), pt(S, LN, 1.3, 0.25), pt(S, 0, 1.3, 0.25))
    for (const [s, k] of [[0, 0], [LN, 1]]) { const q = (z: number, d: number) => pt(S, s, z, d); if (k) red.quad(q(1.3, 0.25), q(1.3, -0.05), q(z1, -0.05), q(z1, 0.25)); else red.quad(q(1.3, -0.05), q(1.3, 0.25), q(z1, 0.25), q(z1, -0.05)) }
    wall(red, R, rect(0, y1 - y0, B, z1), [{ ring: rect(3, 5, 4.9, 7), depth: detail ? 0.12 : 0, side: white, back: glass }])
    wall(red, P, rect(0, 20, B, z1), [{ ring: rect(3, 16, 5.6, 6.8), depth: detail ? 0.12 : 0, side: dark, back: glass }]); wall(dark, P, rect(20, LN, B, z1), [{ ring: rect(27, 43, 5.4, 6.9), depth: detail ? 0.12 : 0, side: white, back: glass }])
    red.quad([x0, y1, B], [x0, y0, B], [x0, y0, z1], [x0, y1, z1])
    white.cap([[x0, y0 - 0.25, z1], [x1, y0 - 0.25, z1], [x1, y1, z1], [x0, y1, z1]], true)
    // its low pitch-side rooms, the roof of the camera stand, plant on the roof
    nb(dark, 47.7, 69.8, y1 - 0.05, -50.8, G - 1.9, 3.7); nb(white, 47.4, 70.1, y1 + 0.02, -50.5, 3.7, 4.0)
    nb(dark, 26.2, 47.2, y1 - 0.05, -54.5, G - 1.9, 5.0)
    nb(white, 25.3, 33.4, -54.45, -49.6, 5.3, 5.5); nb(dark, 25.6, 33, -54.45, -52, G - 0.3, 5.3); for (const x of [25.6, 33.1]) nb(sheet, x - 0.08, x + 0.08, -49.95, -49.79, G - 0.3, 5.35)
    nb(sheet, 40.5, 46.8, -60, -57.4, z1 - 0.05, 9.9); nb(white, 47.2, 47.5, -60.6, -57.2, z1 - 0.05, 11)
    if (detail) { for (const [x, y] of [[31, -61.5], [37.5, -61.3], [44, -63.5], [62, -60]]) nb(sheet, x - 0.7, x + 0.7, y - 0.6, y + 0.6, z1 - 0.05, z1 + 0.6); nb(sheet, 35, 41.5, -54.45, -51.6, G - 0.3, 2.4) }
  }
  { // the roofed side stand of 2018
    const a = -50.6, b = -36.4, t = rows(-55, 3.7, -63, 8.3, 10)
    np(sheet, a, b, [[-55, 2.7], [-55, 3.7], ...t, [-63, 7.9], [-55.8, 2.7]], (i) => (!detail && i === 2 ? blue : i === t.length + 1 ? dark : sheet))
    for (const [x0, x1] of [[a, -43.9], [-43.1, b]]) block(N, Sx(x1) + 0.2, Sx(x0) - 0.2, -55, 3.7, -63, 8.3, 10)
    np(white, -51, -36, [[-66, 10.1], [-55, 10.5], [-55, 10.85], [-66, 10.45]])
    nb(sheet, a, b, -65.4, -65.25, 6, 10.2)
    for (const x of [a + 0.12, (a + b) / 2, b - 0.12]) for (const y of [-55.4, -65.2]) nb(sheet, x - 0.1, x + 0.1, y - 0.1, y + 0.1, y > -60 ? 2.6 : B + 0.1, y > -60 ? 10.55 : 10.2)
    // ticket boxes under it, on the street
    for (const [x0, x1] of [[-49.2, -43.1], [-41.8, -35.8]]) { nb(dark, x0, x1, -67.5, -65.05, B + 0.05, 0.35)
      const f = from([x0, -67.5], [x1, -67.5]); for (const s of [0.6, 2.4, 4.2]) box(white, f, s, s + 1.2, -1.5, -0.4, 0.07, 0); cube(white, f, 0.3, x1 - x0 - 0.3, 0.3, 1.0, 0.06, -0.1) }
  }
  // dugouts
  for (const x of [-17.6, -2.6]) { nb(white, x, x + 7, -44.6, -41.5, 2.3, 2.42); nb(red, x, x + 7, -41.5, -41.38, 2.22, 2.48); nb(dark, x + 0.1, x + 6.9, -44.5, -44.2, G, 2.32); for (const e of [0.1, 6.75]) nb(sheet, x + e, x + e + 0.15, -44.2, -42.6, G, 2.32); nb(white, x + 0.4, x + 6.6, -44.2, -43.6, G, 0.75) }

  // ------------------------------------------------------------------ masts
  for (const [x, y, w] of [[58.6, -46.8, 4.6], [58, 40.2, 4.6], [-69.3, 41.1, 4.9], [-72.4, -49.3, 4.9]]) {
    const n = Math.hypot(PITCH[0] - x, PITCH[1] - y), f: Face = { o: [x, y, 0], u: [-(PITCH[1] - y) / n, (PITCH[0] - x) / n, 0], n: [(PITCH[0] - x) / n, (PITCH[1] - y) / n, 0] }
    const k = detail ? 10 : 6; solid(sheet, [ngon(x, y, -0.6, 0.56, k), ngon(x, y, 35.4, 0.3, k)], true, false)
    // the board, carried by the pole
    cube(dark, f, -w / 2, w / 2, 12.3, 22, -0.62, -0.8); cube(white, f, -w / 2 + 0.1, w / 2 - 0.1, 12.4, 21.9, 0.75, 0.62)
    for (const z of [13.6, 17.2, 20.8]) { cube(dark, f, -w / 2 + 0.2, w / 2 - 0.2, z - 0.09, z + 0.09, 0.7, 0.4); if (detail || z !== 17.2) cube(dark, f, -0.25, 0.25, z - 0.09, z + 0.09, 0.7, -0.7) }
    if (detail) for (const s of [-w / 2 + 0.25, w / 2 - 0.25]) for (const z of [13.6, 17.2, 20.8]) cube(dark, f, s - 0.07, s + 0.07, z - 0.07, z + 0.07, 0.7, -0.7)
    // platform and lamp frame
    cube(sheet, f, -2.2, 2.2, 35.2, 35.4, 0.75, -0.75)
    cube(sheet, f, -0.22, 0.22, 35.3, 40.5, -0.1, -0.45)
    if (detail) { for (const s of [-2.15, 2.15]) for (const d of [-0.7, 0.7]) rod(sheet, pt(f, s, 35.35, d), pt(f, s, 36.4, d), 0.035)
      for (const d of [-0.7, 0.7]) rod(sheet, pt(f, -2.15, 36.4, d), pt(f, 2.15, 36.4, d), 0.035) }
    for (let i = 0; i < 6; i++) { const z = 36.55 + i * 0.75; cube(sheet, f, -1.9, 1.9, z - 0.07, z + 0.07, 0, -0.2)
      if (!detail) { cube(dark, f, -2, 2, z - 0.24, z + 0.24, 0.3, 0); cube(lens, f, -1.85, 1.85, z - 0.17, z + 0.17, 0.37, 0.25) }
      else for (let j = 0; j < 6; j++) { const s = -1.75 + j * 0.7; cube(dark, f, s - 0.24, s + 0.24, z - 0.24, z + 0.24, 0.3, -0.045); wall(lens, f, circle(s, z, 0.2, 6), [], 0.37) } }
  }

  const parts = [
    { part: white, material: finish('stadion-white', 0xe6e8e8) },
    { part: sheet, material: finish('stadion-sheet', 0xa9afb3) },
    { part: dark, material: finish('stadion-steel', 0x565d66) },
    { part: blue, material: finish('stadion-blue', 0x3f6cab) },
    { part: red, material: finish('stadion-red', 0xa34d42) },
    { part: glass, material: PALETTE.window },
    { part: lens, material: FLOODLIGHT },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] -= B
  finishModel('kiel-holstein-stadion', detail, parts, detail ? 40_000 : 6_500, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
