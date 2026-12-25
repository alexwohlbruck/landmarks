/**
 * University high-rise (Verwaltungshochhaus), Christian-Albrechts-Platz 4, Kiel (1960s).
 * Low and detail GLB.
 *
 *   bun generators/kiel-uni-hochhaus.ts
 *
 * Sources: LoD2, DGM1 and DOP20 (GeoBasis-DE/LVermGeo SH, CC BY 4.0); OSM
 * way/25622106 (ODbL); Wikimedia Commons:
 *   Matthias Suessen, CC BY-SA 4.0: "Verwaltungshochhaus der ... Kiel-msu-2023-0I9A-8241-.jpg"
 *   and "...-msu-0991.jpg" (east front square on, 2023 and 2018), "CAU-Verwaltungshochhaus-
 *   Kiel-msu-2023-0I9A-5144.jpg" (end wall), "...-5143.jpg" (bays)
 *   "Christian-Albrechts-Platz 4 Kiel.jpg", Siegbert Brey, CC BY-SA 4.0 (from the south-east, 2015)
 *   "Hintereingang (33600338278).jpg", Ruediger Stehn, CC BY-SA 2.0 (west side, 2019)
 *   "Beleuchtetes Unihochhaus Kiel.jpg", Christian Alexander Tietgen, CC BY 4.0 (dusk, 2019)
 *
 * Measured from LoD2: tower 40.9 x 17.3 m, parapet and roof heights, the shallow ground
 * floor ledges, the porch, the top storey's roof. Counted and scaled on the photos: 28 bays
 * of 1.4 m, 14 office floors of 3.19 m, the end walls' panels of half a storey with windows
 * in a staggered pattern (14 pairs, 13 between them).
 * Estimated: depths of fins and reveals, the ground floor's glazing, the revolving doors.
 * Inferred: the west ledge and its glazing repeat the east side (its bays are photographed,
 * the ground floor only at one door); the north end repeats the south end (seen at dusk).
 *
 * Features: white fins from the ledge to the parapet, blue spandrels and recessed windows
 * between them, grey end walls with the staggered windows, the high blue parapet, the
 * set-back top storey under a thin projecting white and blue roof, glazed ground floor
 * under a white band, porch with two blue revolving doors.
 * Left out: masts, lettering, blinds, the fire stair with its door on the south end, the
 * low glass passage at the west door, forecourt.
 * Night: lit windows (as in the 2019 dusk photo), no floodlight.
 *
 * Frame: y along the building, bearing 16.75, anchor 10.12251 E 54.33883 N.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Hole, type P2, face, pt, wall, rect, plate, box, solid, finishModel } from './kiel-nikolaikirche'

const B = 1.9 // the model's y = 0 in LoD2 heights
const XE = 7.67, XW = -9.66, YS = -20.97, YN = 19.96, TOP = 52.9
const BAY = 1.4, N = 28, FLOOR = 3.19, HEAD = 50.75, WIN = 1.72 // window head of the top floor, window height
const LEDGE = 6.9, BAND = 5.93
const IN = 0.42 // the spandrels' depth behind the fins

function build(detail: boolean) {
  const white = new Part(), blue = new Part(), grey = new Part(), dark = new Part(), glass = new Part(), roof = new Part()
  const YM = (YS + YN) / 2, L = (YN - YS) / 2, S0 = (-N * BAY) / 2
  const quad = (p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) => p.quad(pt(f, s0, z0, d), pt(f, s1, z0, d), pt(f, s1, z1, d), pt(f, s0, z1, d))
  /** A level strip between two depths, seen from above or from below. */
  const shelf = (p: Part, f: Face, s0: number, s1: number, z: number, d0: number, d1: number, up: boolean) => up
    ? p.quad(pt(f, s0, z, d1), pt(f, s1, z, d1), pt(f, s1, z, d0), pt(f, s0, z, d0)) : p.quad(pt(f, s0, z, d0), pt(f, s1, z, d0), pt(f, s1, z, d1), pt(f, s0, z, d1))

  // ---- the two long fronts
  for (const f of [face(XE, YM, 1, 0), face(XW, YM, -1, 0)]) {
    const a = S0, b = -S0, REV = detail ? 0.22 : 0.18, g = -IN - REV // the panes' plane
    const fin = detail ? 0.125 : 0.15, edge = detail ? white : blue // white lines this thin would sparkle from afar
    let z = TOP - 0.1
    for (let i = 0; i < 14; i++) {
      const h = HEAD - i * FLOOR, s = h - WIN
      quad(blue, f, a, b, h, z, -IN); shelf(edge, f, a, b, h, g, -IN, false); shelf(edge, f, a, b, s, g, -IN, true)
      quad(glass, f, a, b, s, h, g)
      z = s
      if (!detail) continue
      // the white window frames, standing in the reveal
      const e = g + 0.1, t0 = h - 0.52, t1 = h - 0.42
      quad(white, f, a, b, s, s + 0.09, e); shelf(white, f, a, b, s + 0.09, g, e, true)
      quad(white, f, a, b, h - 0.08, h, e); shelf(white, f, a, b, h - 0.08, g, e, false)
      quad(white, f, a, b, t0, t1, e); shelf(white, f, a, b, t1, g, e, true); shelf(white, f, a, b, t0, g, e, false)
      for (let k = 0; k <= N; k++) { // one post on each axis carries both jambs
        const c = a + k * BAY
        for (const [q0, q1] of [[s + 0.09, t0], [t1, h - 0.08]]) box(white, f, Math.max(a, c - 0.23), Math.min(b, c + 0.23), q0, q1, e, g)
      }
    }
    quad(blue, f, a, b, LEDGE - 0.1, z, -IN)
    for (let k = 0; k <= N; k++) { const c = a + k * BAY; box(white, f, c - fin, c + fin, LEDGE - 0.1, TOP - 0.2, 0.02, -IN - 0.05) }
    // the end walls' edges, and the parapet's blue coping
    for (const [p, q] of [[-L, a - fin], [b + fin, L]]) { quad(grey, f, p, q, LEDGE - 0.1, TOP, 0); quad(grey, f, p < 0 ? p : p - 0.6, p < 0 ? q + 0.6 : q, 0, LEDGE - 0.1, 0) }
    box(blue, f, a - fin, b + fin, TOP - 0.2, TOP, 0.03, -0.58)
  }
  // ---- end walls: panels half a storey high, windows filling whole panels
  for (const f of [face((XE + XW) / 2, YS, 0, -1), face((XE + XW) / 2, YN, 0, 1)]) {
    const w = (XE - XW) / 2, holes: Hole[] = []
    for (let j = 0; j <= 26; j++) for (const c of j % 2 ? [0] : [-2.82, 2.82]) {
      const h = HEAD - (j * FLOOR) / 2
      holes.push({ ring: rect(c - 0.67, c + 0.67, h - FLOOR / 2 + 0.04, h), depth: 0.2, side: dark, back: glass })
    }
    if (detail) { // open joints between the panels, half a storey apart
      const at = (z: number) => holes.filter((o) => o.ring[0][1] < z + 0.1 && o.ring[2][1] > z - 0.1).map((o) => [o.ring[0][0], o.ring[1][0]]).sort((p, q) => p[0] - q[0])
      const cut: Hole[] = []
      for (let j = 0; j <= 30; j++) {
        const z = HEAD - (j * FLOOR) / 2 + 0.02
        let s = -w
        for (const [p, q] of [...at(z), [w, w]]) { if (p - s > 0.1) cut.push({ ring: rect(s + 0.02, p - 0.02, z - 0.02, z + 0.02), depth: 0.06, side: dark, back: dark }); s = q }
      }
      holes.push(...cut)
    }
    wall(grey, f, rect(-w, w, 0, TOP), holes)
  }
  // ---- roof behind the parapet
  { const p = 0.6
    wall(blue, face(XE - p, YM, -1, 0), rect(-L + p, L - p, TOP - 1, TOP)); wall(blue, face(XW + p, YM, 1, 0), rect(-L + p, L - p, TOP - 1, TOP))
    const w = (XE - XW) / 2 - p, c = (XE + XW) / 2
    wall(grey, face(c, YS + p, 0, 1), rect(-w, w, TOP - 1, TOP)); wall(grey, face(c, YN - p, 0, -1), rect(-w, w, TOP - 1, TOP))
    const ring = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]
    roof.cap(ring(XW + p, XE - p, YS + p, YN - p, TOP - 1), true)
    for (const [m, x0, x1, y0, y1] of [[grey, XW, XE, YS, YS + p], [grey, XW, XE, YN - p, YN], [blue, XE - p, XE - 0.05, YS + p, YN - p], [blue, XW + 0.05, XW + p, YS + p, YN - p]] as [Part, number, number, number, number][]) m.cap(ring(x0, x1, y0, y1, TOP), true)
    // the top storey, set back, and its roof with a sloping underside
    const X0 = -6.58, X1 = 5.22, Y0 = -17.33, Y1 = 15.98, u = 1.3
    const r = (d: number, z: number) => ring(X0 + d, X1 - d, Y0 + d, Y1 - d, z)
    solid(blue, [r(u, TOP - 1.05), r(u, 55.95)], false, false)
    solid(blue, [r(u - 0.02, 55.95), r(0.06, 56.55), r(0.06, 56.85)], false, true)
    solid(white, [r(0, 56.8), r(0, 57.3)], false, true)
    // a white rim round the dark roofing
    const e = 0.5, A = r(0, 57.3), C = r(e, 57.3)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; white.quad(A[i], A[j], C[j], C[i]) }
    roof.cap(C, true)
    for (const [fc, h] of [[face(X1 - u, (Y0 + Y1) / 2, 1, 0), (Y1 - Y0) / 2 - u], [face(X0 + u, (Y0 + Y1) / 2, -1, 0), (Y1 - Y0) / 2 - u]] as [Face, number][]) box(glass, fc, -h + 0.6, h - 0.6, 53.6, 55.4, 0.06, -0.05) }

  // ---- ground floor: glass under a white band along both long sides, y -20.25 to 19.13
  for (const [sx, X, x] of [[1, 9.78, XE], [-1, -11.63, XW]]) {
    const y0 = -20.25, y1 = 19.13, h = (y1 - y0) / 2, f = face(X, (y0 + y1) / 2, sx, 0), D = Math.abs(X - x) + 0.5
    box(white, f, -h, h, BAND, LEDGE, 0, -D)
    const gd = -0.35, k0 = -h + 0.35, k1 = h - 0.35
    const porch: P2 = [0.7, 9.4].map((y) => y - (y0 + y1) / 2) as P2
    const spans = sx > 0 ? [[k0, porch[0]], [porch[1], k1]] : [[k0, k1]]
    for (const [a, b] of spans) {
      quad(glass, f, a, b, 2.95, BAND, gd); box(dark, f, a, b, 0, 2.95, gd + 0.06, gd - 0.3)
      const n = Math.round((b - a) / (detail ? 1.4 : 2.8))
      for (let i = 0; i <= n; i++) { const c = a + ((b - a) * i) / n; box(dark, f, Math.max(a - 0.07, c - 0.07), Math.min(b + 0.07, c + 0.07), 2.9, BAND + 0.02, gd + 0.1, gd - 0.06) }
      if (detail) box(dark, f, a, b, BAND - 0.62, BAND - 0.54, gd + 0.08, gd - 0.06)
    }
    if (sx > 0) box(dark, f, porch[0], porch[1], 5.2, BAND + 0.02, gd + 0.06, gd - 0.3)
    for (const s of [-1, 1]) { // the short returns
      const e = face((X + sx * gd + x) / 2, s > 0 ? (y0 + y1) / 2 + k1 : (y0 + y1) / 2 + k0, 0, s), w = Math.abs(X + sx * gd - x) / 2
      quad(glass, e, -w, w, 2.95, BAND, 0); box(dark, e, -w, w, 0, 2.95, 0.05, -0.3)
      box(dark, e, -0.05, 0.05, 2.9, BAND + 0.02, 0.09, -0.06)
    }
  }
  // ---- porch with two revolving doors
  { const y0 = 0.88, y1 = 9.24, xf = 14.03, f = face(xf, (y0 + y1) / 2, 1, 0), h = (y1 - y0) / 2, D = 4.7, H = 5.5
    plate(grey, f, rect(-h, h, 0, H), 0, -D, [{ ring: rect(-h + 0.75, h - 0.55, 0, H - 0.6), depth: 1.3, side: grey, back: dark }])
    for (const s of [-1.55, 1.75]) {
      const r = 1.3, n = detail ? 10 : 6, z = 4.45, at = (i: number, q: number): V3 => pt(f, s - r * Math.cos((Math.PI * i) / n), q, -1.35 + r * 0.95 * Math.sin((Math.PI * i) / n))
      for (let i = 0; i < n; i++) {
        const mid = Math.abs(i + 0.5 - n / 2) < n * 0.21
        blue.quad(at(i, mid ? z - 0.5 : 0), at(i + 1, mid ? z - 0.5 : 0), at(i + 1, z), at(i, z)); if (mid) glass.quad(at(i, 0), at(i + 1, 0), at(i + 1, z - 0.5), at(i, z - 0.5))
      }
      blue.cap(Array.from({ length: n + 1 }, (_, i) => at(i, z)), true)
    } }

  const parts = [
    { part: white, material: finish('hochhaus-white', 0xefece6) },
    { part: blue, material: finish('hochhaus-blue', 0x2c7ba3) },
    { part: grey, material: finish('hochhaus-grey', 0x9b9a9d) },
    { part: dark, material: finish('hochhaus-dark', 0x4d5157) },
    { part: glass, material: PALETTE.window },
    { part: roof, material: finish('hochhaus-roof', 0x77787a) },
  ]
  for (const { part } of parts) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] = Math.max(0, part.pos[i] - B)
  finishModel('kiel-uni-hochhaus', detail, parts, detail ? 40_000 : 5_000, detail ? 1_490_000 : 245_000)
}

if (import.meta.main) { build(false); build(true) }
